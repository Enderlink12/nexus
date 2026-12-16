"use client";
import { useState } from "react";

export default function BlogComments({ guideSlug }: { guideSlug: string }) {
  const [comments, setComments] = useState<string[]>([
    "This guide helped me drop my GPU temps by 6C. Absolute game changer!",
    "Great breakdown. Are you testing with Ray Tracing enabled or disabled?"
  ]);
  const [newComment, setNewComment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, newComment]);
    setNewComment("");
  };

  return (
    <section style={{ marginTop: "60px", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "40px" }}>
      <h3 style={{ color: "#f2f2e9", fontSize: "24px", marginBottom: "24px" }}>Discussion ({comments.length})</h3>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <textarea 
          value={newComment} 
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Leave a comment or question about this guide..."
          style={{ width: "100%", padding: "14px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", color: "#f2f2e9", minHeight: "100px", resize: "vertical" }}
          aria-label="Leave a comment"
        />
        <button type="submit" style={{ alignSelf: "flex-end", background: "#d9ff70", color: "#090a08", border: "none", padding: "10px 24px", fontWeight: "bold", borderRadius: "4px", cursor: "pointer" }}>
          Post Comment
        </button>
      </form>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {comments.map((comment, index) => (
          <div key={index} style={{ background: "rgba(255,255,255,0.02)", padding: "16px", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.05)" }}>
            <span style={{ display: "block", fontSize: "12px", color: "#d9ff70", marginBottom: "6px", fontWeight: "bold" }}>Nexus Member</span>
            <p style={{ color: "#f2f2e9", margin: 0, fontSize: "15px" }}>{comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}