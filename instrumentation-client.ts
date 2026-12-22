declare global {
  interface Window {
    version?: string;
  }
}

// Type `window.version` in the browser console to see which commit is live.
window.version = process.env.COMMIT_SHA;

export {};
