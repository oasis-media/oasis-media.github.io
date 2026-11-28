import { visit } from "unist-util-visit";

const esc = (s = "") =>
    String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const DIRECTIVES = ["textDirective", "leafDirective", "containerDirective"];
const html = (value) => ({ type: "html", value });

export default function remarkShortcuts() {
    return (tree) => {
        let n = 0; // sidenote counter, resets for each page

        // Images alone on a line: ![alt](url "caption") + #full | #margin | nothing

        // Images alone on a line:
        // ![alt](url "caption")
        // #full | #margin | #viewport=5% | #viewport=20-40%
        visit(tree, "paragraph", (node, index, parent) => {
            if (!parent || index == null) return;
            if (node.children.length !== 1 || node.children[0].type !== "image") return;

            const { url, alt, title } = node.children[0];

            let src = url;
            let mode = "normal";
            let viewport = null;

            // Read our custom URL fragment
            const hashIndex = url.lastIndexOf("#");

            if (hashIndex !== -1) {
                const fragment = url.slice(hashIndex + 1);
                src = url.slice(0, hashIndex);

                const parts = fragment.split("&");

                for (const part of parts) {
                    if (part === "full" || part === "margin") {
                        mode = part;
                    }

                    if (part.startsWith("viewport=")) {
                        viewport = part.slice("viewport=".length);
                    }
                }
            }

            // Parse viewport percentage
            let start = 0;
            let end = 10;

            if (viewport) {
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

            const img = `<img src="${esc(src)}" alt="${esc(alt)}">`;
            const cap = title
                ? `<figcaption>${esc(title)}</figcaption>`
                : "";

            const viewportClass = hasViewport ? " image-viewport" : "";

            const figureContent = hasViewport
                ? `<div class="viewport-window" data-start="${start}" data-end="${end}">
                       ${img}
                   </div>`
                : img;

            parent.children[index] = html(
                mode === "full"
                    ? `<figure class="fullwidth${viewportClass}">${figureContent}${cap}</figure>`
                    : mode === "margin"
                        ? `<figure class="${viewportClass.trim()}"><span class="marginnote">${figureContent}${cap}</span></figure>`
                        : `<figure class="${viewportClass.trim()}">${figureContent}${cap}</figure>`
            );
        });


        // Shortcuts
        visit(tree, (node, index, parent) => {
            if (!DIRECTIVES.includes(node.type) || !parent || index == null) return;
            const data = (node.data ||= {});

            if (node.name === "margin") {
                data.hName = "span";
                data.hProperties = { className: ["marginnote"] };
            } else if (node.name === "side") {
                data.hName = "span";
                data.hProperties = { className: ["sidenote"] };
                parent.children.splice(
                    index,
                    0,
                    html(`<label  class="margin-toggle sidenote-number"></label>`),
                    html(`<input type="checkbox"  class="margin-toggle">`),
                );
                return index + 3; // continue after the sidenote
            } else if (node.name === "epigraph") {
                const { by, source } = node.attributes ?? {};
                const footer = [];
                if (by) footer.push({ type: "text", value: by });
                if (by && source) footer.push({ type: "text", value: ", " });
                if (source)
                    footer.push({
                        type: "emphasis",
                        data: { hName: "cite" },
                        children: [{ type: "text", value: source }],
                    });
                const inner = [...node.children];
                if (footer.length)
                    inner.push({
                        type: "paragraph",
                        data: { hName: "footer" },
                        children: footer,
                    });
                data.hName = "div";
                data.hProperties = { className: ["epigraph"] };
                node.children = [{ type: "blockquote", children: inner }];
            }
        });
    };
}
