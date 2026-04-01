import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';

export default function MathRenderer({ text, formula, inline, className = '' }) {
    // Mode 1: Direct formula passing
    if (formula) {
        // Auto-detect if formula contains $$ or \[ to override 'inline' prop
        const isBlock = formula.startsWith('$$') || formula.startsWith('\\[') || (!inline && typeof inline !== 'undefined' ? false : !inline);
        
        let cleanFormula = formula;
        if (formula.startsWith('$$') && formula.endsWith('$$')) cleanFormula = formula.slice(2, -2);
        else if (formula.startsWith('\\[') && formula.endsWith('\\]')) cleanFormula = formula.slice(2, -2);
        else if (formula.startsWith('$') && formula.endsWith('$')) cleanFormula = formula.slice(1, -1);
        else if (formula.startsWith('\\(') && formula.endsWith('\\)')) cleanFormula = formula.slice(2, -2);

        return isBlock ? (
            <BlockMath math={cleanFormula} renderError={(e) => <span className="text-red-500">{e.message}</span>} />
        ) : (
            <InlineMath math={cleanFormula} renderError={(e) => <span className="text-red-500">{e.message}</span>} />
        );
    }

    // Mode 2: Mixed text with math (handling existing functionality)
    if (!text) return null;

    // Split text by $$...$$, \[...\], $...$, \(...\)
    const regex = /(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\$[\s\S]*?\$|\\\([\s\S]*?\\\))/g;
    const parts = text.split(regex);

    // If it's pure text without any math, just return it
    if (parts.length === 1) {
        return <span className={`math-renderer-wrapper ${className}`}>{text}</span>;
    }

    return (
        <span className={`math-renderer-wrapper ${className}`}>
            {parts.map((part, index) => {
                if (part.startsWith('$$') && part.endsWith('$$')) {
                    return <BlockMath key={index} math={part.slice(2, -2)} renderError={(e) => <span className="text-red-500">{e.message}</span>} />;
                }
                if (part.startsWith('\\[') && part.endsWith('\\]')) {
                    return <BlockMath key={index} math={part.slice(2, -2)} renderError={(e) => <span className="text-red-500">{e.message}</span>} />;
                }
                if (part.startsWith('$') && part.endsWith('$')) {
                    return <InlineMath key={index} math={part.slice(1, -1)} renderError={(e) => <span className="text-red-500">{e.message}</span>} />;
                }
                if (part.startsWith('\\(') && part.endsWith('\\)')) {
                    return <InlineMath key={index} math={part.slice(2, -2)} renderError={(e) => <span className="text-red-500">{e.message}</span>} />;
                }
                // Regular text
                return <span key={index}>{part}</span>;
            })}
        </span>
    );
}
