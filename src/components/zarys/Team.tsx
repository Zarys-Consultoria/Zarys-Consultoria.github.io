import { Reveal } from "./Reveal";

const cards = [
  {
    title: "Missão",
    desc: "Impulsionar empresas através de SaaS inovadores e consultoria estratégica, entregando soluções de alta qualidade com integridade e excelência.",
  },
  {
    title: "Visão",
    desc: "Ser referência no mercado de tecnologia e gestão, reconhecida pela solidez dos nossos produtos e pelo compromisso inabalável com a ética.",
  },
  {
    title: "Valores",
    desc: "Guiados pela ética e pela excelência, transformamos o trabalho em vocação. Atuamos com total integridade e responsabilidade para criar uma inovação humana, focada em servir e desenvolver pessoas através de tecnologia inteligente.",
  },
];

export function Team() {
  return (
    <section
      id="quem-somos"
      style={{
        background: "#F4F5F2",
        borderTop: "1px solid #E3E6E2",
        borderBottom: "1px solid #E3E6E2",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <img
        src="/assets/simbolo-ciano.svg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        style={{ position: "absolute", left: -120, bottom: -140, width: 380, height: "auto", opacity: 0.12 }}
      />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "112px 24px", position: "relative", display: "flex", flexDirection: "column", gap: 56 }}>
        <Reveal>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 460px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18 }}>
            <p style={{ margin: 0, display: "flex", alignItems: "center", gap: 12, fontSize: 13, fontWeight: 700, letterSpacing: "0.2em", color: "#007A8C" }}>
              <span aria-hidden="true" style={{ width: 28, height: 3, borderRadius: 3, background: "#05C3DE" }} />
              QUEM SOMOS
            </p>
            <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(34px, 4vw, 52px)", lineHeight: 1.08, letterSpacing: "-0.015em", color: "#023B43" }}>
              Liderança com <span style={{ color: "#007A8C" }}>track record global.</span>
            </h2>
          </div>
          <p style={{ flex: "1 1 400px", minWidth: 0, margin: 0, fontSize: 18, lineHeight: 1.65, color: "#4A5560" }}>
            Nossos profissionais acumulam experiência atendendo clientes ao redor do mundo — da Europa às Américas do Norte, Central e do Sul — e entregando soluções para grandes multinacionais em diferentes indústrias e mercados.
          </p>
        </div>
        </Reveal>
        <div className="zr-grid-stretch" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
            <div
              key={c.title}
              className="zr-card"
              style={{
                background: "#FFFFFF",
                border: "2px solid #E3E6E2",
                borderRadius: 24,
                padding: 32,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <img src="/assets/grafismo-circulos.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" style={{ width: 64, height: "auto" }} />
              <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, color: "#023B43" }}>{c.title}</h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "#4A5560" }}>{c.desc}</p>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
