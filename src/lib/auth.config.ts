import GitHub from "next-auth/providers/github"
import Okta from "next-auth/providers/okta"
import Google from "next-auth/providers/google"
import type { NextAuthConfig } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { compare } from "bcryptjs";
import { db } from "./db"
import { z } from "zod";

const CredentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export default { providers: [
    GitHub({ allowDangerousEmailAccountLinking: true }), 
    Okta({ allowDangerousEmailAccountLinking: true }), 
    Google({ allowDangerousEmailAccountLinking: true }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      // Trả về user nếu hợp lệ
      async authorize(raw) {
        const parsed = CredentialsSchema.safeParse(raw);
        if (!parsed.success) return null;
        const { email, password } = parsed.data;
        const user = await db.user.findUnique({ where: { email } });
        if (!user) return null;
        const ok = await compare(password, user.passwordHash);
        return ok ? { id: user.id, name: user.name, email: user.email } : null;
      },
    }),
] } satisfies NextAuthConfig