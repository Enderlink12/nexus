"use client";
import { useEffect } from "react";

export default function AdBanner({ slotId }: { slotId: string }) {
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error("AdSense error", err);
    }
  }, []);

  return (
    <div className="ad-container" style={{ margin: "32px 0", textAlign: "center", padding: "16px", background: "rgba(255,255,255,0.02)", borderRadius: "8px" }}>
      <span style={{ fontSize: "10px", color: "#666", letterSpacing: "2px", textTransform: "uppercase", display: "block", marginBottom: "12px" }}>Advertisement</span>
      <ins className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-YOUR_ADSENSE_ID_HERE"
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"></ins>
    </div>
  );
}