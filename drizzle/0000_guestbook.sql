CREATE TABLE guestbook_notes (
  id TEXT PRIMARY KEY NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  sender_key TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX guestbook_status_created ON guestbook_notes(status, created_at);
--> statement-breakpoint
CREATE INDEX guestbook_sender ON guestbook_notes(sender_key);
