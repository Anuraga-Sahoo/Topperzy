import PreviousYearPapersPage from "./PreviousYearPapersPage";

export const metadata = {
  metadataBase: new URL("https://topperzy.com"),

  title: {
    default:
      "Previous Year Question Papers (PYQs) for NEET, JEE, SSC, Banking Exams",
    template: "%s | Topperzy"
  },

  description:
    "Download and practice previous year question papers (PYQs) for NEET, JEE, SSC, Banking and other competitive exams. Analyze exam trends and boost your preparation with Topperzy.",

  keywords: [
    "previous year question papers",
    "pyq papers",
    "neet previous year papers",
    "jee previous year papers",
    "ssc previous year papers",
    "banking previous year papers",
    "exam pyq download",
    "competitive exam preparation India",
    "Topperzy previous papers",
    "exam pattern analysis papers"
  ],

  authors: [{ name: "Topperzy Team" }],
  creator: "Topperzy",
  publisher: "Topperzy",

  alternates: {
    canonical: "/previous-year-papers"
  },

  openGraph: {
    title:
      "Previous Year Question Papers for Competitive Exams | NEET, JEE, SSC",
    description:
      "Access previous year question papers (PYQs) for major competitive exams and improve exam strategy with Topperzy.",
    url: "https://topperzy.com/previous-year-papers",
    siteName: "Topperzy",

    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Topperzy Previous Year Question Papers"
      }
    ],

    locale: "en_IN",
    type: "website"
  },

  twitter: {
    card: "summary_large_image",
    title: "Previous Year Question Papers (PYQs) | Topperzy",
    description:
      "Practice previous year papers and understand real exam patterns with Topperzy.",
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
     <PreviousYearPapersPage/>
    </>
}