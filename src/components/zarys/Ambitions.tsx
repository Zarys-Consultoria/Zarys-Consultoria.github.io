import { Reveal } from "./Reveal";

export function Ambitions() {
  return (
    <section id="ambicoes" style={{ background: "#FFFFFF", position: "relative", overflow: "hidden" }}>
      <Reveal>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "112px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 56 }}>
        <div style={{ flex: "1 1 280px", minWidth: 0, display: "flex", justifyContent: "center" }}>
          <img src="/assets/simbolo-ciano.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" style={{ width: "100%", maxWidth: 340, height: "auto" }} />
        </div>
        <div style={{ flex: "999 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <p style={{ margin: 0, display: "flex", alignItems: "center", gap: 12, fontSize: 13, fontWeight: 700, letterSpacing: "0.2em", color: "#007A8C" }}>
            <span aria-hidden="true" style={{ width: 28, height: 3, borderRadius: 3, background: "#05C3DE" }} />
            NOSSAS AMBIÇÕES
          </p>
          <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(34px, 4vw, 52px)", lineHeight: 1.08, letterSpacing: "-0.015em", color: "#023B43" }}>
            Ditar o novo padrão de <span style={{ color: "#007A8C" }}>excelência em tecnologia.</span>
          </h2>
          <p style={{ margin: 0, fontSize: 19, lineHeight: 1.65, color: "#4A5560" }}>
            A Zarys não é um projeto. Não é um software único. É uma holding e um ecossistema construído para redefinir o que o mercado entende por usabilidade, segurança e inteligência aplicada.
          </p>
        </div>
      </div>
      </Reveal>
    </section>
  );
}
