import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export function SmartImage({ image, alt, className = '', priority = false, width = 1600, height = 1000 }) {
    const [failed, setFailed] = useState(false);
    if (failed)
        return null;
    return (_jsxs("picture", { className: "block h-full w-full", children: [image.avif ? _jsx("source", { srcSet: image.avif, type: "image/avif" }) : null, image.webp && image.webp !== image.jpg ? _jsx("source", { srcSet: image.srcSet || image.webp, sizes: image.sizes, type: "image/webp" }) : null, _jsx("img", { src: image.jpg, srcSet: image.srcSet, sizes: image.sizes, alt: alt, width: width, height: height, loading: priority ? 'eager' : 'lazy', decoding: "async", fetchPriority: priority ? 'high' : 'auto', className: className, onError: () => setFailed(true) })] }));
}
