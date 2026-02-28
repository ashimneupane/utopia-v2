import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const session = await getSession();
    // Guest booking allowed — userId is optional
    const userId = session?.userId;

    const body = await request.json();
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
    } = body;

    // Validation
    if (
      !trekId ||
      !departureDateId ||
      !groupSize ||
      !travelerName ||
      !travelerEmail ||
      !nationality
    ) {
      return Response.json(
        {
          error:
            "Missing required fields: trekId, departureDateId, groupSize, travelerName, travelerEmail, nationality",
        },
        { status: 400 }
      );
    }

    if (typeof groupSize !== "number" || groupSize < 1) {
      return Response.json(
        { error: "Group size must be a positive number" },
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

    // Verify group size is within limits
    if (groupSize < trek.groupSizeMin || groupSize > trek.groupSizeMax) {
      return Response.json(
        {
          error: `Group size must be between ${trek.groupSizeMin} and ${trek.groupSizeMax}`,
        },
        { status: 400 }
      );
    }

    // Verify departure date exists and has availability
    const departureDate = await prisma.departureDate.findUnique({
      where: { id: departureDateId },
    });

    if (!departureDate) {
      return Response.json(
        { error: "Departure date not found" },
        { status: 404 }
      );
    }

    if (departureDate.trekId !== trekId) {
      return Response.json(
        { error: "Departure date does not belong to this trek" },
        { status: 400 }
      );
    }

    if (departureDate.status !== "open") {
      return Response.json(
        { error: "This departure date is no longer available" },
        { status: 400 }
      );
    }

    if (departureDate.availableSpots < groupSize) {
      return Response.json(
        {
          error: `Only ${departureDate.availableSpots} spots available for this departure date`,
        },
        { status: 400 }
      );
    }

    // Calculate total price
    const totalPrice = trek.price * groupSize;

    // For guest bookings, create/find a guest user
    let bookingUserId = userId;
    if (!bookingUserId) {
      // Check if guest user with this email exists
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

    // Create booking and update departure date in a transaction
    const [booking] = await prisma.$transaction([
      prisma.booking.create({
        data: {
          trekId,
          userId: bookingUserId,
          departureDate: departureDate.date,
          groupSize,
          totalPrice,
          travelerName,
          travelerEmail,
          nationality,
          passportNo: passportNo || null,
          emergencyContact: emergencyContact || null,
          addOns: addOns ? JSON.stringify(addOns) : null,
        },
        include: {
          trek: {
            select: {
              name: true,
              slug: true,
              duration: true,
            },
          },
        },
      }),
      prisma.departureDate.update({
        where: { id: departureDateId },
        data: {
          availableSpots: departureDate.availableSpots - groupSize,
          status:
            departureDate.availableSpots - groupSize <= 0 ? "full" : "open",
        },
      }),
    ]);

    return Response.json(booking, { status: 201 });
  } catch (error) {
    console.error("Error creating booking:", error);
    return Response.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return Response.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const userId = session.userId;

    const bookings = await prisma.booking.findMany({
      where: { userId },
      include: {
        trek: {
          select: {
            name: true,
            slug: true,
            heroImage: true,
            duration: true,
            difficulty: true,
            region: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // Parse addOns JSON for each booking
    const parsed = bookings.map(
      (booking: { addOns: string | null; [key: string]: unknown }) => ({
        ...booking,
        addOns: booking.addOns ? JSON.parse(booking.addOns) : null,
      })
    );

    return Response.json({ bookings: parsed });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return Response.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}
