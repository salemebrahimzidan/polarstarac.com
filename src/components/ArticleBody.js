import { jsx as _jsx } from "react/jsx-runtime";
function blocksFrom(text) {
    const blocks = [];
    let current = [];
    const flush = () => {
        if (current.length)
            blocks.push(current.join('\n'));
        current = [];
    };
    for (const line of text.trim().split('\n')) {
        if (line.startsWith('## ') || line.startsWith('### ')) {
            flush();
            blocks.push(line);
            continue;
        }
        if (!line.trim()) {
            flush();
            continue;
        }
        current.push(line);
    }
    flush();
    return blocks;
}
export function ArticleBody({ text }) {
    const blocks = blocksFrom(text);
    return (_jsx("div", { className: "space-y-5 text-[17px] leading-8 text-charcoal", children: blocks.map((block, index) => {
            if (block.startsWith('### ')) {
                return _jsx("h3", { className: "pt-2 text-xl font-bold text-ink", children: block.slice(4) }, index);
            }
            if (block.startsWith('## ')) {
                return _jsx("h2", { className: "pt-3 text-2xl font-extrabold text-ink", children: block.slice(3) }, index);
            }
            const lines = block.split('\n');
            if (lines.every((line) => line.startsWith('- '))) {
                return (_jsx("ul", { className: "space-y-2 ps-5", children: lines.map((line) => (_jsx("li", { className: "relative before:absolute before:top-3 before:-start-4 before:size-1.5 before:rounded-full before:bg-gold", children: line.slice(2) }, line))) }, index));
            }
            return _jsx("p", { children: block }, index);
        }) }));
}
