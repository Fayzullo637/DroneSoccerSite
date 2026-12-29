import { dataPath, readData, writeData, withLock } from "./store";

const FILE = dataPath("notifications.json");

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

async function getAll(): Promise<Notification[]> {
  try {
    const data = await readData(FILE);
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveAll(notifications: Notification[]) {
  await writeData(FILE, notifications);
}

export async function createNotification(data: Omit<Notification, "id" | "read" | "createdAt">): Promise<Notification> {
  return withLock(FILE, async () => {
    const all = await getAll();
    const notification: Notification = {
      ...data,
      id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      read: false,
      createdAt: new Date().toISOString(),
    };
    all.push(notification);
    await saveAll(all);
    return notification;
  });
}

export async function getUserNotifications(userId: string): Promise<Notification[]> {
  const all = await getAll();
  return all
    .filter((n) => n.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function markAllRead(userId: string): Promise<void> {
  return withLock(FILE, async () => {
    const all = await getAll();
    const updated = all.map((n) =>
      n.userId === userId ? { ...n, read: true } : n
    );
    await saveAll(updated);
  });
}

export async function markOneRead(id: string, userId: string): Promise<void> {
  return withLock(FILE, async () => {
    const all = await getAll();
    const updated = all.map((n) =>
      n.id === id && n.userId === userId ? { ...n, read: true } : n
    );
    await saveAll(updated);
  });
}
