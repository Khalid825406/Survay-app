type Listener = () => void;

/**
 * Decouples the axios client (which can't import the Redux store directly
 * without a circular dependency) from the auth slice. The store subscribes
 * once at startup and dispatches logout when the refresh token is rejected.
 */
class AuthEventEmitter {
  private listeners = new Set<Listener>();

  onSessionExpired(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  emitSessionExpired(): void {
    this.listeners.forEach(listener => listener());
  }
}

export const authEvents = new AuthEventEmitter();
