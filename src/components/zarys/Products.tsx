import { Reveal } from "./Reveal";

const products = [
  {
    inicial: "D",
    segmento: "SAÚDE",
    nome: "Dockter",
    url: "https://dockter.com.br",
    dominio: "dockter.com.br",
    chamada: "A gestão da vida profissional do médico em um só lugar.",
    descricao:
      "Agenda, plantões, prontuário e receituário com assinatura digital, conectados para você acompanhar a sua prática médica com clareza.",
  },
  {
    inicial: "G",
    segmento: "REVENDAS DE VEÍCULOS",
    nome: "GitCar",
    url: "https://gitcar.com.br",
    dominio: "gitcar.com.br",
    chamada: "A tecnologia por trás da sua revenda.",
    descricao:
      "Sistema de gestão e anúncios para revendas de veículos: da avaliação à venda, no computador e no celular.",
  },
  {
    inicial: "C",
    segmento: "CLIMATIZAÇÃO",
    nome: "Climhub",
    url: "https://climhub.com.br",
    dominio: "climhub.com.br",
    chamada: "Sua operação de climatização, mais simples.",
    descricao:
      "Gerencie clientes, contratos, equipamentos, PMOCs e manutenções em uma única plataforma, do escritório à equipe em campo.",
  },
];

export function Products() {
  return (
    <section
      id="produtos"
      className="zr-pattern"
      style={{ backgroundColor: "#023B43", color: "#FFFFFF", position: "relative", overflow: "hidden" }}
    >
      <img
        className="zr-deco"
        src="/assets/grafismo-colchete.svg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        style={{ position: "absolute", right: -220, top: 48, width: 420, height: "auto" }}
      />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "112px 24px", position: "relative", display: "flex", flexDirection: "column", gap: 48 }}>
        <Reveal>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 64px", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 460px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18 }}>
            <p style={{ margin: 0, display: "flex", alignItems: "center", gap: 12, fontSize: 13, fontWeight: 700, letterSpacing: "0.2em", color: "#05C3DE" }}>
              <span aria-hidden="true" style={{ width: 28, height: 3, borderRadius: 3, background: "#05C3DE" }} />
              NOSSOS PRODUTOS
            </p>
            <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(34px, 4vw, 52px)", lineHeight: 1.08, letterSpacing: "-0.015em", color: "#FFFFFF" }}>
              O ecossistema Zarys <span style={{ color: "#05C3DE" }}>em produtos.</span>
            </h2>
          </div>
          <p style={{ flex: "1 1 380px", minWidth: 0, margin: 0, fontSize: 18, lineHeight: 1.65, color: "#DCE3E6" }}>
            Cada produto leva a mesma usabilidade, segurança e inteligência aplicada a um mercado específico.
          </p>
        </div>
        </Reveal>
        <div className="zr-grid-stretch" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {products.map((p, i) => (
            <Reveal key={p.nome} delay={i * 120}>
            <article
              key={p.nome}
              className="zr-card"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1.5px solid rgba(5,195,222,0.3)",
                borderRadius: 28,
                padding: 36,
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span aria-hidden="true" style={{ flex: "none", width: 56, height: 56, borderRadius: 16, background: "#05C3DE", color: "#023B43", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28 }}>
                  {p.inicial}
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: "0.2em", color: "#05C3DE" }}>{p.segmento}</p>
                  <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 30, color: "#FFFFFF" }}>{p.nome}</h3>
                </div>
              </div>
              <p style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, lineHeight: 1.35, color: "#FFFFFF" }}>{p.chamada}</p>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "#C9D3D6" }}>{p.descricao}</p>
              <a
                className="zr-btn"
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  alignSelf: "flex-start",
                  marginTop: "auto",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  border: "2px solid #05C3DE",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: 16,
                  padding: "12px 22px",
                  borderRadius: 999,
                }}
              >
                {p.dominio}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#05C3DE" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
