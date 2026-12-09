export function Hero() {
  return (
    <section
      id="topo"
      className="zr-pattern"
      style={{
        backgroundColor: "#023B43",
        color: "#F4F5F2",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "96px 24px 112px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 56,
        }}
      >
        <div className="reveal" style={{ flex: "999 1 480px", minWidth: 0, display: "flex", flexDirection: "column", gap: 28 }}>
          <span aria-hidden="true" style={{ width: 48, height: 4, borderRadius: 4, background: "#05C3DE" }} />
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(44px, 5.6vw, 76px)",
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            Estruturando seu <span style={{ color: "#05C3DE" }}>crescimento</span>
          </h1>
          <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, fontWeight: 300, color: "#DCE3E6", maxWidth: 520 }}>
            Vamos impulsionar o seu crescimento. Prepare-se para algo novo.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <a
              className="zr-btn"
              href="#contato"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "#05C3DE",
                color: "#171D24",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: 17,
                padding: "16px 28px",
                borderRadius: 999,
              }}
            >
              Fale conosco
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#171D24" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              className="zr-btn"
              href="#solucoes"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                border: "2px solid rgba(255,255,255,0.35)",
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 17,
                padding: "14px 26px",
                borderRadius: 999,
              }}
            >
              O que fazemos
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </a>
          </div>
          <ul style={{ margin: "8px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10, fontSize: 15, color: "#C9D3D6" }}>
            {[
              "Gestão, processos e tecnologia conectados",
              "Liderança com track record global",
            ].map((t) => (
              <li key={t} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#05C3DE" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12l5 5L20 7" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ flex: "1 1 420px", minWidth: 0, position: "relative", height: 460 }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 32, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(5,195,222,0.25)" }} />
          <img src="/assets/simbolo-contorno.svg" alt="" aria-hidden="true" decoding="async" style={{ position: "absolute", left: "50%", top: "50%", width: "76%", maxWidth: 380, height: "auto", transform: "translate(-50%, -54%)" }} />
          <img src="/assets/grafismo-circulos.svg" alt="" aria-hidden="true" decoding="async" style={{ position: "absolute", left: 32, top: 28, width: 96, height: "auto" }} />
          <img src="/assets/grafismo-progresso.svg" alt="" aria-hidden="true" decoding="async" style={{ position: "absolute", left: 32, right: 32, bottom: 26, width: "calc(100% - 64px)", height: "auto" }} />

          {[
            { right: -12, left: undefined, top: 64, label: "Gestão", desc: "Indicadores, KPIs e dashboards", float: "zr-float-a", icon: (
              <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
            ) },
            { right: undefined, left: -16, top: 210, label: "Processos", desc: "Mapeamento e padronização", float: "zr-float-b", icon: (
              <><circle cx={5} cy={6} r={2} /><circle cx={19} cy={18} r={2} /><path d="M7 6h6a4 4 0 0 1 0 8h-2a4 4 0 0 0 0 8" /></>
            ) },
            { right: 20, left: undefined, top: 320, label: "Tecnologia", desc: "Integrações e automação", float: "zr-float-c", icon: (
              <><rect x={3} y={4} width={18} height={12} rx={2} /><path d="M8 20h8M12 16v4" /></>
            ) },
          ].map((c) => (
            <div
              key={c.label}
              className={c.float}
              style={{
                position: "absolute",
                right: c.right,
                left: c.left,
                top: c.top,
                background: "#FFFFFF",
                color: "#171D24",
                borderRadius: 16,
                padding: "14px 18px",
                boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
                display: "flex",
                gap: 12,
                alignItems: "center",
                maxWidth: 250,
              }}
            >
              <span style={{ flex: "none", width: 36, height: 36, borderRadius: 10, background: "#E6F8FB", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#007A8C" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {c.icon}
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column" }}>
                <strong style={{ fontSize: 14 }}>{c.label}</strong>
                <span style={{ fontSize: 12, color: "#4A5560" }}>{c.desc}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
