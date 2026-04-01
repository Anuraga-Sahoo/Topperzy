import connectMongo from '@/lib/db';
import Plan from '@/models/Plan';

export const metadata = {
    title: 'Topperzy Pricing & Subscriptions',
    description: 'Unlock premium mock tests, unlimited test series, and comprehensive PYQs with our affordable subscription plans. Check Topperzy pricing.',
    openGraph: {
        title: 'Topperzy Premium Plans & Pricing',
        description: 'Choose the best plan to supercharge your exam preparation. Unlimited mock tests and performance analytics.',
    }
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
