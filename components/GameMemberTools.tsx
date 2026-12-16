"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type GameConfigNote = {
  resolution: string;
  sensitivity: string;
  preset: string;
  notes: string;
};

const EMPTY_CONFIG: GameConfigNote = {
  resolution: "",
  sensitivity: "",
  preset: "",
  notes: "",
};

function useNexusUser() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(
        ({ data }: Awaited<ReturnType<typeof supabase.auth.getSession>>) => {
          setUser(data.session?.user ?? null);
          setReady(true);
        }
      );

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: unknown, session: { user: User | null } | null) => {
        setUser(session?.user ?? null);
        setReady(true);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  return { user, setUser, ready };
}

export function SaveGameButton({
  slug,
  gameName,
}: {
  slug: string;
  gameName: string;
}) {
  const { user, setUser, ready } = useNexusUser();
  const [saving, setSaving] = useState(false);

  if (!ready) return null;

  if (!user) {
    return (
      <Link
        href="/account"
        className="profile-main-button"
        style={{
          background: "transparent",
          color: "#d9ff70",
          border: "1px solid rgba(217, 255, 112, 0.4)",
        }}
      >
        + SAVE TO VAULT ↗
      </Link>
    );
  }

  const savedGames: string[] = Array.isArray(user.user_metadata?.savedGames)
    ? user.user_metadata.savedGames.filter(
        (item: unknown): item is string => typeof item === "string"
      )
    : [];

  const isSaved = savedGames.includes(slug);

  async function handleToggle() {
    if (!user || saving) return;
    setSaving(true);

    const nextGames = isSaved
      ? savedGames.filter((item) => item !== slug)
      : [...savedGames, slug];

    const { data, error } = await supabase.auth.updateUser({
      data: { savedGames: nextGames },
    });

    if (!error && data.user) {
      setUser(data.user);
    }

    setSaving(false);
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={saving}
      aria-pressed={isSaved}
      aria-label={
        isSaved
          ? `Remove ${gameName} from your Nexus vault`
          : `Save ${gameName} to your Nexus vault`
      }
      className="profile-main-button"
      style={{
        cursor: "pointer",
        background: isSaved ? "rgba(217, 255, 112, 0.14)" : "transparent",
        color: "#d9ff70",
        border: "1px solid #d9ff70",
      }}
    >
      {saving
        ? "UPDATING..."
        : isSaved
          ? "✓ SAVED IN VAULT"
          : "+ SAVE TO VAULT"}
    </button>
  );
}

export function GameConfigVault({
  slug,
  gameName,
}: {
  slug: string;
  gameName: string;
}) {
  const { user, setUser, ready } = useNexusUser();
  const [config, setConfig] = useState<GameConfigNote>(EMPTY_CONFIG);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!user) {
      setConfig(EMPTY_CONFIG);
      return;
    }

    const allConfigs = user.user_metadata?.gameConfigs;
    const saved =
      allConfigs && typeof allConfigs === "object" ? allConfigs[slug] : null;

    if (saved && typeof saved === "object") {
      setConfig({
        resolution:
          typeof saved.resolution === "string" ? saved.resolution : "",
        sensitivity:
          typeof saved.sensitivity === "string" ? saved.sensitivity : "",
        preset: typeof saved.preset === "string" ? saved.preset : "",
        notes: typeof saved.notes === "string" ? saved.notes : "",
      });
    } else {
      setConfig(EMPTY_CONFIG);
    }
  }, [user, slug]);

  if (!ready) return null;

  if (!user) {
    return (
      <div
        style={{
          marginTop: "28px",
          padding: "20px 22px",
          background: "rgba(217, 255, 112, 0.05)",
          border: "1px solid rgba(217, 255, 112, 0.2)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "14px",
        }}
      >
        <div>
          <span
            style={{
              color: "#d9ff70",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "1.8px",
            }}
          >
            NEXUS MEMBER CONFIG VAULT
          </span>
          <p style={{ color: "#f2f2e9", fontSize: "14px", marginTop: "6px" }}>
            Sign in to save your personal resolution, mouse sensitivity, and
            graphics settings for {gameName}.
          </p>
        </div>
        <Link
          href="/account"
          style={{
            color: "#d9ff70",
            fontWeight: 700,
            fontSize: "12px",
            letterSpacing: "1.2px",
            textDecoration: "none",
          }}
        >
          SIGN IN OR JOIN ↗
        </Link>
      </div>
    );
  }

  async function handleSaveConfig(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;

    setSaving(true);
    setStatus("");

    const existingConfigs =
      user.user_metadata?.gameConfigs &&
      typeof user.user_metadata.gameConfigs === "object"
        ? user.user_metadata.gameConfigs
        : {};

    const nextConfigs = {
      ...existingConfigs,
      [slug]: {
        resolution: config.resolution.trim(),
        sensitivity: config.sensitivity.trim(),
        preset: config.preset.trim(),
        notes: config.notes.trim(),
      },
    };

    const { data, error } = await supabase.auth.updateUser({
      data: { gameConfigs: nextConfigs },
    });

    if (error) {
      setStatus(error.message);
    } else {
      if (data.user) setUser(data.user);
      setStatus(`Saved your ${gameName} config to your account.`);
    }

    setSaving(false);
  }

  return (
    <form
      onSubmit={handleSaveConfig}
      style={{
        marginTop: "28px",
        padding: "24px",
        background: "rgba(255, 255, 255, 0.025)",
        border: "1px solid rgba(217, 255, 112, 0.22)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
          marginBottom: "16px",
        }}
      >
        <div>
          <span
            style={{
              color: "#d9ff70",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "1.8px",
            }}
          >
            MY {gameName.toUpperCase()} CONFIG VAULT
          </span>
          <p style={{ color: "#a5a69d", fontSize: "13px", marginTop: "4px" }}>
            Store your personal settings so you never lose them after a patch or
            reinstall.
          </p>
        </div>
        <Link
          href="/account"
          style={{ color: "#d9ff70", fontSize: "12px", textDecoration: "none" }}
        >
          View all saved games ↗
        </Link>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "12px",
          marginBottom: "12px",
        }}
      >
        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "11px", letterSpacing: "1.4px", color: "#a5a69d" }}>
          RESOLUTION & HZ
          <input
            type="text"
            placeholder="e.g. 1920x1080 @ 240Hz"
            value={config.resolution}
            onChange={(e) =>
              setConfig({ ...config, resolution: e.target.value })
            }
            style={{
              padding: "10px 12px",
              background: "rgba(0, 0, 0, 0.35)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              color: "#f2f2e9",
              fontSize: "13px",
            }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "11px", letterSpacing: "1.4px", color: "#a5a69d" }}>
          DPI & SENSITIVITY
          <input
            type="text"
            placeholder="e.g. 800 DPI · 0.35 sens"
            value={config.sensitivity}
            onChange={(e) =>
              setConfig({ ...config, sensitivity: e.target.value })
            }
            style={{
              padding: "10px 12px",
              background: "rgba(0, 0, 0, 0.35)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              color: "#f2f2e9",
              fontSize: "13px",
            }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "11px", letterSpacing: "1.4px", color: "#a5a69d" }}>
          GRAPHICS / UPSCALER
          <input
            type="text"
            placeholder="e.g. High · DLSS Quality"
            value={config.preset}
            onChange={(e) => setConfig({ ...config, preset: e.target.value })}
            style={{
              padding: "10px 12px",
              background: "rgba(0, 0, 0, 0.35)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              color: "#f2f2e9",
              fontSize: "13px",
            }}
          />
        </label>
      </div>

      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "11px", letterSpacing: "1.4px", color: "#a5a69d", marginBottom: "14px" }}>
        LAUNCH OPTIONS & EXTRA NOTES
        <textarea
          rows={2}
          placeholder="e.g. -high -novid, Reflex On + Boost, custom crosshair code..."
          value={config.notes}
          onChange={(e) => setConfig({ ...config, notes: e.target.value })}
          style={{
            padding: "10px 12px",
            background: "rgba(0, 0, 0, 0.35)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            color: "#f2f2e9",
            fontSize: "13px",
            resize: "vertical",
          }}
        />
      </label>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "14px",
        }}
      >
        <button
          type="submit"
          disabled={saving}
          className="profile-main-button"
          style={{ cursor: "pointer" }}
        >
          {saving ? "SAVING CONFIG..." : "SAVE MY GAME CONFIG ↗"}
        </button>
        {status && (
          <span style={{ color: "#d9ff70", fontSize: "13px" }}>{status}</span>
        )}
      </div>
    </form>
  );
}