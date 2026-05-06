import { type NextAuthOptions } from "next-auth";
import Google from "next-auth/providers/google";
import { getSupabaseServerClient } from "@/lib/supabase";

export const authOptions: NextAuthOptions = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      authorization: {
        params: {
          prompt: "select_account",
        },
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async signIn({ user }) {
      // Never block OAuth handshake here; we sync user record later in /api/auth/google-token.
      return Boolean(user.email);
    },
    async jwt({ token }) {
      if (!token.email) return token;
      const supabase = getSupabaseServerClient();
      if (!supabase) return token;

      const { data: user } = await supabase
        .from("users")
        .select("id, name")
        .eq("email", token.email)
        .maybeSingle();

      if (user) {
        token.userId = String(user.id);
        token.name = String(user.name ?? token.name ?? "User");
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.userId ?? "");
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth",
  },
};
