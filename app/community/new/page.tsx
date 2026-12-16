"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function NewRigPage() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [hardware, setHardware] = useState({ cpu: "", gpu: "", ram: "" });

  useEffect(() => {
    async function checkAuth() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/account"); // Redirect to login if not signed in
      } else {
        setUserId(session.user.id);
        // Pre-fill hardware from their saved profile
        const { data } = await supabase.from("hardware_profiles").select("cpu, gpu, ram").eq("user_id", session.user.id).maybeSingle();
        if (data) setHardware({ cpu: data.cpu || "", gpu: data.gpu || "", ram: data.ram || "" });
      }
    }
    checkAuth();
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title) return setError("Please provide a title for your rig.");
    
    setLoading(true);
    setError("");
    let imageUrl = null;

    try {
      // 1. Upload image if provided
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
        const { error: uploadError } = await supabase.storage.from("rig_images").upload(fileName, file);
        
        if (uploadError) throw uploadError;
        
        const { data: { publicUrl } } = supabase.storage.from("rig_images").getPublicUrl(fileName);
        imageUrl = publicUrl;
      }

      // 2. Create post in database
      const { error: dbError } = await supabase.from("rig_posts").insert({
        user_id: userId,
        title,
        description,
        image_url: imageUrl,
        cpu: hardware.cpu,
        gpu: hardware.gpu,
        ram: hardware.ram
      });

      if (dbError) throw dbError;
      
      router.push("/community");
      router.refresh();
      
    } catch (err: any) {
      setError(err.message || "Failed to post rig. Please try again.");
      setLoading(false);
    }
  }

  if (!userId) return null; // Prevent flash while redirecting

  return (
    <main className="games-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      

      <section style={{ maxWidth: "700px", width: "100%", margin: "60px auto", padding: "0 24px 80px" }}>
        <Link href="/community" style={{ color: "#a5a69d", textDecoration: "none", fontSize: "14px", display: "inline-block", marginBottom: "20px" }}><span aria-hidden="true">←</span> Back to Gallery</Link>
        <h1 style={{ color: "#f2f2e9", fontSize: "36px", marginBottom: "10px", textTransform: "uppercase" }}>Post Your Rig</h1>
        <p style={{ color: "#b7b8ae", marginBottom: "30px", lineHeight: "1.6" }}>
          Show off your setup. Your saved PC specs have been automatically attached.
        </p>

        {error && <div style={{ background: "rgba(255, 60, 60, 0.1)", color: "#ff6b6b", padding: "14px", borderRadius: "8px", border: "1px solid rgba(255, 60, 60, 0.2)", marginBottom: "20px" }}>{error}</div>}

        <form onSubmit={handleSubmit} className="upload-form">
          <div>
            <label htmlFor="rig-title">RIG NAME / TITLE *</label>
            <input type="text" id="rig-title" aria-required="true" placeholder="e.g. My First Custom Loop" value={title} onChange={e => setTitle(e.target.value)} required />
          </div>

          <div>
            <label htmlFor="rig-desc">DESCRIPTION (OPTIONAL)</label>
            <textarea id="rig-desc" placeholder="Tell us about the build process, temps, or your favorite games to play on it..." rows={4} value={description} onChange={e => setDescription(e.target.value)} />
          </div>

          <div>
            <label htmlFor="rig-file">UPLOAD PHOTO (OPTIONAL)</label>
            <input type="file" id="rig-file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)} />
            <span style={{ display: "block", fontSize: "11px", color: "#a5a69d", marginTop: "4px" }}>Max 5MB. JPEG or PNG.</span>
          </div>

          <div style={{ padding: "16px", background: "rgba(217, 255, 112, 0.05)", border: "1px dashed rgba(217, 255, 112, 0.2)", borderRadius: "8px" }}>
            <label style={{ color: "#d9ff70", marginBottom: "12px" }}>ATTACHED SPECS</label>
            <div style={{ display: "grid", gap: "10px" }}>
              <input type="text" value={hardware.cpu} onChange={e => setHardware({...hardware, cpu: e.target.value})} placeholder="CPU" />
              <input type="text" value={hardware.gpu} onChange={e => setHardware({...hardware, gpu: e.target.value})} placeholder="GPU" />
              <input type="text" value={hardware.ram} onChange={e => setHardware({...hardware, ram: e.target.value})} placeholder="RAM" />
            </div>
            <span style={{ display: "block", fontSize: "11px", color: "#a5a69d", marginTop: "12px" }}>You can edit these just for this post without changing your master profile.</span>
          </div>

          <button type="submit" disabled={loading} className="button-primary" style={{ padding: "16px", fontSize: "14px", marginTop: "10px", opacity: loading ? 0.7 : 1 }}>
            {loading ? "POSTING RIG..." : "PUBLISH TO GALLERY"}
          </button>
        </form>
      </section>
    </main>
  );
}