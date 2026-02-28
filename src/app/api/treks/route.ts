import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Pagination
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") || "10", 10))
    );
    const skip = (page - 1) * limit;

    // Filters
    const region = searchParams.get("region");
    const difficulty = searchParams.get("difficulty");
    const minDuration = searchParams.get("minDuration");
    const maxDuration = searchParams.get("maxDuration");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const search = searchParams.get("search");
    const featured = searchParams.get("featured");
    const sort = searchParams.get("sort") || "price-asc";

    // Build where clause
    const where: Record<string, unknown> = {};

    if (region) {
      where.region = region;
    }

    if (difficulty) {
      where.difficulty = difficulty;
    }

    if (featured === "true") {
      where.featured = true;
    }

    if (minDuration || maxDuration) {
      where.duration = {
        ...(minDuration ? { gte: parseInt(minDuration, 10) } : {}),
        ...(maxDuration ? { lte: parseInt(maxDuration, 10) } : {}),
      };
    }

    if (minPrice || maxPrice) {
      where.price = {
        ...(minPrice ? { gte: parseInt(minPrice, 10) } : {}),
        ...(maxPrice ? { lte: parseInt(maxPrice, 10) } : {}),
      };
    }

    if (search) {
      where.name = { contains: search };
    }

    // Build orderBy
    let orderBy: Record<string, string> = {};
    switch (sort) {
      case "price-asc":
        orderBy = { price: "asc" };
        break;
      case "price-desc":
        orderBy = { price: "desc" };
        break;
      case "duration-asc":
        orderBy = { duration: "asc" };
        break;
      case "duration-desc":
        orderBy = { duration: "desc" };
        break;
      case "rating":
        orderBy = { rating: "desc" };
        break;
      default:
        orderBy = { price: "asc" };
    }

    const [treks, total] = await Promise.all([
      prisma.trek.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        select: {
          id: true,
          name: true,
          slug: true,
          region: true,
          difficulty: true,
          duration: true,
          maxAltitude: true,
          price: true,
          shortDescription: true,
          highlights: true,
          bestSeasons: true,
          groupSizeMin: true,
          groupSizeMax: true,
          heroImage: true,
          rating: true,
          reviewCount: true,
          featured: true,
        },
      }),
      prisma.trek.count({ where }),
    ]);

    // Parse JSON string fields
    const parsed = treks.map(
      (trek: { highlights: string; bestSeasons: string }) => ({
        ...trek,
        highlights: JSON.parse(trek.highlights),
        bestSeasons: JSON.parse(trek.bestSeasons),
      })
    );

    return NextResponse.json({
      treks: parsed,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching treks:", error);
    return NextResponse.json(
      { error: "Failed to fetch treks" },
      { status: 500 }
    );
  }
}
