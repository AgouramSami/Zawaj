import { PrismaAdapter } from "@auth/prisma-adapter";
import { verify } from "@node-rs/argon2";
import { prisma } from "@zawaj/db";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  trustHost: true,
  session: { strategy: "database", maxAge: 30 * 24 * 60 * 60 },
  pages: {
    signIn: "/connexion",
  },
  providers: [
    Credentials({
      credentials: {
        memberNumber: { label: "Numéro de membre", type: "text" },
        password: { label: "Mot de passe", type: "password" },
      },
      authorize: async (credentials) => {
        const rawNum = credentials?.memberNumber;
        const password = credentials?.password;
        if (typeof rawNum !== "string" || typeof password !== "string") return null;

        const memberNumber = parseInt(rawNum.replace(/\s/g, ""), 10);
        if (Number.isNaN(memberNumber)) return null;

        const user = await prisma.user.findUnique({
          where: { memberNumber },
        });

        if (!user?.passwordHash) return null;
        if (user.lockedUntil && user.lockedUntil > new Date()) return null;

        const ok = await verify(user.passwordHash, password);
        if (!ok) {
          await prisma.user.update({
            where: { id: user.id },
            data: { failedLoginAttempts: { increment: 1 } },
          });
          return null;
        }

        await prisma.user.update({
          where: { id: user.id },
          data: { failedLoginAttempts: 0, lastLoginAt: new Date() },
        });

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        };
      },
    }),
  ],
  callbacks: {
    session: async ({ session, user }) => {
      const dbUser = await prisma.user.findUnique({
        where: { id: user.id },
        select: { role: true, gender: true, memberNumber: true },
      });
      if (session.user && dbUser) {
        session.user.id = user.id;
        session.user.role = dbUser.role;
        session.user.gender = dbUser.gender;
        session.user.memberNumber = dbUser.memberNumber;
      }
      return session;
    },
  },
});
