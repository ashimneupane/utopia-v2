import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return Response.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const userId = session.userId;

    const body = await request.json();
    const { trekId, rating, comment } = body;

    // Validation
    if (!trekId || !rating || !comment) {
      return Response.json(
        { error: "Missing required fields: trekId, rating, comment" },
        { status: 400 }
      );
    }

    if (typeof rating !== "number" || rating < 1 || rating > 5) {
      return Response.json(
        { error: "Rating must be a number between 1 and 5" },
        { status: 400 }
      );
    }

    if (typeof comment !== "string" || comment.trim().length === 0) {
      return Response.json(
        { error: "Comment must be a non-empty string" },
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

    // Create the review
    const review = await prisma.review.create({
      data: {
        trekId,
        userId,
        rating,
        comment: comment.trim(),
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    // Update trek rating and review count
    const allReviews = await prisma.review.findMany({
      where: { trekId },
      select: { rating: true },
    });

    const averageRating =
      allReviews.reduce(
        (sum: number, r: { rating: number }) => sum + r.rating,
        0
      ) / allReviews.length;

    await prisma.trek.update({
      where: { id: trekId },
      data: {
        rating: Math.round(averageRating * 10) / 10,
        reviewCount: allReviews.length,
      },
    });

    return Response.json(review, { status: 201 });
  } catch (error) {
    console.error("Error creating review:", error);
    return Response.json(
      { error: "Failed to create review" },
      { status: 500 }
    );
  }
}
