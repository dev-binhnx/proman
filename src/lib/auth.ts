import NextAuth from "next-auth"
import authConfig from "./auth.config"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { db } from "@/lib/db"

const isProd = process.env.NODE_ENV === "production";
const isLocalhost = process.env.AUTH_URL?.includes("localhost");

export const { auth, handlers, signIn, signOut } = NextAuth({
  debug: !isProd,
  // cookies: isProd && isLocalhost ? {
  //   sessionToken: {
  //     name: "authjs.session-token",
  //     options: { httpOnly: true, sameSite: "lax", path: "/", secure: false },
  //   },
  // } : undefined,
  session: { strategy: "database" },
  ...authConfig,
  adapter: PrismaAdapter(db),
  callbacks: {
    async jwt({ token, user }) {
      console.log("jwt callback", { token, user });
      //if (user) token.uid = (user as any).id;
      return token;
    },
    async session({ session, token }) {
      console.log("session callback", { session, token });
      //if (session.user && token.uid) (session.user as any).id = token.uid as string;
      return session;
    },
  },
})