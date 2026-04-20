import connectMongo from '@/lib/db';
import Plan from '@/models/Plan';

export const metadata = {
  title: {
    default: "Topperzy Pricing | Affordable Mock Tests & Exam Preparation Plans",
    template: "%s | Topperzy"
  },

  description:
    "Explore Topperzy’s affordable subscription plans with unlimited mock tests, PYQs, performance analytics, and structured exam preparation tools designed for students across India.",

  keywords: [
    "Topperzy pricing",
    "mock test subscription India",
    "online test series pricing",
    "exam preparation subscription",
    "affordable mock tests platform",
    "student practice test subscription",
    "Topperzy premium plans",
    "competitive exam test series price",
    "MCQ practice subscription",
    "online exam preparation plans"
  ],

  metadataBase: new URL("https://topperzy.com"),

  alternates: {
    canonical: "/pricing"
  },

  openGraph: {
    title: "Topperzy Pricing | Premium Mock Tests & Exam Preparation Plans",
    description:
      "Unlock unlimited mock tests, PYQs, and smart analytics with Topperzy’s affordable student subscription plans.",
    url: "https://topperzy.com/pricing",
    siteName: "Topperzy",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Topperzy Pricing Plans"
      }
    ]
  },

  twitter: {
    card: "summary_large_image",
    title: "Topperzy Subscription Plans | Smart Exam Preparation",
    description:
      "Choose the right Topperzy plan and get unlimited mock tests, PYQs, and performance insights.",
    images: ["/thumbnail.png"]
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },

  category: "education"
};

export default async function PricingLayout({ children }) {
    let jsonLd = null;

    try {
        await connectMongo();
        const plans = await Plan.find({ status: { $ne: 'inactive' } }).lean();

        if (plans && plans.length > 0) {
            jsonLd = {
                '@context': 'https://schema.org',
                '@type': 'Product',
                name: 'Topperzy Premium Subscription',
                description: 'Full-access subscription for unlimited mock tests, previous year papers, and performance analytics.',
                brand: {
                    '@type': 'Brand',
                    name: 'Topperzy'
                },
                offers: {
                    '@type': 'AggregateOffer',
                    offerCount: plans.length,
                    lowPrice: Math.min(...plans.map(p => p.price)),
                    highPrice: Math.max(...plans.map(p => p.price)),
                    priceCurrency: 'INR'
                }
            };
        }
    } catch (error) {
        console.error("Pricing SEO JSON-LD Error:", error);
    }

    return (
        <>
            {jsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            )}
            {children}
        </>
    );
}
