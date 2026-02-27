import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                username: { label: "Username", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.username || !credentials?.password) return null;

                const admin = await prisma.adminUser.findUnique({
                    where: { username: credentials.username as string },
                });

                if (!admin) return null;

                const passwordMatch = await bcrypt.compare(
                    credentials.password as string,
                    admin.password
                );

                if (!passwordMatch) return null;

                return {
                    id: String(admin.id),
                    name: admin.username,
                    email: admin.email,
                };
            },
        }),
    ],
    pages: {
        signIn: "/login",
    },
    session: {
        strategy: "jwt",
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isAdminPath = nextUrl.pathname.startsWith("/admin");
            if (isAdminPath && !isLoggedIn) return false;
            return true;
        },
    },
});
