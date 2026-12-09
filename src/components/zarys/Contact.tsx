"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "./Reveal";

type Errors = Partial<Record<"nome" | "telefone" | "email" | "empresa" | "assunto", string>>;

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  minHeight: 48,
  padding: "12px 14px",
  border: "1.5px solid #7A8591",
  borderRadius: 12,
  background: "#FFFFFF",
  font: "inherit",
  fontSize: 15,
  color: "#171D24",
};

const labelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 6,
  fontSize: 14,
  fontWeight: 600,
  color: "#171D24",
};

const radioStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  minHeight: 44,
  boxSizing: "border-box",
  padding: "0 16px",
  border: "1.5px solid #7A8591",
  borderRadius: 999,
  fontSize: 15,
  fontWeight: 500,
  color: "#171D24",
  cursor: "pointer",
};

const ENDPOINT = "/api/contato";

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};

    const required: Array<keyof Errors> = ["nome", "telefone", "empresa", "assunto"];
    required.forEach((name) => {
      const v = String(data.get(name) ?? "").trim();
      if (!v) next[name] = "Campo obrigatório.";
    });

    const email = String(data.get("email") ?? "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "E-mail inválido.";
    }

    const tel = String(data.get("telefone") ?? "").replace(/\D/g, "");
    if (!next.telefone && tel.length < 10) next.telefone = "Informe DDD + número.";

    setErrors(next);
    if (Object.keys(next).length) return;

    if (String(data.get("site") ?? "")) return;

    const payload = Object.fromEntries(data.entries());
    delete (payload as Record<string, unknown>).site;
    (payload as Record<string, string>).origem = "zarysconsultoria.com.br";

    setStatus("loading");
    try {
      const r = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contato" style={{ background: "#F4F5F2", borderTop: "1px solid #E3E6E2" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "112px 24px", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 56 }}>
        <Reveal className="contents">
        <div style={{ flex: "1 1 380px", minWidth: 0, display: "flex", flexDirection: "column", gap: 22 }}>
          <p style={{ margin: 0, display: "flex", alignItems: "center", gap: 12, fontSize: 13, fontWeight: 700, letterSpacing: "0.2em", color: "#007A8C" }}>
            <span aria-hidden="true" style={{ width: 28, height: 3, borderRadius: 3, background: "#05C3DE" }} />
            CONTATO
          </p>
          <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(36px, 4.2vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.015em", color: "#023B43" }}>
            Vamos <span style={{ color: "#007A8C" }}>conversar</span>
          </h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.65, color: "#4A5560" }}>
            Estamos prontos para construir o futuro com você. Deixe seus dados e nossa equipe entra em contato para entender o seu momento.
          </p>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 14, fontSize: 16, lineHeight: 1.5, color: "#171D24" }}>
            {[
              "Entenda por onde começar a estruturar sua operação",
              "Veja como conectar gestão, processos e tecnologia",
              "Conheça nossos produtos: Dockter, GitCar e Climhub",
              "Fale direto com a nossa equipe",
            ].map((t) => (
              <li key={t} style={{ display: "flex", gap: 12 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#007A8C" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: 2 }}>
                  <path d="M5 12l5 5L20 7" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 18, borderTop: "1px solid #E3E6E2" }}>
            <p style={{ margin: 0, fontSize: 14, color: "#4A5560" }}>Prefere falar agora?</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <a className="zr-btn" href="https://wa.me/5585992953961" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (85) 99295-3961" style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "2px solid #023B43", color: "#023B43", textDecoration: "none", fontWeight: 700, fontSize: 15, padding: "10px 18px", borderRadius: 999 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#023B43" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z" />
                </svg>
                WhatsApp
              </a>
              <a className="zr-btn" href="mailto:contato@zarysconsultoria.com.br" style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "2px solid #023B43", color: "#023B43", textDecoration: "none", fontWeight: 700, fontSize: 15, padding: "10px 18px", borderRadius: 999 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#023B43" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x={3} y={5} width={18} height={14} rx={2} />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                contato@zarysconsultoria.com.br
              </a>
            </div>
          </div>
        </div>

        </Reveal>
        <Reveal delay={200}>
        <div style={{ flex: "1 1 520px", minWidth: 0, background: "#FFFFFF", border: "1px solid #E3E6E2", borderRadius: 28, boxShadow: "0 24px 60px rgba(2,59,67,0.10)", padding: 40, boxSizing: "border-box", position: "relative", overflow: "hidden" }}>
          <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: 6, background: "#05C3DE" }} />

          {status === "success" ? (
            <div role="status" style={{ minHeight: 420, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 18 }}>
              <img src="/assets/grafismo-circulos.svg" alt="" aria-hidden="true" style={{ width: 96, height: "auto" }} />
              <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, color: "#023B43" }}>Recebemos o seu contato!</h3>
              <p style={{ margin: 0, maxWidth: 360, fontSize: 16, lineHeight: 1.6, color: "#4A5560" }}>
                Nossa equipe vai falar com você pelo canal que escolheu. Obrigado pela confiança.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="zr-btn"
                style={{ minHeight: 44, background: "#FFFFFF", color: "#023B43", border: "2px solid #023B43", borderRadius: 999, font: "inherit", fontWeight: 700, fontSize: 15, padding: "10px 22px", cursor: "pointer" }}
              >
                Enviar outro contato
              </button>
            </div>
          ) : (
            <form id="form-contato" onSubmit={onSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, color: "#023B43" }}>Peça um contato</h3>
                <p style={{ margin: 0, fontSize: 14, color: "#4A5560" }}>Leva menos de um minuto. Campos com * são obrigatórios.</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
                <label style={labelStyle}>
                  Seu nome *
                  <input type="text" name="nome" required autoComplete="name" aria-invalid={!!errors.nome} style={inputStyle} />
                  {errors.nome && <span className="erro-campo">{errors.nome}</span>}
                </label>
                <label style={labelStyle}>
                  WhatsApp / telefone *
                  <input type="tel" name="telefone" required autoComplete="tel" placeholder="(00) 00000-0000" aria-invalid={!!errors.telefone} style={inputStyle} />
                  {errors.telefone && <span className="erro-campo">{errors.telefone}</span>}
                </label>
                <label style={labelStyle}>
                  E-mail (opcional)
                  <input type="email" name="email" autoComplete="email" aria-invalid={!!errors.email} style={inputStyle} />
                  {errors.email && <span className="erro-campo">{errors.email}</span>}
                </label>
                <label style={labelStyle}>
                  Empresa *
                  <input type="text" name="empresa" required autoComplete="organization" aria-invalid={!!errors.empresa} style={inputStyle} />
                  {errors.empresa && <span className="erro-campo">{errors.empresa}</span>}
                </label>
                <label style={labelStyle}>
                  Cidade / UF (opcional)
                  <input type="text" name="cidade" style={inputStyle} />
                </label>
                <label style={labelStyle}>
                  Como podemos ajudar? *
                  <select name="assunto" required defaultValue="" aria-invalid={!!errors.assunto} style={inputStyle}>
                    <option value="">Selecione</option>
                    <option value="gestao">Gestão</option>
                    <option value="processos">Processos</option>
                    <option value="tecnologia">Tecnologia</option>
                    <option value="dockter">Dockter</option>
                    <option value="gitcar">GitCar</option>
                    <option value="climhub">Climhub</option>
                    <option value="outro">Outro assunto</option>
                  </select>
                  {errors.assunto && <span className="erro-campo">{errors.assunto}</span>}
                </label>
              </div>
              <fieldset style={{ margin: 0, padding: 0, border: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                <legend style={{ padding: 0, marginBottom: 10, fontSize: 14, fontWeight: 600, color: "#171D24" }}>Como prefere ser contatado?</legend>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  <label style={radioStyle}>
                    <input type="radio" name="canal" value="whatsapp" style={{ accentColor: "#007A8C", width: 18, height: 18, margin: 0 }} />
                    WhatsApp
                  </label>
                  <label style={radioStyle}>
                    <input type="radio" name="canal" value="ligacao" style={{ accentColor: "#007A8C", width: 18, height: 18, margin: 0 }} />
                    Ligação
                  </label>
                  <label style={radioStyle}>
                    <input type="radio" name="canal" value="email" style={{ accentColor: "#007A8C", width: 18, height: 18, margin: 0 }} />
                    E-mail
                  </label>
                </div>
              </fieldset>
              <label style={labelStyle}>
                Quer adiantar algo? (opcional)
                <textarea name="mensagem" rows={4} style={{ ...inputStyle, resize: "vertical", minHeight: 110 }} />
              </label>
              <div aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, overflow: "hidden" }}>
                <label>
                  Não preencha
                  <input type="text" name="site" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <button
                className="zr-btn"
                type="submit"
                disabled={status === "loading"}
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, minHeight: 52, background: "#05C3DE", color: "#171D24", border: 0, borderRadius: 999, font: "inherit", fontWeight: 700, fontSize: 17, padding: "14px 28px", cursor: "pointer", opacity: status === "loading" ? 0.7 : 1 }}
              >
                {status === "loading" ? "Enviando…" : "Quero que entrem em contato"}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#171D24" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
              {status === "error" && (
                <p role="alert" className="erro-campo">
                  Não foi possível enviar agora. Fale com a gente pelo{" "}
                  <a href="https://wa.me/5585992953961" target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>{" "}
                  ou por <a href="mailto:contato@zarysconsultoria.com.br">e-mail</a>.
                </p>
              )}
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: "#4A5560" }}>
                Usamos seus dados apenas para entrar em contato sobre a Zarys. Veja a nossa{" "}
                <a href="/politica-de-privacidade">Política de Privacidade</a>.
              </p>
            </form>
          )}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
