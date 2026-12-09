import type { Metadata } from "next";
import { LegalLayout } from "@/components/zarys/LegalLayout";

export const metadata: Metadata = {
  title: "Termos de Uso | Zarys Consultoria",
  description: "Termos de uso do site institucional da Zarys Consultoria.",
  alternates: { canonical: "/termos-de-uso" },
};

export default function TermosUso() {
  return (
    <LegalLayout title="Termos de Uso do Site">
      <h2>1. Identificação</h2>
      <p>
        Este site é mantido por ZARYS CONSULTORIA LTDA, inscrita no CNPJ sob o nº 64.817.120/0001-69, com endereço em Rua Jaime Pinheiro, nº 21, bairro Guararapes, Fortaleza – CE, CEP 60.810-250.
      </p>
      <p>
        Contato: <a href="mailto:contato@zarysconsultoria.com.br">contato@zarysconsultoria.com.br</a> | Site:{" "}
        <a href="https://zarysconsultoria.com.br">https://zarysconsultoria.com.br</a>.
      </p>

      <h2>2. Aceitação e finalidade</h2>
      <p>
        Ao acessar ou utilizar o site, o visitante concorda com estes Termos. Caso não concorde, deverá interromper a navegação e evitar o uso dos recursos oferecidos.
      </p>
      <p>
        O site tem finalidade institucional e informativa, incluindo a apresentação da Zarys, de seus serviços e de canais de contato. O envio de uma mensagem ou formulário não constitui, por si só, contratação ou garantia de atendimento.
      </p>

      <h2>3. Informações e propostas</h2>
      <p>
        As informações do site têm caráter geral e podem ser atualizadas sem aviso prévio. Escopo, preço, prazos, níveis de serviço e demais condições de uma contratação serão definidos em proposta, pedido ou contrato específico.
      </p>
      <p>
        A Zarys buscará manter as informações corretas e atualizadas, mas não garante que todo conteúdo esteja sempre completo, livre de erros ou disponível sem interrupções.
      </p>

      <h2>4. Uso permitido</h2>
      <p>
        O visitante compromete-se a utilizar o site de forma lícita e a não: violar direitos de terceiros; tentar obter acesso não autorizado; introduzir código malicioso; interferir na segurança ou disponibilidade do site; coletar dados de outros usuários sem autorização; ou utilizar o site para fraude, spam ou atividade ilegal.
      </p>

      <h2>5. Propriedade intelectual</h2>
      <p>
        Salvo indicação em contrário, textos, marcas, logotipos, elementos visuais e demais conteúdos do site pertencem à Zarys ou são utilizados com autorização. Não é permitida sua reprodução, distribuição, modificação ou exploração comercial sem autorização prévia, ressalvadas as hipóteses permitidas por lei.
      </p>

      <h2>6. Links e serviços externos</h2>
      <p>
        O site poderá disponibilizar links para páginas, plataformas ou serviços de terceiros. Esses recursos são controlados por seus respectivos responsáveis, e a Zarys não garante seu conteúdo, disponibilidade ou práticas. O uso de serviços externos pode estar sujeito a termos e políticas próprios.
      </p>

      <h2>7. Disponibilidade e limitações</h2>
      <p>
        A Zarys poderá realizar manutenção, atualização ou alteração do site, inclusive suspendendo temporariamente funcionalidades. Na medida permitida pela legislação, a Zarys não será responsável por indisponibilidades decorrentes de terceiros, falhas de conexão, eventos fora de seu controle ou uso inadequado pelo visitante.
      </p>
      <p>Nada nestes Termos exclui responsabilidade que não possa ser excluída pela legislação aplicável.</p>

      <h2>8. Privacidade e dados pessoais</h2>
      <p>
        O tratamento de dados pessoais decorrente da navegação e dos contatos é descrito na{" "}
        <a href="/politica-de-privacidade">Política de Privacidade</a> e, quando aplicável, na{" "}
        <a href="/politica-de-cookies">Política de Cookies</a>.
      </p>
      <p>
        Quando a Zarys prestar serviços tecnológicos que envolvam dados pessoais de clientes, as responsabilidades das partes poderão ser detalhadas no contrato principal e em um Acordo de Tratamento de Dados Pessoais (DPA).
      </p>

      <h2>9. Alterações</h2>
      <p>
        Estes Termos poderão ser modificados para refletir alterações nos serviços, no site ou na legislação. A versão atualizada será disponibilizada nesta página, com indicação da data da última atualização.
      </p>

      <h2>10. Legislação e foro</h2>
      <p>
        Estes Termos são regidos pelas leis da República Federativa do Brasil. Eventuais controvérsias serão submetidas ao foro competente, observadas as regras legais aplicáveis, inclusive as normas de proteção do consumidor quando incidentes.
      </p>

      <h2>11. Contato</h2>
      <p>
        Dúvidas sobre estes Termos podem ser encaminhadas para{" "}
        <a href="mailto:contato@zarysconsultoria.com.br">contato@zarysconsultoria.com.br</a>.
      </p>
      <hr />
      <p className="meta">
        ZARYS CONSULTORIA LTDA | CNPJ 64.817.120/0001-69 | Rua Jaime Pinheiro, nº 21, bairro Guararapes, Fortaleza – CE, CEP 60.810-250
      </p>
    </LegalLayout>
  );
}
