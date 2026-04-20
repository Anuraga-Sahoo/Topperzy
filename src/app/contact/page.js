import ContactClient from "./ContactClient";

export const metadata = {
  title: {
    default: "Contact Us | Topperzy Support & Student Help",
    template: "%s | Topperzy"
  },

  description:
    "Contact the Topperzy team for support, feedback, partnerships, or exam preparation help. We're here to assist students with their learning journey.",

  keywords: [
    "contact Topperzy",
    "Topperzy support",
    "student support Topperzy",
    "exam preparation help",
    "mock test platform contact",
    "Topperzy customer support",
    "education platform contact India"
  ],

  authors: [{ name: "Topperzy Team" }],
  creator: "Topperzy",
  publisher: "Topperzy",

  metadataBase: new URL("https://topperzy.com"),

  alternates: {
    canonical: "/contact"
  },

  openGraph: {
    title: "Contact Topperzy | Student Support & Help Center",
    description:
      "Need help with Topperzy? Reach out to our support team for assistance with exams, mock tests, or platform guidance.",
    url: "https://topperzy.com/contact",
    siteName: "Topperzy",
    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Contact Topperzy Support"
      }
    ],
    locale: "en_IN",
    type: "website"
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact Topperzy | Student Support",
    description:
      "Reach out to Topperzy for exam preparation support, feedback, or collaboration inquiries.",
    images: ["/thumbnail.png"]
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },

  category: "education"
};

export default function ContactPage() {
  return <ContactClient/>;
}