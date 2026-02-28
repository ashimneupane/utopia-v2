import { getSessionUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getSessionUser();

    if (!user) {
      return Response.json(
        { error: "Not authenticated" },
        { status: 401 }
      );
    }

    return Response.json({ user });
  } catch (error) {
    console.error("Error fetching current user:", error);
    return Response.json(
      { error: "Failed to fetch user" },
      { status: 500 }
    );
  }
}
