"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function NavLinkInner({
  href,
  label,
  activeClass,
  baseClass = "",
  ariaLabel,
}: {
  href: string;
  label: string;
  activeClass: string;
  baseClass?: string;
  ariaLabel?: string;
}) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/" && Boolean(pathname?.startsWith(`${href}/`)));

  const className =
    [baseClass, isActive ? activeClass : ""].filter(Boolean).join(" ") || undefined;

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      aria-current={isActive ? "page" : undefined}
      className={className}
    >
      {label}
    </Link>
  );
}

function ActiveLink({
  href,
  label,
  activeClass,
  baseClass = "",
  ariaLabel,
}: {
  href: string;
  label: string;
  activeClass: string;
  baseClass?: string;
  ariaLabel?: string;
}) {
  return (
    <Suspense
      fallback={
        <Link href={href} aria-label={ariaLabel} className={baseClass || undefined}>
          {label}
        </Link>
      }
    >
      <NavLinkInner
        href={href}
        label={label}
        activeClass={activeClass}
        baseClass={baseClass}
        ariaLabel={ariaLabel}
      />
    </Suspense>
  );
}

export default function GlobalHeader() {
  return (
    <header className="global-header" role="banner">
      <div className="header-container">
        <Link href="/" className="header-logo" aria-label="Nexus Home">
          NEXUS<span aria-hidden="true">.</span>
        </Link>

        <nav className="header-nav" aria-label="Main Navigation">
          <div className="nav-section">
            <span className="nav-label" aria-hidden="true">TOOLS</span>
            <div className="nav-links">
              <ActiveLink href="/builder" label="PC Builder" activeClass="nav-link-active" />
              <ActiveLink href="/compatibility" label="PC Checker" activeClass="nav-link-active" />
            </div>
          </div>
          <div className="nav-divider" aria-hidden="true" />
          <div className="nav-section">
            <span className="nav-label" aria-hidden="true">LIBRARY</span>
            <div className="nav-links">
              <ActiveLink href="/games" label="Benchmarks" activeClass="nav-link-active" />
              <ActiveLink href="/guides" label="Guides" activeClass="nav-link-active" />
            </div>
          </div>
          <div className="nav-divider" aria-hidden="true" />
          <div className="nav-section">
            <span className="nav-label" aria-hidden="true">SOCIAL</span>
            <div className="nav-links">
              <ActiveLink href="/community" label="Rig Gallery" activeClass="nav-link-active" />
            </div>
          </div>
        </nav>

        <ActiveLink
          href="/account"
          label="MY ACCOUNT"
          baseClass="header-account"
          activeClass="header-account-active"
          ariaLabel="My Account"
        />
      </div>
    </header>
  );
}