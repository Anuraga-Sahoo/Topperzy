import GoogleProvider from "next-auth/providers/google";
import dbConnect from "@/lib/db";
import User from "@/models/User";

export const authOptions = {
    debug: process.env.NODE_ENV !== "production",
    session: {
        strategy: "jwt"
    },
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
    ],
    callbacks: {
        async signIn({ user, account, profile }) {
            if (account.provider === "google") {
                const { name, email, image } = user;
                try {
                    await dbConnect();
                    const userExists = await User.findOne({ email });
                    if (!userExists) {
                        await User.create({
                            name,
                            email,
                            image,
                            subscription: 'free',
                        });
                    }
                    return true;
                } catch (error) {
                    console.error("Error saving user to DB:", error);
                    return false;
                }
            }
            return true;
        },
        async jwt({ token, user }) {
            // 'user' is only present on the very first login
            // If token.id is missing, this heals older sessions!
            if (user || !token.id) {
                try {
                    await dbConnect();
                    const dbUser = await User.findOne({ email: token.email });
                    if (dbUser) {
                        token.id = dbUser._id.toString();
                        token.subscription = dbUser.subscription;
                        token.name = dbUser.name;
                        token.image = dbUser.image;
                        token.phone = dbUser.phone;
                    }
                } catch (error) {
                    console.error("Error fetching user data for JWT:", error);
                }
            }
            return token;
        },
        async session({ session, token }) {
            // Now we just map token data to session. ZERO DATABASE QUERIES!
            if (token) {
                session.user.id = token.id;
                session.user.subscription = token.subscription;
                session.user.name = token.name;
                session.user.image = token.image;
                session.user.phone = token.phone;
            }
            return session;
        },
        async redirect({ url, baseUrl }) {
            // Force redirect to dashboard if resolving to home
            if (url === '/' || url === baseUrl) {
                return baseUrl + '/dashboard';
            }
            // Allows relative callback URLs
            if (url.startsWith("/")) return `${baseUrl}${url}`;
            // Allows callback URLs on the same origin
            else if (new URL(url).origin === baseUrl) return url;
            return baseUrl + '/dashboard';
        },
    },
    pages: {
        signIn: '/login', // Custom login page
    },
};
