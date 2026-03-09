import Stripe from "stripe";
import { prisma } from "@/lib/db";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("session_id");

  if (!sessionId) {
    return Response.json({ error: "Missing session_id" }, { status: 400 });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    // Look up booking by stripe session id
    const booking = await prisma.booking.findFirst({
      where: { stripeSessionId: sessionId },
      include: { trek: { select: { name: true } } },
    });

    return Response.json({
      status: session.payment_status,
      customerEmail: session.customer_details?.email || session.metadata?.travelerEmail,
      trekName: booking?.trek?.name || session.metadata?.travelerName,
      amount: session.amount_total,
      bookingRef: booking?.id || sessionId.slice(-8),
    });
  } catch (error) {
    console.error("Error verifying checkout session:", error);
    return Response.json(
      { error: "Failed to verify session" },
      { status: 500 }
    );
  }
}
