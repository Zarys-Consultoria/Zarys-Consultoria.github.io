"use client";

import { useState } from "react";

const links = [
  { href: "#solucoes", label: "O que fazemos" },
  { href: "#quem-somos", label: "Quem somos" },
  { href: "#historia", label: "Nossa história" },
  { href: "#ambicoes", label: "Ambições" },
  { href: "#produtos", label: "Produtos" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={open ? "menu-aberto" : ""}
      style={{
        background: "#023B43",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        position: "relative",
        zIndex: 5,
      }}
    >
      <style>{`
        @media (max-width: 760px) {
          .zr-header-menu-btn { display: inline-flex !important; order: 2; }
          .zr-header-cta { display: none !important; }
          .zr-header-menu { display: none !important; order: 4; width: 100%; flex-direction: column; align-items: flex-start !important; gap: 4px !important; padding: 8px 0 4px; }
          .zr-header-menu a { padding: 10px 0; font-size: 17px !important; }
          header.menu-aberto .zr-header-menu { display: flex !important; }
          header.menu-aberto .zr-header-cta { display: inline-flex !important; order: 5; width: 100%; justify-content: center; margin-top: 8px; }
        }
      `}</style>
      <div
        className="zr-header-inner"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px 32px",
        }}
      >
        <a
          href="#topo"
          aria-label="Zarys — início"
          style={{ display: "flex", alignItems: "center" }}
        >
          <img
            src="/assets/zarys-logo-completo.png"
            alt="Zarys — Estruturando seu crescimento"
            style={{ height: 40, width: "auto" }}
          />
        </a>

        <button
          type="button"
          className="zr-header-menu-btn"
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
          style={{
            display: "none",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.3)",
            borderRadius: 12,
            width: 44,
            height: 44,
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            order: 2,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        <nav
          id="menu-principal"
          className="zr-header-menu"
          aria-label="Principal"
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 32px" }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              className="zr-nav"
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ color: "#F4F5F2", textDecoration: "none", fontSize: 15, fontWeight: 500 }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          className="zr-btn zr-header-cta"
          href="#contato"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#05C3DE",
            color: "#171D24",
            textDecoration: "none",
            fontSize: 15,
            fontWeight: 700,
            padding: "12px 22px",
            borderRadius: 999,
          }}
        >
          Fale conosco
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#171D24" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </header>
  );
}
