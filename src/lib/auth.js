import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { admin } from "better-auth/plugins";
import client, { db } from "./mongodb.js";

const ADMIN_EMAIL = "shimul181163@gmail.com";

function extractHost(value) {
  if (!value) return null;
  const cleaned = value.trim().replace(/^https?:\/\//i, "").split("/")[0];
  return cleaned || null;
}

function extractOrigin(value) {
  if (!value) return null;
  const trimmed = value.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    try {
      return new URL(trimmed).origin;
    } catch {
      return null;
    }
  }
  const host = extractHost(trimmed);
  if (!host) return null;
  const isLocal = host.startsWith("localhost") || host.startsWith("127.");
  return `${isLocal ? "http" : "https"}://${host}`;
}

const envHostSources = [
  process.env.BETTER_AUTH_URL,
  process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
  process.env.NEXT_PUBLIC_SITE_URL,
  process.env.VERCEL_URL,
  process.env.VERCEL_BRANCH_URL,
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
];

const envHosts = envHostSources.map(extractHost).filter(Boolean);
const envOrigins = envHostSources.map(extractOrigin).filter(Boolean);

const allowedHosts = Array.from(
  new Set([
    "localhost",
    "localhost:*",
    "127.0.0.1",
    "127.0.0.1:*",
    "*.vercel.app",
    "shimulislam.vercel.app",
    "*",
    ...envHosts,
  ])
);

const staticTrustedOrigins = Array.from(
  new Set([
    "http://localhost:3000",
    "http://localhost:*",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:*",
    "https://*.vercel.app",
    "https://shimulislam.vercel.app",
    ...envOrigins,
  ])
);

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: {
    allowedHosts,
    fallback:
      extractOrigin(process.env.BETTER_AUTH_URL) ||
      extractOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
      extractOrigin(process.env.VERCEL_URL) ||
      "http://localhost:3000",
    protocol: "auto",
  },
  trustedOrigins: (request) => {
    const reqOrigin = request?.headers?.get("origin");
    const rawHost =
      request?.headers?.get("x-forwarded-host") || request?.headers?.get("host") || "";
    const reqHost = rawHost.split(",")[0].trim();
    const rawProto = request?.headers?.get("x-forwarded-proto") || "";
    const reqProto =
      rawProto.split(",")[0].trim() ||
      (reqHost.startsWith("localhost") || reqHost.startsWith("127.") ? "http" : "https");

    const dynamicOrigins = [...staticTrustedOrigins];
    if (reqHost) {
      dynamicOrigins.push(`${reqProto}://${reqHost}`);
      dynamicOrigins.push(`https://${reqHost}`);
      if (reqHost.startsWith("localhost") || reqHost.startsWith("127.")) {
        dynamicOrigins.push(`http://${reqHost}`);
      }
    }
    if (reqOrigin && reqHost) {
      const originHost = extractHost(reqOrigin);
      const bareReqHost = reqHost.replace(/^www\./i, "");
      const bareOriginHost = originHost?.replace(/^www\./i, "");
      if (originHost === reqHost || (bareOriginHost && bareOriginHost === bareReqHost)) {
        dynamicOrigins.push(reqOrigin);
      }
    }
    return dynamicOrigins;
  },
  advanced: {
    trustedProxyHeaders: true,
  },
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (user.email === ADMIN_EMAIL) {
            return {
              data: {
                ...user,
                role: "admin",
              },
            };
          }
        },
      },
    },
  },
  plugins: [
    admin({
      defaultRole: "user",
      adminRole: "admin",
      adminUserIds: ["6addd92574c7625ae23f5dfe"],
    }),
  ],
});
