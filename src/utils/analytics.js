import { sendGAEvent } from '@next/third-parties/google';

/**
 * Dispatches custom Google Analytics 4 tracking events safely from the client-side browser context.
 * Will not error on the server or block performance. Includes dev mode verbosity for debugging.
 * 
 * @param {string} action - The core action being taken (e.g. 'test_started')
 * @param {string} category - The group the event belongs to (e.g. 'exam_funnel')
 * @param {string} label - Unique identifier or contextual note (e.g. 'mock_exam_1')
 * @param {number|string|object} value - Specific metric, sub-object or integer values tied to action
 */
export const trackEvent = (action, category, label, value) => {
    // Analytics only runs in a browser context (safe protection against SSR mismatch)
    if (typeof window === 'undefined') return;

    // Construct unified standardized object tracking format
    const eventPayload = {
        event: action,
        event_category: category,
        event_label: label,
        ...((typeof value === 'object' && value !== null) ? value : { value })
    };

    // Dev mode console verification (no impact to production DOM generation)
    if (process.env.NODE_ENV === "development") {
        console.log(`[GA4 Analytics Dispatch]:`, eventPayload);
    }

    // Try sending explicitly via Next.js Google Third-Party integrations
    try {
        sendGAEvent(eventPayload);
    } catch (e) {
        if (process.env.NODE_ENV === "development") {
            console.error(`[GA4 Error]: Failed to dispatch event '${action}'.`, e);
        }
    }
};
