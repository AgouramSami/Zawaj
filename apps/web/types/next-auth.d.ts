import type { Gender, Role } from "@prisma/client";
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: Role;
      gender: Gender;
      memberNumber: number;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: Role;
    gender?: Gender;
    memberNumber?: number;
  }
}
