// types/next-auth.d.ts
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      // thêm fields khác nếu có
    } & DefaultSession["user"];
  }
}