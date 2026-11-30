declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    GUESTBOOK_MODERATOR_ID?: string;
    BUCKET?: R2Bucket;
  }
}
