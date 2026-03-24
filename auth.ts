import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import { resend } from "@/lib/resend"
import { WelcomeEmail } from "@/components/emails/WelcomeEmail"
import authConfig from "./auth.config"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "database" },
  ...authConfig,
  callbacks: {
    async session({ session, user }: any) {
      if (session.user && user?.id) {
        session.user.id = user.id;
        session.user.role = user.role || "CANDIDATE";
      }
      return session;
    },
  },
  events: {
    async createUser({ user }) {
      if (!resend) {
        console.warn("Resend not configured. Welcome email skipped.");
        return;
      }
      if (user.email && user.name) {
        try {
          await resend.emails.send({
            from: 'New Horizon <onboarding@resend.dev>',
            to: user.email,
            subject: 'Welcome to New Horizon!',
            react: WelcomeEmail({ userFirstname: user.name.split(' ')[0] }),
          });
          console.log(`Welcome email sent to ${user.email}`);
        } catch (error) {
          console.error("Failed to send welcome email:", error);
        }
      }
    },
  },
  pages: {
    signIn: "/login",
  },
  trustHost: true,
})
