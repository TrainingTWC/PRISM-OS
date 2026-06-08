import { mutation } from "./_generated/server";
import { SignJWT } from "jose";

export const generateSsoToken = mutation({
  args: {},
  handler: async (ctx) => {
    // In a real app, you would verify the user's session using Convex Auth here
    // const userId = await getAuthUserId(ctx);
    // if (!userId) {
    //   throw new Error("Unauthenticated");
    // }

    // Using a placeholder user ID for this implementation
    const userId = "master-user";

    // The SSO_SECRET_KEY from environment variables
    const secretKey = process.env.SSO_SECRET_KEY;
    if (!secretKey) {
      throw new Error("SSO_SECRET_KEY is not configured");
    }

    const encodedSecret = new TextEncoder().encode(secretKey);

    // Create a short-lived JWT token (e.g. 5 minutes)
    const token = await new SignJWT({ userId, role: "admin" })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("5m")
      .sign(encodedSecret);

    return token;
  },
});
