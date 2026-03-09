import Stripe from "stripe";
import { prisma } from "@/lib/db";
import { headers } from "next/headers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

export async function POST(request: Request) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return Response.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    if (session.payment_status === "paid") {
      await fulfillBooking(session);
    }
  }

  return Response.json({ received: true });
}

async function fulfillBooking(session: Stripe.Checkout.Session) {
  const meta = session.metadata;
  if (!meta) return;

  const {
    trekId,
    departureDateId,
    groupSize,
    travelerName,
    travelerEmail,
    nationality,
    passportNo,
    emergencyContact,
    addOns,
    userId,
  } = meta;

  // Check if booking already exists for this session (idempotency)
  const existingBooking = await prisma.booking.findFirst({
    where: { stripeSessionId: session.id },
  });
  if (existingBooking) return;

  const groupSizeNum = parseInt(groupSize, 10);

  // Get trek for pricing
  const trek = await prisma.trek.findUnique({ where: { id: trekId } });
  if (!trek) return;

  const totalPrice = session.amount_total ? session.amount_total / 100 : trek.price * groupSizeNum;

  // For guest bookings, create/find a guest user
  let bookingUserId = userId || undefined;
  if (!bookingUserId) {
    let guestUser = await prisma.user.findUnique({
      where: { email: travelerEmail },
    });
    if (!guestUser) {
      guestUser = await prisma.user.create({
        data: {
          name: travelerName,
          email: travelerEmail,
          passwordHash: "guest-no-password",
          nationality: nationality || null,
        },
      });
    }
    bookingUserId = guestUser.id;
  }

  // Create booking, optionally update departure date spots
  const bookingData = {
    trekId,
    userId: bookingUserId,
    departureDate: new Date(meta.departureDate),
    groupSize: groupSizeNum,
    totalPrice,
    travelerName,
    travelerEmail,
    nationality,
    passportNo: passportNo || null,
    emergencyContact: emergencyContact || null,
    addOns: addOns || null,
    status: "confirmed",
    stripeSessionId: session.id,
    stripePaymentIntentId: session.payment_intent as string,
  };

  if (departureDateId) {
    const depDate = await prisma.departureDate.findUnique({
      where: { id: departureDateId },
    });
    if (!depDate || depDate.availableSpots < groupSizeNum) return;

    await prisma.$transaction([
      prisma.booking.create({ data: bookingData }),
      prisma.departureDate.update({
        where: { id: departureDateId },
        data: {
          availableSpots: depDate.availableSpots - groupSizeNum,
          status:
            depDate.availableSpots - groupSizeNum <= 0 ? "full" : "open",
        },
      }),
    ]);
  } else {
    await prisma.booking.create({ data: bookingData });
  }
}
