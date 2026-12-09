"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "./Reveal";

type Card = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

const estruturacao: Card[] = [
  {
    title: "Gestão",
    desc: "Ajudamos sua empresa a transformar dados em decisões com indicadores e KPIs, rotinas de gestão, dashboards e acompanhamento de resultados.",
    icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  },
  {
    title: "Processos",
    desc: "Organizamos a operação para reduzir gargalos, retrabalho e dependência de pessoas, com mapeamento, padronização e melhoria contínua dos fluxos.",
    icon: (
      <>
        <circle cx={5} cy={6} r={2} />
        <circle cx={19} cy={18} r={2} />
        <path d="M7 6h6a4 4 0 0 1 0 8h-2a4 4 0 0 0 0 8" />
      </>
    ),
  },
  {
    title: "Tecnologia",
    desc: "Utilizamos tecnologia para tornar sua operação mais integrada, inteligente e eficiente, com sistemas, integrações, automação e soluções personalizadas.",
    icon: (
      <>
        <rect x={3} y={4} width={18} height={12} rx={2} />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
  },
];

const diferenciais: Card[] = [
  {
    title: "Inteligência Artificial nativa",
    desc: "IA integrada ao núcleo do produto — não como add-on — potencializando decisões, diagnósticos e produtividade.",
    icon: (
      <>
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
        <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />
      </>
    ),
  },
  {
    title: "Usabilidade absoluta",
    desc: "Design minimalista, rápido e intuitivo. Cada interação é pensada para reduzir atrito e elevar a experiência.",
    icon: (
      <>
        <rect x={3} y={3} width={18} height={18} rx={4} />
        <path d="M8 12l3 3 5-6" />
      </>
    ),
  },
  {
    title: "Segurança rigorosa de dados",
    desc: "Conformidade com LGPD, HIPAA e os mais altos padrões legais do mercado, com criptografia ponta a ponta.",
    icon: (
      <>
        <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" />
        <rect x={9} y={11} width={6} height={5} rx={1} />
        <path d="M10 11V9.5a2 2 0 0 1 4 0V11" />
      </>
    ),
  },
];

function CardsGrid({ cards }: { cards: Card[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
      {cards.map((c) => (
        <article
          key={c.title}
          className="zr-card"
          style={{
            background: "#F4F5F2",
            border: "2px solid #F4F5F2",
            borderRadius: 24,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <span style={{ width: 52, height: 52, borderRadius: 14, background: "#023B43", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#05C3DE" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {c.icon}
            </svg>
          </span>
          <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, color: "#023B43" }}>{c.title}</h3>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "#4A5560" }}>{c.desc}</p>
        </article>
      ))}
    </div>
  );
}

export function Solutions() {
  const [tab, setTab] = useState<"estruturacao" | "diferenciais">("estruturacao");
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs = ["estruturacao", "diferenciais"] as const;

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      setTab(tabs[next]);
      tabsRef.current[next]?.focus();
    }
  };

  return (
    <section id="solucoes" style={{ background: "#FFFFFF", position: "relative", overflow: "hidden" }}>
      <img
        src="/assets/grafismo-colchete.svg"
        className="zr-deco"
        alt=""
        aria-hidden="true"
        style={{ position: "absolute", right: -140, top: 96, width: 420, height: "auto", opacity: 0.9 }}
      />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "112px 24px", position: "relative", display: "flex", flexDirection: "column", gap: 48 }}>
        <Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 760 }}>
          <p style={{ margin: 0, display: "flex", alignItems: "center", gap: 12, fontSize: 13, fontWeight: 700, letterSpacing: "0.2em", color: "#007A8C" }}>
            <span aria-hidden="true" style={{ width: 28, height: 3, borderRadius: 3, background: "#05C3DE" }} />
            O QUE FAZEMOS
          </p>
          <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(34px, 4vw, 52px)", lineHeight: 1.08, letterSpacing: "-0.015em", color: "#023B43" }}>
            Transformamos desafios empresariais em <span style={{ color: "#007A8C" }}>soluções estruturadas.</span>
          </h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.65, color: "#4A5560" }}>
            Conectamos gestão, processos e tecnologia para construir uma operação preparada para crescer.
          </p>
        </div>
        </Reveal>

        <Reveal delay={120}>
        <div role="tablist" aria-label="O que fazemos" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {tabs.map((id, i) => (
            <button
              key={id}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-controls={`painel-${id}`}
              aria-selected={tab === id}
              tabIndex={tab === id ? 0 : -1}
              onClick={() => setTab(id)}
              onKeyDown={(e) => onKey(e, i)}
              className="zr-tab"
            >
              {id === "estruturacao" ? "Estruturação" : "Diferenciais"}
            </button>
          ))}
        </div>

        <div
          key={tab}
          role="tabpanel"
          id={`painel-${tab}`}
          aria-labelledby={`tab-${tab}`}
          className="zr-tab-panel"
          style={{ marginTop: 28 }}
        >
          <CardsGrid cards={tab === "estruturacao" ? estruturacao : diferenciais} />
        </div>
        </Reveal>
      </div>
    </section>
  );
}
