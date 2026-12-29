import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { getCourseById } from "@/lib/courses";
import { hasPurchasedCourse, recordPurchase } from "@/lib/purchases";

// Demo checkout — grants course access WITHOUT payment. Off unless DEMO_CHECKOUT=true,
// because on a public site it would let anyone take paid courses for free.
const demoEnabled = () => process.env.DEMO_CHECKOUT === "true";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ enabled: demoEnabled() });
}

export async function POST(request: Request) {
  if (!demoEnabled()) {
    return NextResponse.json({ error: "Online payment is not available yet" }, { status: 503 });
  }
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { courseId } = await request.json();
  if (!courseId) return NextResponse.json({ error: "courseId required" }, { status: 400 });

  const course = await getCourseById(courseId);
  if (!course || !course.published) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }
  if (course.onSale === false) {
    return NextResponse.json({ error: "This course is not on sale yet" }, { status: 403 });
  }

  const userId = (session.user as any)?.id;
  const alreadyOwned = await hasPurchasedCourse(userId, courseId);
  if (alreadyOwned) {
    return NextResponse.json({ error: "You already own this course" }, { status: 400 });
  }

  await recordPurchase({
    userId,
    courseId,
    stripeSessionId: `demo_${Date.now()}`,
    amount: course.price,
    currency: course.currency ?? "usd",
  });

  return NextResponse.json({ success: true });
}
