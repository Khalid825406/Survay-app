export interface AppVersionInfo {
  versionCode: number;
  versionName: string;
  apkUrl: string;
  mandatory: boolean;
  releaseNotes: string | null;
}
