"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

export default function CommunityPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    const { data, error } = await supabase
      .from("rig_posts")
      .select("*")
      .order("created_at", { ascending: false });
    
    if (data) setPosts(data);
    setLoading(false);
  }

  async function handleUpvote(id: string, currentVotes: number) {
    // Optimistic UI update
    setPosts(posts.map(p => p.id === id ? { ...p, upvotes: p.upvotes + 1 } : p));
    await supabase.from("rig_posts").update({ upvotes: currentVotes + 1 }).eq("id", id);
  }

  return (
    <main className="games-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      

      <section className="games-hero" style={{ paddingBottom: "30px" }}>
        <div className="games-eyebrow"><span aria-hidden="true" /> NEXUS COMMUNITY</div>
        <h1>THE RIG<br /><span>GALLERY.</span></h1>
        <p>Explore PC builds, share your own setup, and see what hardware other players are running.</p>
        <div style={{ marginTop: "30px" }}>
          <Link href="/community/new" className="button-primary" style={{ padding: "14px 24px", fontSize: "14px" }}>
            POST YOUR RIG <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section style={{ maxWidth: "1200px", width: "100%", margin: "0 auto", padding: "0 24px 80px" }}>
        {loading ? (
          <p style={{ color: "#a5a69d", textAlign: "center" }}>Loading community rigs...</p>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", background: "rgba(0,0,0,0.2)", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
            <h3 style={{ color: "#f2f2e9", margin: "0 0 10px" }}>No rigs posted yet.</h3>
            <p style={{ color: "#a5a69d", margin: 0 }}>Be the first to show off your setup!</p>
          </div>
        ) : (
          <div className="community-feed">
            {posts.map(post => (
              <article key={post.id} className="rig-card">
                {post.image_url ? (
                  <div className="rig-image-container" role="img" aria-label={`Photo of ${post.title}`} style={{ backgroundImage: `url(${post.image_url})` }} />
                ) : (
                  <div className="rig-no-image">NO IMAGE PROVIDED</div>
                )}
                <div className="rig-content">
                  <h3 className="rig-title">{post.title}</h3>
                  <p className="rig-description">{post.description}</p>
                  
                  <div className="rig-specs">
                    {post.cpu && <div><strong>CPU</strong> {post.cpu}</div>}
                    {post.gpu && <div><strong>GPU</strong> {post.gpu}</div>}
                    {post.ram && <div><strong>RAM</strong> {post.ram}</div>}
                  </div>

                  <div className="rig-footer">
                    <button onClick={() => handleUpvote(post.id, post.upvotes)} className="upvote-btn" aria-label={`Upvote ${post.title} rig`}>
                      ▲ {post.upvotes}
                    </button>
                    <span className="rig-date">
                      {new Date(post.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="games-footer" style={{ marginTop: "auto" }}>
        <Link href="/" className="games-logo">NEXUS<span>.</span></Link>
        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#a5a69d" }}>
          <Link href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy</Link>
          <Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>Terms</Link>
          <Link href="/disclosure" style={{ color: "inherit", textDecoration: "none" }}>Disclosure</Link>
        </div>
      </footer>
    </main>
  );
}