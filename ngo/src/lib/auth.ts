import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { connectDB } from '@/config/database';
import User from '@/models/User';
import { verifyPassword } from '@/lib/password';

export const authConfig = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password required');
        }

        await connectDB();

        const user = await User.findOne({ email: credentials.email.toLowerCase().trim() }).exec();

        if (!user) {
          throw new Error('User not found');
        }

        if (!user.password) {
          throw new Error('User has no password set');
        }

        const isPasswordValid = verifyPassword(credentials.password, user.password);

        if (!isPasswordValid) {
          throw new Error('Invalid password');
        }

        if (user.status !== 'active') {
          throw new Error(`User account is ${user.status}`);
        }

        // Update lastLogin
        user.lastLogin = new Date();
        await user.save();

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          image: user.avatar,
          role: user.role,
        };
      },
    }),
  ],

  pages: {
    signIn: '/auth/signin',
    signUp: '/auth/signup',
    error: '/auth/error',
  },

  callbacks: {
    // Include role in JWT
    async jwt({ token, user }: any) {
      if (user) {
        token.role = (user as any).role;
        token.id = user.id;
      }
      return token;
    },

    // Include JWT properties in session
    async session({ session, token }: any) {
      if (session.user) {
        session.user.role = token.role as string;
        (session.user as any).id = token.id as string;
      }
      return session;
    },
  },

  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  jwt: {
    secret: process.env.NEXTAUTH_SECRET,
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const _nextAuth = NextAuth(authConfig as any) as any;

export const { handlers, auth, signIn, signOut } = _nextAuth;

export default _nextAuth;
