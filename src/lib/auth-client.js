import { createAuthClient } from "better-auth/react";
import { adminClient } from "better-auth/client/plugins";

function getClientBaseURL() {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return undefined;
}

export const authClient = createAuthClient({
  baseURL: getClientBaseURL(),
  plugins: [adminClient()],
});

export const { signIn, signUp, signOut, useSession } = authClient;
