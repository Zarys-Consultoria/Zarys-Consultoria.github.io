import type { Metadata } from "next";
import { LegalLayout } from "@/components/zarys/LegalLayout";

export const metadata: Metadata = {
  title: "Política de Cookies | Zarys Consultoria",
  description:
    "Como a Zarys Consultoria utiliza cookies e tecnologias semelhantes no site.",
  alternates: { canonical: "/politica-de-cookies" },
};

export default function PoliticaCookies() {
  return (
    <LegalLayout title="Política de Cookies" updated="09/10/2026">
      <h2>1. O que são cookies</h2>
      <p>
        Cookies são pequenos arquivos ou identificadores armazenados no dispositivo do visitante. Tecnologias semelhantes, como pixels, armazenamento local e identificadores de navegador, também podem ser utilizadas para funções técnicas, estatísticas ou de publicidade.
      </p>

      <h2>2. Por que utilizamos cookies</h2>
      <p>
        Cookies e tecnologias semelhantes podem ser utilizados para permitir o funcionamento do site, preservar preferências, proteger os serviços, medir audiência e compreender como os visitantes navegam.
      </p>
      <p>
        A Zarys confirmou o uso de Google Analytics e Google Tag Manager. O Google Tag Manager administra tags, mas as ferramentas que ele carrega dependem da configuração publicada. Não afirmamos nesta Política que Meta Pixel ou outras ferramentas publicitárias estejam ativadas; isso deve ser verificado tecnicamente.
      </p>

      <h2>3. Categorias de cookies</h2>
      <ul>
        <li>
          <strong>Estritamente necessários:</strong> essenciais para funcionamento, segurança ou recursos solicitados pelo visitante.
        </li>
        <li>
          <strong>Funcionalidade:</strong> permitem lembrar escolhas e preferências, quando disponíveis.
        </li>
        <li>
          <strong>Estatística ou desempenho:</strong> ajudam a entender o uso do site, por exemplo por meio do Google Analytics, conforme sua configuração.
        </li>
        <li>
          <strong>Publicidade ou mensuração publicitária:</strong> podem medir campanhas ou personalizar anúncios caso ferramentas desse tipo estejam efetivamente instaladas. A presença dessa categoria deverá ser confirmada na configuração real do site.
        </li>
      </ul>

      <h2>4. Cookies e ferramentas de terceiros</h2>
      <p>
        Serviços de terceiros podem definir seus próprios cookies ou identificadores. O nome, o fornecedor, a finalidade e a duração dependem das ferramentas efetivamente ativadas e das configurações adotadas.
      </p>
      <p>
        Antes da publicação final, a Zarys deverá realizar uma verificação técnica do site, incluindo as tags publicadas no Google Tag Manager, e completar o inventário de cookies com os nomes, fornecedores, finalidades, duração e categoria de cada item.
      </p>

      <h2>5. Consentimento e gerenciamento</h2>
      <p>
        Quando exigido pela legislação aplicável, cookies não essenciais somente deverão ser ativados após escolha válida do visitante. O site deverá disponibilizar mecanismo de preferências claro, que permita aceitar, rejeitar ou configurar categorias não essenciais e alterar a escolha posteriormente.
      </p>
      <p>
        Os cookies estritamente necessários podem ser utilizados quando forem efetivamente indispensáveis ao funcionamento solicitado. A classificação de cada cookie deverá refletir sua finalidade real, não apenas o fornecedor.
      </p>

      <h2>6. Como controlar cookies pelo navegador</h2>
      <p>
        O visitante também pode consultar as configurações do navegador para bloquear ou remover cookies. O bloqueio de determinados cookies pode afetar funcionalidades do site. A exclusão pelo navegador não substitui necessariamente o mecanismo de preferências oferecido pelo site.
      </p>

      <h2>7. Atualizações e contato</h2>
      <p>
        Esta Política poderá ser atualizada quando houver alterações nas ferramentas, cookies ou exigências legais.
      </p>
      <p>
        Contato: <a href="mailto:contato@zarysconsultoria.com.br">contato@zarysconsultoria.com.br</a>
      </p>
      <hr />
      <p className="meta">
        ZARYS CONSULTORIA LTDA | CNPJ 64.817.120/0001-69 | Rua Jaime Pinheiro, nº 21, bairro Guararapes, Fortaleza – CE, CEP 60.810-250
      </p>
    </LegalLayout>
  );
}
