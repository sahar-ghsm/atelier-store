import { createAuthClient } from "better-auth/react";

// Browser-side Better Auth client.
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
});
