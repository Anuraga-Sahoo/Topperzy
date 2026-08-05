import katex from 'katex';

/**
 * Parses TipTap HTML content and pre-renders any LaTeX formulas (inline $...$ and block $$...$$)
 * using KaTeX on the server. This prevents client-side rendering layout shifts (CLS) and improves SEO.
 * It operates by splitting the HTML on tags so it only modifies text nodes.
 *
 * @param {string} html - Raw HTML from TipTap containing LaTeX strings
 * @returns {string} - Compiled HTML with pre-rendered KaTeX markup
 */
export function renderMathInHtml(html) {
    if (!html) return '';

    // Split HTML by tags (<...>) to isolate raw text nodes and preserve tags/attributes
    const parts = html.split(/(<[^>]+>)/g);

    const processedParts = parts.map((part) => {
        // If it is an HTML tag, return it untouched
        if (part.startsWith('<') && part.endsWith('>')) {
            return part;
        }

        let text = part;

        // 1. Process Display Math: $$formula$$
        text = text.replace(/\$\$([\s\S]+?)\$\$/g, (match, math) => {
            try {
                return `<div class="katex-display-wrapper my-6 overflow-x-auto py-2 flex justify-center text-center select-all">${katex.renderToString(math.trim(), {
                    displayMode: true,
                    throwOnError: false,
                })}</div>`;
            } catch (err) {
                console.error('KaTeX display error:', err);
                return match;
            }
        });

        // 2. Process Inline Math: $formula$ (ignores spaces immediately adjacent to the boundaries)
        text = text.replace(/\$([^\s\$](?:[^\$]*?[^\s\$])?)\$/g, (match, math) => {
            try {
                return `<span class="katex-inline-wrapper inline-block select-all px-0.5">${katex.renderToString(math.trim(), {
                    displayMode: false,
                    throwOnError: false,
                })}</span>`;
            } catch (err) {
                console.error('KaTeX inline error:', err);
                return match;
            }
        });

        return text;
    });

    return processedParts.join('');
}
