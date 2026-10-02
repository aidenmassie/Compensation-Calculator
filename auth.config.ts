import type { NextAuthConfig } from 'next-auth';
 
export const authConfig = {
  pages: {
    signIn: '/',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnCompensation = nextUrl.pathname.startsWith('/compensation-calculator');
      if (isOnCompensation) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      } else if (isLoggedIn) {
        return Response.redirect(new URL('/compensation-calculator/management', nextUrl));
      }
      return true;
    },
  },
  providers: [], 
} satisfies NextAuthConfig;