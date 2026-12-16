"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase";
import { ALL_GAMES } from "../../lib/games-data";

type SavedRig = {
  cpu: string;
  gpu: string;
  ramGb: string;
  storageGb: string;
  hasSsd: boolean;
};

const DEFAULT_RIG: SavedRig = {
  cpu: "",
  gpu: "",
  ramGb: "16",
  storageGb: "512",
  hasSsd: true,
};

export default function AccountPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Member profile state (synced to Supabase user_metadata)
  const [displayName, setDisplayName] = useState("");
  const [rig, setRig] = useState<SavedRig>(DEFAULT_RIG);
  const [savedGames, setSavedGames] = useState<string[]>([]);
  const [gameFilter, setGameFilter] = useState("");

  function hydrateMemberData(currentUser: User | null) {
    if (!currentUser) {
      setDisplayName("");
      setRig(DEFAULT_RIG);
      setSavedGames([]);
      return;
    }

    const meta = currentUser.user_metadata ?? {};
    setDisplayName(typeof meta.username === "string" ? meta.username : "");
    setRig({
      cpu: typeof meta.rig?.cpu === "string" ? meta.rig.cpu : "",
      gpu: typeof meta.rig?.gpu === "string" ? meta.rig.gpu : "",
      ramGb: typeof meta.rig?.ramGb === "string" ? meta.rig.ramGb : "16",
      storageGb:
        typeof meta.rig?.storageGb === "string" ? meta.rig.storageGb : "512",
      hasSsd: typeof meta.rig?.hasSsd === "boolean" ? meta.rig.hasSsd : true,
    });
    setSavedGames(
      Array.isArray(meta.savedGames)
        ? meta.savedGames.filter((s): s is string => typeof s === "string")
        : []
    );
  }

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(
        ({ data }: Awaited<ReturnType<typeof supabase.auth.getSession>>) => {
          const currentUser = data.session?.user ?? null;
          setUser(currentUser);
          hydrateMemberData(currentUser);
        }
      );

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: unknown, session: { user: User | null } | null) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        hydrateMemberData(currentUser);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  function switchMode(nextMode: "login" | "signup") {
    setMode(nextMode);
    setMessage("");
    setErrorMessage("");
    setPassword("");
    setConfirmPassword("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setErrorMessage("");

    if (!email.trim() || !password) {
      setErrorMessage("Please enter your email and password.");
      return;
    }

    if (mode === "signup") {
      if (!username.trim()) {
        setErrorMessage("Please choose a username.");
        return;
      }

      if (password !== confirmPassword) {
        setErrorMessage("Your passwords do not match.");
        return;
      }

      if (password.length < 6) {
        setErrorMessage("Your password must be at least 6 characters.");
        return;
      }
    }

    setLoading(true);

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              username: username.trim(),
              rig: DEFAULT_RIG,
              savedGames: [],
            },
          },
        });

        if (error) throw error;

        if (data.session) {
          setMessage("Your Nexus account has been created successfully.");
        } else {
          setMessage(
            "Account created! Check your email for a confirmation link before logging in."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;

        setMessage("Welcome back to Nexus!");
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveSetup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;

    setSavingProfile(true);
    setMessage("");
    setErrorMessage("");

    const { data, error } = await supabase.auth.updateUser({
      data: {
        username: displayName.trim() || user.email?.split("@")[0] || "Player",
        rig: {
          cpu: rig.cpu.trim(),
          gpu: rig.gpu.trim(),
          ramGb: rig.ramGb || "16",
          storageGb: rig.storageGb || "512",
          hasSsd: rig.hasSsd,
        },
        savedGames,
      },
    });

    if (error) {
      setErrorMessage(error.message);
    } else {
      if (data.user) setUser(data.user);
      setMessage("Your rig specs and profile have been saved.");
    }

    setSavingProfile(false);
  }

  async function handleToggleGame(slug: string) {
    if (!user) return;

    const nextGames = savedGames.includes(slug)
      ? savedGames.filter((item) => item !== slug)
      : [...savedGames, slug];

    setSavedGames(nextGames);
    setErrorMessage("");

    const { data, error } = await supabase.auth.updateUser({
      data: {
        username: displayName.trim() || user.email?.split("@")[0] || "Player",
        rig,
        savedGames: nextGames,
      },
    });

    if (error) {
      setErrorMessage(error.message);
    } else if (data.user) {
      setUser(data.user);
    }
  }

  async function handleLogout() {
    setLoading(true);
    setErrorMessage("");
    setMessage("");

    const { error } = await supabase.auth.signOut();

    if (error) {
      setErrorMessage(error.message);
    } else {
      setMessage("You have been logged out.");
      setPassword("");
    }

    setLoading(false);
  }

  const savedGameObjects = ALL_GAMES.filter((g) => savedGames.includes(g.slug));
  const filteredLibrary = ALL_GAMES.filter((g) =>
    g.name.toLowerCase().includes(gameFilter.trim().toLowerCase())
  ).slice(0, 8);

  return (
    <main className="account-page">
      <header className="account-nav">
        <a href="/" className="account-logo">
          NEXUS<span>.</span>
        </a>
        <a href="/" className="account-back">
          ← BACK TO NEXUS
        </a>
      </header>

      <section className="account-layout">
        <div className="account-intro">
          <span className="account-eyebrow">YOUR GAMING SPACE / 001</span>

          <h1>
            YOUR SETUP.
            <br />
            YOUR GAMES.
            <br />
            <span>YOUR NEXUS.</span>
          </h1>

          <p>
            Create your own space to save games, organize your hardware and
            keep everything you need in one place.
          </p>

          <div className="account-benefits">
            <div>
              <span>01</span>
              <p>
                <strong>SAVE YOUR GAMES</strong>Keep your favourite titles
                together.
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                <strong>BUILD YOUR SETUP</strong>Keep track of your gaming
                hardware.
              </p>
            </div>
            <div>
              <span>03</span>
              <p>
                <strong>MAKE IT YOURS</strong>Create a personal Nexus profile.
              </p>
            </div>
          </div>
        </div>

        <div className="account-form-panel">
          <div className="account-form-top">
            <span>MEMBER ACCESS</span>
            <span className="account-status">
              <i /> NEXUS ID
            </span>
          </div>

          {user ? (
            <div className="account-signed-in">
              <div className="account-form-heading">
                <h2>
                  WELCOME,{" "}
                  {(displayName || user.email?.split("@")[0] || "PLAYER").toUpperCase()}
                  .
                </h2>
                <p>{user.email}</p>
              </div>

              {message && (
                <p
                  style={{
                    color: "#d9ff70",
                    fontSize: "13px",
                    lineHeight: 1.6,
                    marginBottom: "16px",
                  }}
                >
                  {message}
                </p>
              )}

              {errorMessage && (
                <p
                  style={{
                    color: "#ff8585",
                    fontSize: "13px",
                    lineHeight: 1.6,
                    marginBottom: "16px",
                  }}
                >
                  {errorMessage}
                </p>
              )}

              {/* MY RIG & PROFILE FORM */}
              <form onSubmit={handleSaveSetup}>
                <label>
                  NEXUS USERNAME
                  <input
                    type="text"
                    placeholder="Your gamer tag"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                  />
                </label>

                <label>
                  PROCESSOR (CPU)
                  <input
                    type="text"
                    placeholder="e.g. Ryzen 5 7600 or Core i5-13600K"
                    value={rig.cpu}
                    onChange={(e) => setRig({ ...rig, cpu: e.target.value })}
                  />
                </label>

                <label>
                  GRAPHICS CARD (GPU)
                  <input
                    type="text"
                    placeholder="e.g. RTX 4070 or RX 7800 XT"
                    value={rig.gpu}
                    onChange={(e) => setRig({ ...rig, gpu: e.target.value })}
                  />
                </label>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "12px",
                  }}
                >
                  <label>
                    MEMORY (RAM GB)
                    <input
                      type="number"
                      min="4"
                      max="256"
                      value={rig.ramGb}
                      onChange={(e) =>
                        setRig({ ...rig, ramGb: e.target.value })
                      }
                    />
                  </label>

                  <label>
                    STORAGE (GB)
                    <input
                      type="number"
                      min="64"
                      max="16000"
                      value={rig.storageGb}
                      onChange={(e) =>
                        setRig({ ...rig, storageGb: e.target.value })
                      }
                    />
                  </label>
                </div>

                <div className="account-form-options">
                  <label className="account-remember">
                    <input
                      type="checkbox"
                      checked={rig.hasSsd}
                      onChange={(e) =>
                        setRig({ ...rig, hasSsd: e.target.checked })
                      }
                    />
                    Installed on NVMe / SSD
                  </label>
                  <span style={{ color: "#d9ff70", fontSize: "11px" }}>
                    {rig.cpu && rig.gpu ? "RIG READY" : "INCOMPLETE RIG"}
                  </span>
                </div>

                <button
                  className="account-submit"
                  type="submit"
                  disabled={savingProfile}
                >
                  {savingProfile ? "SAVING SETUP..." : "SAVE MY RIG & PROFILE"}
                  <span>↗</span>
                </button>
              </form>

              {/* SAVED GAMES VAULT */}
              <div
                style={{
                  marginTop: "28px",
                  paddingTop: "22px",
                  borderTop: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  }}
                >
                  <span
                    style={{
                      color: "#d9ff70",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "2px",
                    }}
                  >
                    SAVED GAMES ({savedGameObjects.length})
                  </span>
                  <a
                    href="/games"
                    style={{ color: "#a5a69d", fontSize: "12px" }}
                  >
                    Browse all ↗
                  </a>
                </div>

                {savedGameObjects.length > 0 ? (
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "14px",
                    }}
                  >
                    {savedGameObjects.map((game) => (
                      <div
                        key={game.slug}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "6px 10px",
                          background: "rgba(217, 255, 112, 0.08)",
                          border: "1px solid rgba(217, 255, 112, 0.25)",
                          fontSize: "12px",
                        }}
                      >
                        <a
                          href={`/games/${game.slug}`}
                          style={{ color: "#f2f2e9", textDecoration: "none" }}
                        >
                          {game.name} ↗
                        </a>
                        <button
                          type="button"
                          onClick={() => handleToggleGame(game.slug)}
                          aria-label={`Remove ${game.name}`}
                          style={{
                            background: "none",
                            border: "none",
                            color: "#a5a69d",
                            cursor: "pointer",
                            padding: 0,
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p
                    style={{
                      color: "#a5a69d",
                      fontSize: "13px",
                      marginBottom: "12px",
                    }}
                  >
                    No saved games yet. Add titles below for instant benchmark
                    access.
                  </p>
                )}

                <input
                  type="text"
                  placeholder="Search games to add to your vault..."
                  value={gameFilter}
                  onChange={(e) => setGameFilter(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "#f2f2e9",
                    fontSize: "13px",
                    marginBottom: "10px",
                  }}
                />

                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {filteredLibrary.map((game) => {
                    const isSaved = savedGames.includes(game.slug);
                    return (
                      <button
                        key={game.slug}
                        type="button"
                        onClick={() => handleToggleGame(game.slug)}
                        style={{
                          padding: "5px 10px",
                          fontSize: "11px",
                          cursor: "pointer",
                          border: isSaved
                            ? "1px solid #d9ff70"
                            : "1px solid rgba(255,255,255,0.14)",
                          background: isSaved
                            ? "rgba(217, 255, 112, 0.14)"
                            : "transparent",
                          color: isSaved ? "#d9ff70" : "#a5a69d",
                        }}
                      >
                        {isSaved ? `✓ ${game.name}` : `+ ${game.name}`}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                className="account-submit"
                type="button"
                onClick={handleLogout}
                disabled={loading}
                style={{
                  marginTop: "24px",
                  background: "transparent",
                  color: "#f2f2e9",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                {loading ? "LOGGING OUT..." : "LOG OUT OF NEXUS"}
                <span>↗</span>
              </button>
            </div>
          ) : (
            <>
              <div className="account-switch">
                <button
                  className={mode === "login" ? "active" : ""}
                  onClick={() => switchMode("login")}
                >
                  LOG IN
                </button>
                <button
                  className={mode === "signup" ? "active" : ""}
                  onClick={() => switchMode("signup")}
                >
                  CREATE ACCOUNT
                </button>
              </div>

              <div className="account-form-heading">
                <h2>{mode === "login" ? "WELCOME BACK." : "JOIN NEXUS."}</h2>
                <p>
                  {mode === "login"
                    ? "Enter your details to access your account."
                    : "Create an account and make Nexus yours."}
                </p>
              </div>

              {message && (
                <p
                  style={{
                    color: "#d9ff70",
                    fontSize: "13px",
                    lineHeight: 1.6,
                    marginBottom: "18px",
                  }}
                >
                  {message}
                </p>
              )}

              {errorMessage && (
                <p
                  style={{
                    color: "#ff8585",
                    fontSize: "13px",
                    lineHeight: 1.6,
                    marginBottom: "18px",
                  }}
                >
                  {errorMessage}
                </p>
              )}

              <form onSubmit={handleSubmit}>
                {mode === "signup" && (
                  <label>
                    USERNAME
                    <input
                      type="text"
                      placeholder="Choose a username"
                      autoComplete="username"
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                    />
                  </label>
                )}

                <label>
                  EMAIL ADDRESS
                  <input
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>

                <label>
                  PASSWORD
                  <div className="account-password-wrap">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      autoComplete={
                        mode === "login" ? "current-password" : "new-password"
                      }
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "HIDE" : "SHOW"}
                    </button>
                  </div>
                </label>

                {mode === "signup" && (
                  <label>
                    CONFIRM PASSWORD
                    <input
                      type="password"
                      placeholder="Enter your password again"
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                    />
                  </label>
                )}

                {mode === "login" && (
                  <div className="account-form-options">
                    <label className="account-remember">
                      <input type="checkbox" />
                      Remember me
                    </label>
                    <span>Forgot password?</span>
                  </div>
                )}

                <button
                  className="account-submit"
                  type="submit"
                  disabled={loading}
                >
                  {loading
                    ? "PLEASE WAIT..."
                    : mode === "login"
                      ? "LOG IN TO NEXUS"
                      : "CREATE MY ACCOUNT"}
                  <span>↗</span>
                </button>
              </form>

              <div className="account-form-footer">
                {mode === "login"
                  ? "NEW TO NEXUS? "
                  : "ALREADY HAVE AN ACCOUNT? "}
                <button
                  onClick={() =>
                    switchMode(mode === "login" ? "signup" : "login")
                  }
                >
                  {mode === "login" ? "CREATE AN ACCOUNT" : "LOG IN"}
                </button>
              </div>
            </>
          )}

          <div className="account-security">
            <span>✳</span>
            YOUR GAMING WORLD. ALL IN ONE PLACE.
          </div>
        </div>
      </section>

      <footer className="account-footer">
        <span>© 2026 NEXUS</span>
        <span>GAMING. HARDWARE. KNOWLEDGE.</span>
        <span>BUILT FOR GAMERS.</span>
      </footer>
    </main>
  );
}