import { clearAuthCookie } from "@/lib/auth";

export async function POST() {
  try {
    await clearAuthCookie();
    return Response.json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Error during logout:", error);
    return Response.json({ error: "Failed to log out" }, { status: 500 });
  }
}
