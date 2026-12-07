// Server-side durability stub. The client already has its own localStorage
// queue (src/lib/contact-queue.ts), but that only survives if the visitor
// reopens the same browser/tab. This is the gap underneath it: a submission
// that fails even after the background email retries (src/lib/brevo.ts)
// currently just logs and is lost for good if the visitor never comes back.
//
// Once there's a real store to write to (Postgres, a KV store, even a flat
// file), swap the console.error below for an actual insert, and add a cron/
// scheduled function that drains it independently of any browser session —
// that's what makes this a guarantee instead of a best-effort retry.

export type FailedContactSubmission = {
  name: string;
  email: string;
  phone: string;
  message: string;
  failedAt: string;
  reason: string;
};

export async function enqueueFailedSubmission(entry: Omit<FailedContactSubmission, "failedAt">) {
  const record: FailedContactSubmission = { ...entry, failedAt: new Date().toISOString() };

  // TODO: replace with a real durable store once one exists for this project.
  console.error("Contact form submission failed permanently — not yet persisted server-side:", record);
}
