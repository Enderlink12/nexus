export const instant = false;
"use client";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getGuideBySlug } from "../../../lib/guides-data";
import BlogComments from "@/components/BlogComments";

export default async function GuidePage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  return (
    <main style={{ maxWidth: "800px", margin: "0 auto", padding: "60px 24px" }}>
      <Link href="/guides" style={{ color: "#d9ff70", textDecoration: "none", fontSize: "14px", fontWeight: "bold", display: "inline-block", marginBottom: "24px" }}>
        ← Back to Guides
      </Link>

      <span style={{ color: "#a5a69d", fontSize: "14px" }}>{guide.date} • By {guide.author}</span>
      <h1 style={{ color: "#f2f2e9", fontSize: "40px", fontWeight: 900, marginTop: "8px", marginBottom: "24px", lineHeight: 1.2 }}>{guide.title}</h1>
      
      {guide.image && (
        <div style={{ width: "100%", height: "400px", backgroundImage: `url(${guide.image})`, backgroundSize: "cover", backgroundPosition: "center", borderRadius: "12px", marginBottom: "40px" }} />
      )}

      <article style={{ color: "#f2f2e9", fontSize: "18px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: guide.content.replace(/\n/g, '<br />') }} />

      <BlogComments guideSlug={slug} />
    </main>
  );
}