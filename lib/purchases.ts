import { stripDangerousKeys } from "./fileRateLimit";
import { dataPath, readData, writeData, withLock } from "./store";

const FILE = dataPath("purchases.json");

export interface Purchase {
  id: string;
  userId: string;
  courseId: string;
  stripeSessionId: string;
  amount: number;
  currency: string;
  paidAt: string;
}

async function getPurchases(): Promise<Purchase[]> {
  try {
    const data = await readData(FILE);
    return stripDangerousKeys(JSON.parse(data)) as Purchase[];
  } catch {
    return [];
  }
}

async function savePurchases(purchases: Purchase[]) {
  await writeData(FILE, purchases);
}

export async function getUserPurchases(userId: string): Promise<Purchase[]> {
  const purchases = await getPurchases();
  return purchases.filter((p) => p.userId === userId);
}

export async function hasPurchasedCourse(userId: string, courseId: string): Promise<boolean> {
  const purchases = await getPurchases();
  return purchases.some((p) => p.userId === userId && p.courseId === courseId);
}

export async function recordPurchase(params: {
  userId: string;
  courseId: string;
  stripeSessionId: string;
  amount: number;
  currency: string;
}): Promise<Purchase> {
  return withLock(FILE, async () => {
    const purchases = await getPurchases();

    // Idempotency — don't double-record the same Stripe session
    const existing = purchases.find((p) => p.stripeSessionId === params.stripeSessionId);
    if (existing) return existing;

    const maxId = purchases.reduce((m, p) => Math.max(m, parseInt(p.id) || 0), 0);
    const purchase: Purchase = {
      id: String(maxId + 1),
      ...params,
      paidAt: new Date().toISOString(),
    };
    purchases.push(purchase);
    await savePurchases(purchases);
    return purchase;
  });
}

export async function removePurchase(userId: string, courseId: string): Promise<void> {
  return withLock(FILE, async () => {
    const purchases = await getPurchases();
    await savePurchases(purchases.filter((p) => !(p.userId === userId && p.courseId === courseId)));
  });
}
