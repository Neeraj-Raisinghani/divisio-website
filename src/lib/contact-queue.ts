// A tiny client-side durable queue for contact-form submissions that failed
// after their immediate retries. Persisted to localStorage so it survives a
// reload, a closed tab, or a dead network — the next time this page opens
// with a connection, it quietly finishes sending.

const STORAGE_KEY = "divisio_contact_queue";

export type QueuedSubmission = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  queuedAt: number;
};

function readQueue(): QueuedSubmission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeQueue(queue: QueuedSubmission[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(queue));
  } catch {
    // Storage full/unavailable — nothing more we can do client-side.
  }
}

export function enqueueSubmission(entry: Omit<QueuedSubmission, "id" | "queuedAt">) {
  const queue = readQueue();
  queue.push({ ...entry, id: crypto.randomUUID(), queuedAt: Date.now() });
  writeQueue(queue);
}

export function peekQueue(): QueuedSubmission[] {
  return readQueue();
}

export function removeFromQueue(id: string) {
  writeQueue(readQueue().filter((item) => item.id !== id));
}
