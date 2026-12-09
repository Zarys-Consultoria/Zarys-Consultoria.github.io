import { Reveal } from "./Reveal";

const items = [
  {
    year: "2026",
    title: "A origem",
    desc: "A Zarys nasce de dois amigos, irmãos em Cristo, com um sonho gigante: glorificar a Deus com um trabalho que transmita excelência, ética e seriedade.",
  },
  {
    year: "Hoje",
    title: "O desafio",
    desc: "Transformar a complexidade da tecnologia e da gestão em soluções simples e eficientes para o mercado, provando que o sucesso empresarial caminha lado a lado com a integridade inegociável.",
  },
  {
    year: "Adiante",
    title: "O sonho",
    desc: "Ser uma consultoria referência na criação de soluções que não apenas geram resultados, mas que servem às pessoas e deixam um legado de valor para a criação e para os negócios.",
  },
];

export function Story() {
  return (
    <section id="historia" style={{ background: "#171D24", color: "#FFFFFF", position: "relative", overflow: "hidden" }}>
      <img
        src="/assets/simbolo-contorno.svg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        style={{ position: "absolute", right: -160, top: -80, width: 560, height: "auto", opacity: 0.35 }}
      />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "112px 24px", position: "relative", display: "flex", flexDirection: "column", gap: 56 }}>
        <Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 720 }}>
          <p style={{ margin: 0, display: "flex", alignItems: "center", gap: 12, fontSize: 13, fontWeight: 700, letterSpacing: "0.2em", color: "#05C3DE" }}>
            <span aria-hidden="true" style={{ width: 28, height: 3, borderRadius: 3, background: "#05C3DE" }} />
            NOSSA HISTÓRIA
          </p>
          <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(34px, 4vw, 52px)", lineHeight: 1.08, letterSpacing: "-0.015em", color: "#FFFFFF" }}>
            Nossa história são <span style={{ color: "#05C3DE" }}>pessoas.</span>
          </h2>
        </div>
        </Reveal>
        <ol className="zr-grid-stretch" style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {items.map((it, i) => (
            <Reveal key={it.year} delay={i * 120}>
            <li key={it.year} className="zr-card" style={{ border: "1px solid rgba(255,255,255,0.14)", borderRadius: 24, padding: 32, display: "flex", flexDirection: "column", gap: 14 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 48, lineHeight: 1, color: "#05C3DE" }}>{it.year}</span>
              <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, color: "#FFFFFF" }}>{it.title}</h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "#C3CAD2" }}>{it.desc}</p>
            </li>
            </Reveal>
          ))}
        </ol>
        <img src="/assets/grafismo-progresso.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" style={{ width: "100%", maxWidth: 720, height: "auto" }} />
      </div>
    </section>
  );
}
