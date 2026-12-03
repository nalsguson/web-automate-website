import Link from "next/link";
import { parseInlineLinks } from "@/lib/blog-posts";

// Renders blog text with [anchor](/path) markers turned into real links.
// Used by both the /blog/[slug] page and the /blog modal so the silo
// links show up identically in both reading views.
export default function RichText({ text }: { text: string }) {
  return (
    <>
      {parseInlineLinks(text).map((seg, i) =>
        seg.href ? (
          <Link
            key={i}
            href={seg.href}
            className="font-semibold text-teal-300 underline decoration-teal-300/40 underline-offset-4 hover:text-teal-200"
          >
            {seg.text}
          </Link>
        ) : (
          <span key={i}>{seg.text}</span>
        )
      )}
    </>
  );
}
