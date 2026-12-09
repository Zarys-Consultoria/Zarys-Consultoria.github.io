const navegacao = [
  { href: "#solucoes", label: "O que fazemos" },
  { href: "#quem-somos", label: "Quem somos" },
  { href: "#historia", label: "Nossa história" },
  { href: "#ambicoes", label: "Ambições" },
  { href: "#produtos", label: "Produtos" },
];

export function Footer() {
  return (
    <footer style={{ background: "#10151B", color: "#A8B0BA", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 24px 32px", display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <img
              src="/assets/zarys-logo-completo.png"
              alt="Zarys — Estruturando seu crescimento"
              style={{ height: 48, width: "auto", alignSelf: "flex-start" }}
            />
            <p style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: "0.2em", color: "#FFFFFF" }}>ACOMPANHE A ZARYS</p>
            <div style={{ display: "flex", gap: 12 }}>
              <a
                href="https://www.instagram.com/zarys.consultoria/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Zarys"
                style={{ width: 44, height: 44, borderRadius: 12, border: "1px solid rgba(255,255,255,0.18)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#05C3DE" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x={3} y={3} width={18} height={18} rx={5} />
                  <circle cx={12} cy={12} r={4} />
                  <circle cx={17.5} cy={6.5} r={0.8} fill="#05C3DE" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/zarys-consultoria/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn da Zarys"
                style={{ width: 44, height: 44, borderRadius: 12, border: "1px solid rgba(255,255,255,0.18)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#05C3DE" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x={3} y={3} width={18} height={18} rx={3} />
                  <path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5a2.5 2.5 0 0 1 5 0V17" />
                </svg>
              </a>
            </div>
          </div>
          <nav aria-label="Rodapé" style={{ display: "flex", flexWrap: "wrap", gap: 64 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <p style={{ margin: "0 0 4px", fontSize: 12, fontWeight: 700, letterSpacing: "0.2em", color: "#FFFFFF" }}>NAVEGAÇÃO</p>
              {navegacao.map((l) => (
                <a key={l.href} className="zr-nav" href={l.href} style={{ color: "#A8B0BA", textDecoration: "none", fontSize: 15 }}>
                  {l.label}
                </a>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <p style={{ margin: "0 0 4px", fontSize: 12, fontWeight: 700, letterSpacing: "0.2em", color: "#FFFFFF" }}>CONTATO</p>
              <a
                className="zr-nav"
                href="https://wa.me/5585992953961"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#A8B0BA", textDecoration: "none", fontSize: 15 }}
              >
                Comercial · (85) 99295-3961
              </a>
              <a
                className="zr-nav"
                href="https://wa.me/5585987734863"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#A8B0BA", textDecoration: "none", fontSize: 15 }}
              >
                WhatsApp
              </a>
              <a
                className="zr-nav"
                href="mailto:contato@zarysconsultoria.com.br"
                style={{ color: "#A8B0BA", textDecoration: "none", fontSize: 15 }}
              >
                E-mail
              </a>
            </div>
          </nav>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16, fontSize: 13, lineHeight: 1.6 }}>
          <p style={{ margin: 0 }}>
            © {new Date().getFullYear()} Zarys Consultoria Ltda · CNPJ 64.817.120/0001-69
            <br />
            R. Pais Leme, 215, conj. 1713, Pinheiros, São Paulo/SP, CEP 05424-150
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
            <a className="zr-nav" href="/politica-de-privacidade" style={{ color: "#A8B0BA" }}>
              Política de Privacidade
            </a>
            <a className="zr-nav" href="/politica-de-cookies" style={{ color: "#A8B0BA" }}>
              Política de Cookies
            </a>
            <a className="zr-nav" href="/termos-de-uso" style={{ color: "#A8B0BA" }}>
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
