import type { ReactNode } from "react";
import { Footer } from "./Footer";

export function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header
        style={{
          background: "#023B43",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <a href="/" aria-label="Zarys — início" style={{ display: "flex", alignItems: "center" }}>
            <img
              src="/assets/zarys-logo-completo.png"
              alt="Zarys — Estruturando seu crescimento"
              style={{ height: 40, width: "auto" }}
            />
          </a>
          <a
            href="/"
            className="zr-nav"
            style={{ color: "#F4F5F2", textDecoration: "none", fontSize: 15, fontWeight: 500 }}
          >
            ← Voltar para o site
          </a>
        </div>
      </header>

      <main id="conteudo" style={{ background: "#FFFFFF", color: "#171D24" }}>
        <section>
          <div
            style={{
              maxWidth: 820,
              margin: "0 auto",
              padding: "80px 24px 64px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <p
              style={{
                margin: 0,
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: "#007A8C",
              }}
            >
              <span aria-hidden="true" style={{ width: 28, height: 3, borderRadius: 3, background: "#05C3DE" }} />
              ZARYS CONSULTORIA
            </p>
            <h1
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(32px, 4.2vw, 48px)",
                lineHeight: 1.1,
                letterSpacing: "-0.015em",
                color: "#023B43",
              }}
            >
              {title}
            </h1>
            {updated && (
              <p style={{ margin: 0, fontSize: 14, color: "#4A5560" }}>
                Última atualização: {updated}
              </p>
            )}
          </div>
        </section>

        <section>
          <div
            style={{
              maxWidth: 820,
              margin: "0 auto",
              padding: "0 24px 112px",
              fontSize: 16,
              lineHeight: 1.75,
              color: "#171D24",
            }}
            className="zr-legal"
          >
            <style>{`
              .zr-legal h2 {
                font-family: var(--font-display);
                font-weight: 800;
                font-size: 22px;
                color: #023B43;
                margin: 40px 0 12px;
                letter-spacing: -0.01em;
              }
              .zr-legal p { margin: 0 0 14px; }
              .zr-legal ul { margin: 0 0 18px; padding-left: 20px; }
              .zr-legal li { margin: 0 0 8px; }
              .zr-legal a { color: #007A8C; }
              .zr-legal a:hover { color: #023B43; }
              .zr-legal hr { border: 0; border-top: 1px solid #E3E6E2; margin: 32px 0; }
              .zr-legal .meta { font-size: 13px; color: #4A5560; }
            `}</style>
            {children}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
