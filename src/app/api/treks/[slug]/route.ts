import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const trek = await prisma.trek.findUnique({
      where: { slug },
      include: {
        itinerary: {
          orderBy: { day: "asc" },
        },
        departureDates: {
          where: {
            date: { gte: new Date() },
            status: "open",
          },
          orderBy: { date: "asc" },
        },
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!trek) {
      return NextResponse.json(
        { error: "Trek not found" },
        { status: 404 }
      );
    }

    // Compute average rating from reviews
    const averageRating =
      trek.reviews.length > 0
        ? trek.reviews.reduce(
            (sum: number, r: { rating: number }) => sum + r.rating,
            0
          ) / trek.reviews.length
        : 0;

    // Parse JSON string fields
    const response = {
      ...trek,
      highlights: JSON.parse(trek.highlights),
      bestSeasons: JSON.parse(trek.bestSeasons),
      images: JSON.parse(trek.images),
      averageRating: Math.round(averageRating * 10) / 10,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching trek:", error);
    return NextResponse.json(
      { error: "Failed to fetch trek" },
      { status: 500 }
    );
  }
}
