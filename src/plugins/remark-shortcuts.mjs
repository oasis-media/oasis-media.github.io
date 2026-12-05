
import { visit } from "unist-util-visit";

const esc = (s = "") =>
    String(s)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

const DIRECTIVES = [
    "textDirective",
    "leafDirective",
    "containerDirective",
];

const toggle = (extra = "", tag = "") => [
    html(`<label class="margin-toggle${extra}"${tag ? ` data-tag="(${esc(tag)})"` : ""}></label>`),
    html(`<input type="checkbox" class="margin-toggle">`),
];

const html = (value) => ({
    type: "html",
    value,
});

export default function remarkShortcuts() {
    return (tree) => {
        let n = 0; // Sidenote counter, resets for each page

        // --------------------------------------------------
        // Images
        //
        // Supports:
        // #full
        // #margin
        // #viewport=5%
        // #viewport=20-40%
        // #full&viewport=20-40%
        // #margin&viewport=5%
        // --------------------------------------------------

        visit(tree, "image", (node, index, parent) => {
            if (!parent || index == null) return;

            const originalUrl = node.url;
            const { alt = "", title = "" } = node;

            let src = originalUrl;
            let mode = "normal";
            let viewport = null;

            // Detect our custom URL fragment
            const hashIndex = originalUrl.lastIndexOf("#");

            if (hashIndex !== -1) {
                const fragment = originalUrl.slice(hashIndex + 1);
                const parts = fragment.split("&");

                src = originalUrl.slice(0, hashIndex);

                for (const part of parts) {
                    if (part === "full" || part === "margin") {
                        mode = part;
                    }

                    if (part.startsWith("viewport=")) {
                        try {
                            viewport = decodeURIComponent(
                                part.slice("viewport=".length)
                            );
                        } catch {
                            viewport = part.slice("viewport=".length);
                        }
                    }
                }
            }

            // Is this a standalone image paragraph?
            const standalone =
                parent.type === "paragraph" &&
                parent.children.length === 1 &&
                parent.children[0] === node;

            // Leave ordinary inline images unchanged
            // unless they have a custom fragment.
            if (hashIndex === -1 && !standalone) {
                return;
            }

            // Remove the custom fragment from the image node
            // before Astro processes the final Markdown tree.
            node.url = src;

            // Parse viewport percentages
            let start = 0;
            let end = 10;

            if (viewport !== null) {
                const range = viewport.match(
                    /^(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)%$/
                );

                const center = viewport.match(
                    /^(\d+(?:\.\d+)?)%$/
                );

                if (range) {
                    start = Number(range[1]);
                    end = Number(range[2]);
                } else if (center) {
                    const value = Number(center[1]);

                    start = value - 5;
                    end = value + 5;
                }

                start = Math.max(0, Math.min(100, start));
                end = Math.max(start, Math.min(100, end));
            }

            const hasViewport = viewport !== null;

            const img = `<img src="${esc(src)}" alt="${esc(alt)}"${title ? ` title="${esc(title)}"` : ""
                }>`;

            const cap = title
                ? `<figcaption>${esc(title)}</figcaption>`
                : "";

            // Use a span for inline compatibility:
            // margin directives contain inline content.
            const imageContent = hasViewport
                ? `<span class="viewport-window" data-start="${start}" data-end="${end}">${img}</span>`
                : img;

            let output;

            if (standalone) {
                if (mode === "full") {
                    output = `<figure class="fullwidth">${imageContent}${cap}</figure>`;
                } else if (mode === "margin") {
                    output = `<figure><span class="marginnote">${imageContent}${cap}</span></figure>`;
                } else {
                    output = `<figure>${imageContent}${cap}</figure>`;
                }
            } else {
                // Inline image, for example inside :margin[...]
                output = imageContent;
            }

            parent.children[index] = html(output);
        });

        // --------------------------------------------------
        // Shortcuts
        // Keep your existing directive behavior
        // --------------------------------------------------

        visit(tree, (node, index, parent) => {
            if (
                !DIRECTIVES.includes(node.type) ||
                !parent ||
                index == null
            ) {
                return;
            }

            const data = (node.data ||= {});
            
            if (node.name === "margin") {
                const { tag } = node.attributes ?? {};

                data.hName = "span";
                    data.hProperties = {
                        className: ["marginnote collapsible"],
                        ...(tag && { dataTag: tag }),
                    };
                parent.children.splice(index, 0, ...toggle(" marginnote-icon", tag));

                return index + 3;
            
            } else if (node.name === "side") {
                data.hName = "span";
                data.hProperties = { className: ["sidenote collapsible"] };

                parent.children.splice(index, 0, ...toggle(" sidenote-number"));

                return index + 3;
            } else if (node.name === "epigraph") {
                const { by, source } = node.attributes ?? {};
                const footer = [];

                if (by) {
                    footer.push({
                        type: "text",
                        value: by,
                    });
                }

                if (by && source) {
                    footer.push({
                        type: "text",
                        value: ", ",
                    });
                }

                if (source) {
                    footer.push({
                        type: "emphasis",
                        data: {
                            hName: "cite",
                        },
                        children: [
                            {
                                type: "text",
                                value: source,
                            },
                        ],
                    });
                }

                const inner = [...node.children];

                if (footer.length) {
                    inner.push({
                        type: "paragraph",
                        data: {
                            hName: "footer",
                        },
                        children: footer,
                    });
                }

                data.hName = "div";
                data.hProperties = {
                    className: ["epigraph"],
                };

                node.children = [
                    {
                        type: "blockquote",
                        children: inner,
                    },
                ];
} else if (node.name === "frise") {
    const { data: src, scroll, from, to } = node.attributes ?? {};

    if (!src) {
        console.warn("Missing data in ::frise directive");
        return;
    }

    if (scroll !== undefined || from || to) {
        data.hName = "span";
        data.hProperties = {
            className: ["viewport-frise"],
            ...(from && { dataFrom: from }),
            ...(to && { dataTo: to }),
        };
        node.children = [html(`<span class="frise" data-src="${esc(src)}"></span>`)];
    } else {
        data.hName = "span";
        data.hProperties = { className: ["frise"], dataSrc: src };
    }
}
        });

        // --------------------------------------------------
// +colored text+  ->  <span class="colored">colored text</span>
// --------------------------------------------------
visit(tree, "text", (node, index, parent) => {
    if (!parent || index == null) return;

// $colored text$  ->  <span class="colored">colored text</span>
const re = /\$(?=\S)([^$\n]+?)(?<=\S)\$/g;
    const value = node.value;
    const out = [];
    let last = 0;
    let m;

    while ((m = re.exec(value))) {
        if (m.index > last) {
            out.push({ type: "text", value: value.slice(last, m.index) });
        }
        out.push({
            type: "emphasis",
            data: { hName: "span", hProperties: { className: ["colored"] } },
            children: [{ type: "text", value: m[1] }],
        });
        last = m.index + m[0].length;
    }

    if (!out.length) return;

    if (last < value.length) {
        out.push({ type: "text", value: value.slice(last) });
    }

    parent.children.splice(index, 1, ...out);
    return index + out.length; // skip what we just inserted
});
    };
}
