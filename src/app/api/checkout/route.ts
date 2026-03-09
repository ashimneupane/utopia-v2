import Stripe from "stripe";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

export async function POST(request: Request) {
  try {
    const session = await getSession();
    const userId = session?.userId;

    const body = await request.json();
    const {
      trekId,
      departureDateId,
      departureDate,
      groupSize,
      travelerName,
      travelerEmail,
      nationality,
      passportNo,
      emergencyContact,
      addOns,
      grandTotal,
    } = body;

    // Validation
    if (
      !trekId ||
      !departureDate ||
      !groupSize ||
      !travelerName ||
      !travelerEmail ||
      !nationality
    ) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Verify trek exists
    const trek = await prisma.trek.findUnique({
      where: { id: trekId },
    });

    if (!trek) {
      return Response.json({ error: "Trek not found" }, { status: 404 });
    }

    // Verify departure date if preset
    if (departureDateId) {
      const depDate = await prisma.departureDate.findUnique({
        where: { id: departureDateId },
      });

      if (!depDate || depDate.trekId !== trekId) {
        return Response.json(
          { error: "Invalid departure date" },
          { status: 400 }
        );
      }

      if (depDate.status !== "open" || depDate.availableSpots < groupSize) {
        return Response.json(
          { error: "Not enough spots available" },
          { status: 400 }
        );
      }
    }

    // Calculate server-side total to prevent price manipulation
    const baseTotal = trek.price * groupSize;
    let addOnTotal = 0;
    if (addOns && Array.isArray(addOns)) {
      for (const addon of addOns) {
        addOnTotal += addon.price;
      }
    }
    const serverTotal = baseTotal + addOnTotal;

    // Build line items for Stripe
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: `${trek.name} - ${groupSize} ${groupSize === 1 ? "person" : "people"}`,
            description: `${trek.duration}-day trek departing ${departureDate}`,
          },
          unit_amount: baseTotal * 100, // Stripe uses cents
        },
        quantity: 1,
      },
    ];

    if (addOns && Array.isArray(addOns) && addOns.length > 0) {
      for (const addon of addOns) {
        lineItems.push({
          price_data: {
            currency: "usd",
            product_data: {
              name: addon.name,
            },
            unit_amount: Math.round(addon.price * 100),
          },
          quantity: 1,
        });
      }
    }

    // Create Stripe Checkout Session
    const origin = request.headers.get("origin") || "http://localhost:3000";

    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${origin}/booking/confirmation?session_id={CHECKOUT_SESSION_ID}&trek=${trek.slug}`,
      cancel_url: `${origin}/booking?trek=${trek.slug}&cancelled=true`,
      customer_email: travelerEmail,
      metadata: {
        trekId,
        departureDateId: departureDateId || "",
        departureDate,
        groupSize: String(groupSize),
        travelerName,
        travelerEmail,
        nationality,
        passportNo: passportNo || "",
        emergencyContact: emergencyContact || "",
        addOns: addOns ? JSON.stringify(addOns) : "",
        userId: userId || "",
        serverTotal: String(serverTotal),
      },
    });

    return Response.json({ url: checkoutSession.url });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return Response.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
