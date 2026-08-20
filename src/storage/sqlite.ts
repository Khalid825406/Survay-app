import { open } from '@op-engineering/op-sqlite';

/**
 * Offline-support database. The app is online-first today (React Query is the
 * source of truth for server state); this schema exists so survey lists and
 * in-progress answers can be cached and replayed once connectivity returns,
 * without a data-layer rewrite later.
 */
const db = open({ name: 'survey_rewards_app.db' });

let migrated = false;

async function ensureMigrated(): Promise<void> {
  if (migrated) return;

  await db.execute(`
    CREATE TABLE IF NOT EXISTS cached_surveys (
      id TEXT PRIMARY KEY NOT NULL,
      payload TEXT NOT NULL,
      status TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS survey_answer_drafts (
      survey_id TEXT PRIMARY KEY NOT NULL,
      answers_json TEXT NOT NULL,
      current_question_index INTEGER NOT NULL DEFAULT 0,
      updated_at INTEGER NOT NULL
    );
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS sync_queue (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      request_type TEXT NOT NULL,
      payload_json TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0
    );
  `);

  migrated = true;
}

export async function upsertCachedSurvey(id: string, payload: unknown, status: string): Promise<void> {
  await ensureMigrated();
  await db.execute(
    `INSERT OR REPLACE INTO cached_surveys (id, payload, status, updated_at) VALUES (?, ?, ?, ?);`,
    [id, JSON.stringify(payload), status, Date.now()],
  );
}

export async function getCachedSurveys<T>(): Promise<T[]> {
  await ensureMigrated();
  const result = await db.execute(`SELECT payload FROM cached_surveys ORDER BY updated_at DESC;`);
  return result.rows.map(row => JSON.parse(row.payload as string) as T);
}

export async function saveSurveyDraft(
  surveyId: string,
  answers: Record<string, unknown>,
  currentQuestionIndex: number,
): Promise<void> {
  await ensureMigrated();
  await db.execute(
    `INSERT OR REPLACE INTO survey_answer_drafts (survey_id, answers_json, current_question_index, updated_at)
     VALUES (?, ?, ?, ?);`,
    [surveyId, JSON.stringify(answers), currentQuestionIndex, Date.now()],
  );
}

export async function getSurveyDraft(
  surveyId: string,
): Promise<{ answers: Record<string, unknown>; currentQuestionIndex: number } | null> {
  await ensureMigrated();
  const result = await db.execute(
    `SELECT answers_json, current_question_index FROM survey_answer_drafts WHERE survey_id = ?;`,
    [surveyId],
  );
  const row = result.rows[0];
  if (!row) return null;
  return {
    answers: JSON.parse(row.answers_json as string),
    currentQuestionIndex: row.current_question_index as number,
  };
}

export async function clearSurveyDraft(surveyId: string): Promise<void> {
  await ensureMigrated();
  await db.execute(`DELETE FROM survey_answer_drafts WHERE survey_id = ?;`, [surveyId]);
}
