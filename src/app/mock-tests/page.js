import MockTestsPage from "./MockTestsPage";

export const metadata = {
  metadataBase: new URL("https://topperzy.com"),

  title: {
    default:
      "Free Mock Tests for Competitive Exams | NEET, JEE, SSC, Banking Practice Tests",
    template: "%s | Topperzy"
  },

  description:
    "Practice free mock tests for NEET, JEE, SSC, Banking and other competitive exams on Topperzy. Improve speed, accuracy and confidence with real exam simulation tests designed by experts.",

  keywords: [
    "mock test online",
    "free mock test",
    "neet mock test",
    "jee mock test",
    "ssc mock test",
    "banking mock test",
    "test series online",
    "practice test platform",
    "competitive exam preparation India",
    "Topperzy mock tests",
    "online MCQ practice",
    "AI exam preparation platform"
  ],

  authors: [{ name: "Topperzy Team" }],
  creator: "Topperzy",
  publisher: "Topperzy",

  alternates: {
    canonical: "/mock-tests"
  },

  openGraph: {
    title:
      "Free Mock Tests for Competitive Exams | NEET, JEE, SSC Practice Tests",
    description:
      "Attempt real exam-level mock tests and boost your performance with Topperzy's smart test series platform.",
    url: "https://topperzy.com/mock-tests",
    siteName: "Topperzy",

    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Topperzy Mock Tests Platform"
      }
    ],

    locale: "en_IN",
    type: "website"
  },

  twitter: {
    card: "summary_large_image",
    title: "Free Mock Tests for Competitive Exams | Topperzy",
    description:
      "Practice full-length mock tests and improve exam performance with Topperzy.",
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

export default function page(){
    return <>
    <MockTestsPage/>
    
      {/* Structured Data SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalWebPage",
            name: "Topperzy Mock Tests",
            description:
              "Practice mock tests for competitive exams including NEET, JEE, SSC and Banking exams.",
            url: "https://topperzy.com/mock-tests",
            publisher: {
              "@type": "Organization",
              name: "Topperzy",
              logo: {
                "@type": "ImageObject",
                url: "https://topperzy.com/logo.png",
              },
            },
            mainEntity: {
              "@type": "ItemList",
              name: "Competitive Exam Mock Tests",
              itemListElement: [
                {
                  "@type": "Course",
                  name: "NEET Mock Tests",
                },
                {
                  "@type": "Course",
                  name: "JEE Mock Tests",
                },
                {
                  "@type": "Course",
                  name: "SSC Mock Tests",
                },
                {
                  "@type": "Course",
                  name: "Banking Mock Tests",
                },
              ],
            },
          }),
        }}
      />
    </>
}