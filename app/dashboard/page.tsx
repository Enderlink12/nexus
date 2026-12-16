"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace("/account");
      } else {
        setUser(data.session.user);
      }
      setLoading(false);
    });

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((_event, session) => {
        if (!session) {
          router.replace("/account");
        } else {
          setUser(session.user);
        }
      });

    return () => subscription.unsubscribe();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/account");
  }

  if (loading || !user) {
    return <main className="nexus-dashboard-loading">Loading Nexus...</main>;
  }

  const username =
    user.user_metadata?.username || user.email?.split("@")[0] || "Player";

  return (
    <main className="nexus-dashboard">
      <nav className="dashboard-nav">
        <a href="/" className="dashboard-logo">NEXUS<span>.</span></a>
        <div className="dashboard-nav-right">
          <span className="dashboard-user-email">{user.email}</span>
          <button onClick={handleLogout} className="dashboard-logout">
            Log out
          </button>
        </div>
      </nav>

      <section className="dashboard-content">
        <div className="dashboard-welcome">
          <div>
            <p className="dashboard-eyebrow">YOUR NEXUS</p>
            <h1>Welcome back, <span>{username}</span>.</h1>
            <p className="dashboard-subtitle">
              Your gaming profile, setup and favourites — all in one place.
            </p>
          </div>
          <div className="dashboard-avatar">
            {username.charAt(0).toUpperCase()}
          </div>
        </div>

        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-eyebrow">YOUR SPACE</p>
            <h2>Your dashboard</h2>
          </div>
          <span className="dashboard-status">ACCOUNT ACTIVE</span>
        </div>

        <div className="dashboard-grid">
          <a href="/games" className="dashboard-card dashboard-card-featured">
            <span className="dashboard-card-number">01 / LIBRARY</span>
            <div>
              <h3>Explore games</h3>
              <p>Browse games, compare requirements and find your next favourite.</p>
            </div>
            <span className="dashboard-card-arrow">↗</span>
          </a>

          <div className="dashboard-card">
            <span className="dashboard-card-number">02 / PROFILE</span>
            <div>
              <h3>Your profile</h3>
              <p>Your Nexus account information and personal details.</p>
            </div>
            <span className="dashboard-coming-soon">MORE SOON</span>
          </div>

          <a href="/dashboard/hardware" className="dashboard-card">
            <span className="dashboard-card-number">03 / HARDWARE</span>
            <div>
              <h3>My PC setup</h3>
              <p>Manage your processor, graphics card, memory, storage and operating system.</p>
            </div>
            <span className="dashboard-card-arrow">↗</span>
          </a>

          <div className="dashboard-card">
            <span className="dashboard-card-number">04 / FAVOURITES</span>
            <div>
              <h3>Saved games</h3>
              <p>Build your own collection of games you want to play.</p>
            </div>
            <span className="dashboard-coming-soon">MORE SOON</span>
          </div>
        </div>

        <div className="dashboard-bottom">
          <div>
            <p className="dashboard-eyebrow">BUILT FOR YOUR NEXT LEVEL</p>
            <h2>Your gaming world starts here.</h2>
            <p>We're building more tools to help you get the most out of your setup.</p>
          </div>
          <a href="/games" className="dashboard-browse-button">
            Browse games <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}

