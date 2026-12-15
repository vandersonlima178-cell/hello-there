import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Layers,
  ListChecks,
  Ruler,
  ShieldCheck,
  Triangle,
  X,
} from "lucide-react";
import {
  capa,
  ficha005,
  ficha038,
  ficha062,
  ficha071,
  demo01,
  demo02,
  demo03,
  demo04,
  demo05,
  demo06,
} from "@/assets/metalurgica-imagens";


// Defina os links reais em VITE_CHECKOUT_PACOTE100_URL e VITE_CHECKOUT_COMBO300_URL.
// Sem checkout configurado, os botões dos pacotes levam à seção de ofertas.
const CHECKOUT_PACOTE100 =
  import.meta.env["VITE_CHECKOUT_PACOTE100_URL"]?.trim() || "#oferta";
const CHECKOUT_COMBO300 =
  import.meta.env["VITE_CHECKOUT_COMBO300_URL"]?.trim() || "#oferta";

type MetaPixel = (
  acao: "track",
  evento: string,
  parametros?: Record<string, string | number>,
) => void;

function rastrearMeta(
  evento: "ViewContent" | "InitiateCheckout",
  parametros: Record<string, string | number>,
) {
  if (typeof window === "undefined") return;
  const fbq = (window as Window & { fbq?: MetaPixel }).fbq;
  if (typeof fbq === "function") fbq("track", evento, parametros);
}

function iniciarCheckoutSeReal(url: string, valor: number, nome: string) {
  if (typeof window === "undefined") return;
  // NUNCA tratar cliques em âncoras internas como início de checkout ou compra.
  try {
    const destino = new URL(url, window.location.href);
    if (
      !["https:", "http:"].includes(destino.protocol) ||
      destino.origin === window.location.origin
    )
      return;
    rastrearMeta("InitiateCheckout", {
      currency: "BRL",
      value: valor,
      content_name: nome,
      content_type: "product",
    });
  } catch {
    // URL ausente ou inválida: nenhum evento de checkout é disparado.
  }
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Metalúrgica Prática — 300 Projetos de Móveis em Metalon com Plano de Corte",
      },
      {
        name: "description",
        content:
          "300 projetos de móveis em metalon com plano de corte calculado, planta com medidas, diagonal de conferência e passo a passo. Pacote 100 por R$ 14,90 ou Combo 300 por R$ 24,90. Acesso imediato e garantia de 7 dias.",
      },
      {
        property: "og:title",
        content: "Metalúrgica Prática — 300 Projetos em Metalon",
      },
      {
        property: "og:description",
        content:
          "Corte uma vez, solde no esquadro e monte: fichas completas com plano de corte calculado para 300 projetos de móveis em metalon.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: PaginaDeVendas,
});

const NAVY = "#14213D";
const LARANJA = "#F97316";
const fonteTitulo = { fontFamily: "'Archivo', 'Inter', system-ui, sans-serif" } as const;

function BotaoCta({
  href,
  children,
  onClick,
  destaque = true,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  destaque?: boolean;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={
        "inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-bold tracking-wide text-white shadow-lg transition hover:brightness-110 sm:w-auto " +
        (destaque ? "bg-[#F97316]" : "bg-[#14213D]")
      }
    >
      {children}
      <ArrowRight className="h-5 w-5" aria-hidden />
    </a>
  );
}

function TituloSecao({
  children,
  escuro = false,
}: {
  children: React.ReactNode;
  escuro?: boolean;
}) {
  return (
    <h2
      style={fonteTitulo}
      className={
        "text-center text-2xl font-extrabold leading-tight sm:text-3xl " +
        (escuro ? "text-white" : "text-[#14213D]")
      }
    >
      {children}
    </h2>
  );
}

const dores = [
  "Cortou o metalon pela medida “de cabeça” e a peça não fechou",
  "Soldou o quadro e ele saiu fora do esquadro",
  "Comprou barra a mais (ou a menos) e travou o serviço no meio",
  "Passou mais tempo desenhando o projeto do que soldando",
  "Viu um móvel bonito na internet, mas não tinha as medidas para reproduzir",
];

const recursosFicha = [
  {
    icone: Calculator,
    titulo: "Plano de corte calculado",
    texto:
      "Peça por peça, com as travessas já descontando a espessura dos montantes — nada de cortar 35 cm e descobrir que precisava de 29.",
  },
  {
    icone: Ruler,
    titulo: "Planta com medidas",
    texto: "Vistas frontal, lateral e superior cotadas, direto na ficha.",
  },
  {
    icone: Triangle,
    titulo: "Diagonal de conferência",
    texto:
      "O número exato para conferir o esquadro antes da solda definitiva.",
  },
  {
    icone: ClipboardList,
    titulo: "Lista de materiais",
    texto:
      "Metalon total, barras de 6 m, madeira e parafusos de cada projeto.",
  },
  {
    icone: Layers,
    titulo: "Vista explodida",
    texto: "A ordem certa de montagem, sem adivinhar onde cada peça entra.",
  },
  {
    icone: ListChecks,
    titulo: "Passo a passo com checklist",
    texto: "Etapas numeradas para marcar ao concluir, na bancada.",
  },
];

const fichasGaleria = [
  { src: ficha005, legenda: "Projeto 005 — Banco Alto de Bar" },
  { src: ficha038, legenda: "Projeto 038 — Mesa de Jantar 4 Lugares" },
  { src: ficha062, legenda: "Projeto 062 — Estante 3 Prateleiras" },
  { src: ficha071, legenda: "Projeto 071 — Rack para TV" },
];

const categorias = [
  ["Bancos e Assentos", "Banco industrial, banco alto de bar, banquetas, banco com encosto"],
  ["Mesas", "Mesa de jantar, mesa de centro, mesas laterais, mesa redonda"],
  ["Estantes e Prateleiras", "Estante 3 e 5 prateleiras, rack para TV, prateleiras de parede"],
  ["Escritório e Home Office", "Escrivaninha, mesa em L, suporte para monitor"],
  ["Cozinha e Gourmet", "Bancada gourmet, suporte para micro-ondas, fruteira, churrasqueira"],
  ["Jardim e Área Externa", "Pergolado, floreiras, suporte para rede, mesa de piquenique"],
  ["Quarto e Banheiro", "Estrutura de cama, cabeceira, criado-mudo, arara de roupas"],
  ["Oficina e Garagem", "Bancada de trabalho, mesa de solda, carrinho de ferramentas"],
  ["Decoração e Utilidades", "Luminária industrial, divisória, suporte para plantas"],
  ["Organização e Apoio", "Sapateira, cabideiro, suporte para bicicletas"],
] as const;

const demonstracoes = [
  { src: demo01, legenda: "Projeto 005 — Banco Alto de Bar" },
  { src: demo02, legenda: "Projeto 038 — Mesa de Jantar 4 Lugares" },
  { src: demo03, legenda: "Projeto 062 — Estante 3 Prateleiras" },
  { src: demo04, legenda: "Projeto 071 — Rack para TV" },
  { src: demo05, legenda: "Projeto 092 — Escrivaninha Industrial" },
  { src: demo06, legenda: "Projeto 212 — Bancada de Trabalho" },
];

const perguntas = [
  [
    "Preciso saber soldar para aproveitar?",
    "Os projetos são classificados por nível (Fácil, Médio e Avançado). Começando pelos fáceis — bancos, mesas laterais, prateleiras — você executa e aprende ao mesmo tempo. É preciso ter acesso a solda e corte (ou uma serralheria parceira para os cortes).",
  ],
  [
    "Como recebo o material?",
    "Logo após a confirmação do pagamento, você recebe o acesso para baixar as fichas do seu pacote e o PDF (no Combo, também a planilha de custos). Dá para abrir no celular, no computador e imprimir.",
  ],
  [
    "Qual a diferença entre o Pacote Essencial e o Combo Completo?",
    "O Essencial traz os 100 modelos no tamanho Padrão — já cobre todas as categorias. O Combo traz os mesmos 100 modelos em 3 tamanhos (Compacto, Padrão e Amplo), totalizando 300 projetos, e ainda inclui a planilha de custos e preço de venda.",
  ],
  [
    "As medidas servem para qualquer tamanho de móvel?",
    "No Combo, cada modelo vem em 3 tamanhos com plano de corte próprio. E como a ficha mostra a lógica das medidas (inclusive o desconto das travessas), você consegue adaptar com segurança quando precisar.",
  ],
  [
    "Posso vender os móveis que eu fizer com os projetos?",
    "Pode — e deve. Os projetos foram pensados para móveis vendáveis: use o catálogo para mostrar opções ao cliente e a planilha do Combo para precificar.",
  ],
  [
    "Preciso de programa de desenho ou computador potente?",
    "Não. As fichas são imagens prontas: abriu, leu, executou. Sem CAD, sem instalação.",
  ],
  [
    "E se eu não gostar?",
    "Você tem 7 dias de garantia incondicional para pedir o reembolso total.",
  ],
] as const;

function PaginaDeVendas() {
  const [ampliada, setAmpliada] = useState<string | null>(null);
  const [demoAtual, setDemoAtual] = useState(0);
  const toqueX = useRef<number | null>(null);

  useEffect(() => {
    rastrearMeta("ViewContent", {
      currency: "BRL",
      content_name: "Metalúrgica Prática — 300 Projetos",
      content_type: "product",
    });
  }, []);

  const irDemo = (delta: number) =>
    setDemoAtual(
      (atual) => (atual + delta + demonstracoes.length) % demonstracoes.length,
    );

  return (
    <div
      className="min-h-screen bg-[#F7F8FA] text-[#1F2937]"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* HERO */}
      <header className="bg-[#14213D] px-4 pb-14 pt-10 text-white sm:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
              <BadgeCheck className="h-4 w-4" aria-hidden />
              Metalúrgica Prática
            </p>
            <h1
              style={fonteTitulo}
              className="text-3xl font-extrabold leading-tight sm:text-4xl"
            >
              300 projetos de móveis em metalon com plano de corte calculado —
              é só cortar, soldar e montar
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
              Fichas completas com medidas, lista de materiais e passo a
              passo para você parar de perder tempo (e metalon) com projeto
              torto, medida errada e retrabalho.
            </p>
            <div className="mt-7">
              <BotaoCta href="#oferta">QUERO ACESSO AGORA</BotaoCta>
            </div>
            <p className="mt-4 text-sm text-white/75">
              Comece com 100 projetos por R$ 14,90 ou leve os 300 por R$
              24,90 • Acesso imediato • Pagamento único
            </p>
          </div>
          <div className="mx-auto w-full max-w-md">
            <img
              src={capa}
              alt="Capa do Metalúrgica Prática — 300 projetos de móveis em metalon"
              className="w-full rounded-2xl shadow-2xl"
              loading="eager"
            />
          </div>
        </div>
      </header>

      {/* DORES */}
      <section className="px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <TituloSecao>Você já passou por isso?</TituloSecao>
          <ul className="mt-8 space-y-3">
            {dores.map((dor) => (
              <li
                key={dor}
                className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm"
              >
                <X className="mt-0.5 h-5 w-5 shrink-0 text-red-500" aria-hidden />
                <span>{dor}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-lg font-semibold text-[#14213D]">
            O problema não é a sua solda. É começar sem projeto.
          </p>
        </div>
      </section>

      {/* O QUE CADA FICHA TRAZ */}
      <section className="bg-white px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <TituloSecao>O que cada ficha traz</TituloSecao>
          <p className="mx-auto mt-4 max-w-2xl text-center text-[#4B5563]">
            Uma biblioteca completa de projetos simples e vendáveis em
            metalon, cada um em uma ficha visual pronta para abrir no celular
            na bancada.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recursosFicha.map(({ icone: Icone, titulo, texto }) => (
              <article
                key={titulo}
                className="rounded-2xl border border-[#E5E7EB] p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex rounded-xl bg-[#FFF1E6] p-3 text-[#F97316]">
                  <Icone className="h-6 w-6" aria-hidden />
                </div>
                <h3
                  style={fonteTitulo}
                  className="text-lg font-bold text-[#14213D]"
                >
                  {titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {texto}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VEJA POR DENTRO */}
      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <TituloSecao>Veja por dentro</TituloSecao>
          <p className="mx-auto mt-4 max-w-2xl text-center text-[#4B5563]">
            Fichas reais do produto. Toque em uma para ampliar e conferir
            cada medida, o plano de corte e o passo a passo.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {fichasGaleria.map(({ src, legenda }) => (
              <button
                key={legenda}
                type="button"
                onClick={() => setAmpliada(src)}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
              >
                <img
                  src={src}
                  alt={legenda}
                  className="aspect-[3/4] w-full object-cover object-top"
                  loading="lazy"
                />
                <span className="block px-3 py-2 text-left text-xs font-semibold text-[#14213D] sm:text-sm">
                  {legenda}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIAS */}
      <section className="bg-white px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <TituloSecao>10 categorias, 30 projetos em cada</TituloSecao>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categorias.map(([nome, exemplos], i) => (
              <article
                key={nome}
                className="rounded-2xl border border-[#E5E7EB] p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                  Categoria {String(i + 1).padStart(2, "0")}
                </p>
                <h3
                  style={fonteTitulo}
                  className="mt-1 text-base font-bold text-[#14213D]"
                >
                  {nome}
                </h3>
                <p className="mt-1 text-sm text-[#4B5563]">{exemplos} e mais</p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-[#4B5563]">
            Cada modelo vem em <strong>3 tamanhos</strong> (Compacto, Padrão e
            Amplo), todos com plano de corte próprio — você escolhe o tamanho
            que cabe no espaço e no bolso do cliente.
          </p>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <TituloSecao>Como funciona</TituloSecao>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              [
                "Escolha o projeto",
                "Navegue pelas 10 categorias e pegue a ficha do móvel que você quer fazer.",
              ],
              [
                "Corte pelo plano",
                "A ficha diz cada peça, quantidade e comprimento. Compre o material exato da lista.",
              ],
              [
                "Monte e solde",
                "Siga a vista explodida e o passo a passo, conferindo a diagonal para o quadro sair no esquadro.",
              ],
            ].map(([titulo, texto], i) => (
              <li key={titulo} className="rounded-2xl bg-white p-6 shadow-sm">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F97316] text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <h3
                  style={fonteTitulo}
                  className="mt-4 text-lg font-bold text-[#14213D]"
                >
                  {titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {texto}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PARA QUEM É */}
      <section className="bg-white px-4 py-14">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="rounded-2xl border-2 border-emerald-100 bg-emerald-50/60 p-6">
            <h3
              style={fonteTitulo}
              className="text-lg font-bold text-[#14213D]"
            >
              Para quem é
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              {[
                "Serralheiros e soldadores que querem entregar mais rápido, sem retrabalho",
                "Quem faz móveis de metalon para vender e precisa de catálogo para mostrar ao cliente",
                "Hobbistas que soldam em casa e querem projetos que fecham de primeira",
                "Quem está começando e quer aprender executando projetos reais, do simples ao avançado",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border-2 border-red-100 bg-red-50/60 p-6">
            <h3
              style={fonteTitulo}
              className="text-lg font-bold text-[#14213D]"
            >
              Para quem não é
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              {[
                "Quem procura projetos estruturais de engenharia (telhados, escadas estruturais, portões sob medida de grande porte)",
                "Quem não tem acesso a solda e corte de metalon",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-500" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROVA REAL */}
      <section className="px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <TituloSecao>Prova real, sem maquiagem</TituloSecao>
          <p className="mx-auto mt-4 max-w-2xl text-center text-[#4B5563]">
            O Metalúrgica Prática acabou de ser lançado. Por isso, esta seção
            não traz depoimento inventado: ela será preenchida com fotos e
            mensagens reais de quem montar os projetos, sempre com
            autorização de cada pessoa.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-center text-[#4B5563]">
            Enquanto isso, confira a prova que já existe: as fichas reais do
            produto e os projetos de vitrine abaixo — o material exatamente
            como você recebe, para abrir, ampliar e avaliar antes de comprar.
          </p>

          <h3
            style={fonteTitulo}
            className="mt-12 text-center text-xl font-bold text-[#14213D]"
          >
            Demonstrações dos projetos
          </h3>
          <div
            className="relative mx-auto mt-6 max-w-md"
            onTouchStart={(e) => {
              toqueX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (toqueX.current == null) return;
              const fim = e.changedTouches[0]?.clientX ?? toqueX.current;
              const delta = fim - toqueX.current;
              if (Math.abs(delta) > 40) irDemo(delta < 0 ? 1 : -1);
              toqueX.current = null;
            }}
          >
            <button
              type="button"
              onClick={() => setAmpliada(demonstracoes[demoAtual].src)}
              className="block w-full overflow-hidden rounded-2xl bg-white shadow-md"
            >
              <img
                src={demonstracoes[demoAtual].src}
                alt={demonstracoes[demoAtual].legenda}
                className="w-full"
                loading="lazy"
              />
              <span className="block px-4 py-3 text-left text-sm font-semibold text-[#14213D]">
                {demonstracoes[demoAtual].legenda} — demonstração do projeto
                (foto de vitrine do produto)
              </span>
            </button>
            <button
              type="button"
              aria-label="Demonstração anterior"
              onClick={() => irDemo(-1)}
              className="absolute left-2 top-1/3 rounded-full bg-white/90 p-2 shadow"
            >
              <ChevronLeft className="h-5 w-5 text-[#14213D]" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Próxima demonstração"
              onClick={() => irDemo(1)}
              className="absolute right-2 top-1/3 rounded-full bg-white/90 p-2 shadow"
            >
              <ChevronRight className="h-5 w-5 text-[#14213D]" aria-hidden />
            </button>
            <div className="mt-4 flex items-center justify-center gap-2">
              {demonstracoes.map((demo, i) => (
                <button
                  key={demo.legenda}
                  type="button"
                  aria-label={`Ir para a demonstração ${i + 1}`}
                  onClick={() => setDemoAtual(i)}
                  className={
                    "h-2.5 rounded-full transition-all " +
                    (i === demoAtual ? "w-7 bg-[#F97316]" : "w-2.5 bg-[#D1D5DB]")
                  }
                />
              ))}
            </div>
            <p className="mt-2 text-center text-xs text-[#6B7280]">
              {demoAtual + 1} de {demonstracoes.length} — toque na imagem
              para ampliar
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-2xl rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="font-semibold text-[#14213D]">
              Montou com as fichas?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              Envie a foto do seu projeto pronto e uma frase sobre o que a
              ficha facilitou. Com a sua autorização, seu projeto aparece aqui
              com seu primeiro nome e sua cidade.
            </p>
            <div className="mt-5">
              <BotaoCta href="#oferta" destaque={false}>
                QUERO SER UM DOS PRIMEIROS
              </BotaoCta>
            </div>
          </div>
        </div>
      </section>

      {/* OFERTA */}
      <section id="oferta" className="bg-[#14213D] px-4 py-14 text-white">
        <div className="mx-auto max-w-5xl">
          <TituloSecao escuro>Escolha seu acesso</TituloSecao>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl bg-white p-7 text-[#1F2937] shadow-xl">
              <h3 style={fonteTitulo} className="text-xl font-bold text-[#14213D]">
                Pacote Essencial — 100 projetos
              </h3>
              <p className="mt-3">
                <span className="text-4xl font-extrabold text-[#14213D]">
                  R$ 14,90
                </span>
                <span className="ml-2 text-sm text-[#6B7280]">
                  pagamento único
                </span>
              </p>
              <p className="mt-2 text-sm text-[#4B5563]">
                Para começar com o pé direito:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed">
                {[
                  "Os 100 modelos essenciais no tamanho Padrão — 10 projetos de cada categoria, todas as 10 categorias incluídas",
                  "100 fichas completas em imagem de alta qualidade (celular e impressão A4)",
                  "PDF com os 100 projetos",
                  "Catálogo dos 100 projetos",
                  "Acesso imediato e vitalício",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <BotaoCta
                  href={CHECKOUT_PACOTE100}
                  destaque={false}
                  onClick={() =>
                    iniciarCheckoutSeReal(
                      CHECKOUT_PACOTE100,
                      14.9,
                      "Pacote Essencial — 100 projetos",
                    )
                  }
                >
                  QUERO O PACOTE 100
                </BotaoCta>
              </div>
            </article>

            <article className="relative rounded-3xl bg-white p-7 text-[#1F2937] shadow-xl ring-4 ring-[#F97316]">
              <span className="absolute -top-3 left-6 rounded-full bg-[#F97316] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                Melhor custo-benefício
              </span>
              <h3 style={fonteTitulo} className="text-xl font-bold text-[#14213D]">
                Combo Completo — 300 projetos
              </h3>
              <p className="mt-3">
                <span className="text-4xl font-extrabold text-[#14213D]">
                  R$ 24,90
                </span>
                <span className="ml-2 text-sm text-[#6B7280]">
                  pagamento único
                </span>
              </p>
              <p className="mt-2 text-sm font-semibold text-[#F97316]">
                3x mais projetos por apenas R$ 10 a mais — menos de 9
                centavos por projeto
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed">
                {[
                  "Os 100 modelos nos 3 tamanhos — Compacto, Padrão e Amplo = 300 projetos completos, cada tamanho com plano de corte próprio",
                  "300 fichas em imagem de alta qualidade + PDF compilado",
                  "Planilha de custos e preço de venda — preencha os preços da sua cidade e saiba o custo de materiais e o preço sugerido de cada projeto",
                  "Catálogo completo com índice por categoria",
                  "Acesso imediato e vitalício",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <BotaoCta
                  href={CHECKOUT_COMBO300}
                  onClick={() =>
                    iniciarCheckoutSeReal(
                      CHECKOUT_COMBO300,
                      24.9,
                      "Combo Completo — 300 projetos",
                    )
                  }
                >
                  QUERO O COMBO 300
                </BotaoCta>
              </div>
            </article>
          </div>
          <p className="mt-6 text-center text-sm text-white/75">
            Pagamento único • Pix, cartão ou boleto (conforme a plataforma) •
            Acesso imediato
          </p>

          {/* COMPARATIVO */}
          <div className="mt-12 overflow-hidden rounded-3xl bg-white text-[#1F2937] shadow-xl">
            <h3
              style={fonteTitulo}
              className="bg-[#F3F4F6] px-6 py-4 text-center text-lg font-bold text-[#14213D]"
            >
              Comparando os pacotes
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] text-[#14213D]">
                    <th className="px-6 py-3 font-bold">O que vem</th>
                    <th className="px-6 py-3 font-bold">Pacote 100</th>
                    <th className="px-6 py-3 font-bold">Combo 300</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Projetos completos", "100", "300"],
                    ["Tamanhos de cada modelo", "Padrão", "Compacto, Padrão e Amplo"],
                    ["Categorias incluídas", "Todas as 10", "Todas as 10"],
                    ["Fichas em imagem + PDF", "Sim", "Sim"],
                    ["Planilha de custos e preço de venda", "—", "Sim"],
                    ["Acesso imediato e vitalício", "Sim", "Sim"],
                    ["Preço (pagamento único)", "R$ 14,90", "R$ 24,90"],
                  ].map(([rotulo, p100, c300]) => (
                    <tr key={rotulo} className="border-b border-[#F3F4F6]">
                      <td className="px-6 py-3 font-medium">{rotulo}</td>
                      <td className="px-6 py-3">{p100}</td>
                      <td className="px-6 py-3 font-semibold text-[#14213D]">
                        {c300}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* COMO VOCÊ RECEBE */}
          <div className="mt-10">
            <h3
              style={fonteTitulo}
              className="text-center text-xl font-bold"
            >
              Como você recebe
            </h3>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                [
                  "Pagamento confirmado",
                  "Você escolhe o pacote e conclui o pagamento na plataforma de checkout.",
                ],
                [
                  "Acesso imediato",
                  "Logo após a confirmação, o material é liberado para baixar — sem esperar envio.",
                ],
                [
                  "Baixe e monte",
                  "Abra as fichas no celular ou imprima, e monte o primeiro projeto seguindo o plano de corte.",
                ],
              ].map(([titulo, texto], i) => (
                <li
                  key={titulo}
                  className="rounded-2xl bg-white/10 p-5 text-center"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F97316] font-extrabold text-white">
                    {i + 1}
                  </span>
                  <p className="mt-3 font-bold">{titulo}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">
                    {texto}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* GARANTIA REFORÇADA */}
          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-4 rounded-3xl bg-white p-7 text-center text-[#1F2937] shadow-xl sm:flex-row sm:text-left">
            <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-4 border-[#F97316] text-[#14213D]">
              <ShieldCheck className="h-7 w-7 text-[#F97316]" aria-hidden />
              <span className="text-lg font-extrabold leading-none">7 dias</span>
              <span className="text-[10px] font-bold uppercase tracking-wide">
                garantia
              </span>
            </div>
            <div>
              <h3
                style={fonteTitulo}
                className="text-lg font-bold text-[#14213D]"
              >
                7 dias de garantia incondicional
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                Se você abrir o material e achar que não é para você, é só
                pedir o reembolso em até 7 dias após a compra e devolvemos
                100% do valor, sem perguntas. O risco é nosso, não seu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <TituloSecao>Perguntas frequentes</TituloSecao>
          <div className="mt-8 space-y-3">
            {perguntas.map(([pergunta, resposta]) => (
              <details
                key={pergunta}
                className="rounded-xl bg-white p-5 shadow-sm"
              >
                <summary className="cursor-pointer font-semibold text-[#14213D]">
                  {pergunta}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                  {resposta}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-[#14213D] px-4 py-14 text-white">
        <div className="mx-auto max-w-3xl text-center">
          <TituloSecao escuro>
            Pare de perder metalon com medida errada
          </TituloSecao>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/85">
            Cada corte errado custa tempo, disco, barra e paciência. Com o
            projeto certo na mão, você corta uma vez, solda no esquadro e
            entrega — para a sua casa ou para o seu cliente.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <BotaoCta
              href={CHECKOUT_PACOTE100}
              destaque={false}
              onClick={() =>
                iniciarCheckoutSeReal(
                  CHECKOUT_PACOTE100,
                  14.9,
                  "Pacote Essencial — 100 projetos",
                )
              }
            >
              QUERO O PACOTE 100 — R$ 14,90
            </BotaoCta>
            <BotaoCta
              href={CHECKOUT_COMBO300}
              onClick={() =>
                iniciarCheckoutSeReal(
                  CHECKOUT_COMBO300,
                  24.9,
                  "Combo Completo — 300 projetos",
                )
              }
            >
              QUERO O COMBO 300 — R$ 24,90
            </BotaoCta>
          </div>
          <p className="mt-5 text-sm text-white/70">
            Acesso imediato • Pagamento único • Garantia de 7 dias
          </p>
        </div>
      </section>

      <footer className="bg-[#0D1526] px-4 py-8 pb-24 text-center text-xs text-white/60 sm:pb-8">
        <p>
          Metalúrgica Prática — projetos de móveis em metalon com plano de
          corte calculado. Produto digital; o acesso é liberado após a
          confirmação do pagamento.
        </p>
        <p className="mt-2">
          Use sempre os EPIs adequados ao soldar e cortar. Projetos
          residenciais e comerciais de pequeno porte; não substitui projeto
          estrutural de engenharia.
        </p>
      </footer>

      {/* BARRA FIXA MOBILE */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E7EB] bg-white/95 p-3 backdrop-blur sm:hidden">
        <a
          href="#oferta"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 font-bold text-white shadow-lg"
        >
          QUERO ACESSO AGORA
          <ArrowRight className="h-5 w-5" aria-hidden />
        </a>
      </div>

      {/* LIGHTBOX */}
      {ampliada && (
        <button
          type="button"
          aria-label="Fechar imagem ampliada"
          onClick={() => setAmpliada(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <img
            src={ampliada}
            alt="Imagem ampliada"
            className="max-h-[92vh] w-auto rounded-lg object-contain"
          />
          <span className="absolute right-4 top-4 rounded-full bg-white/90 p-2">
            <X className="h-5 w-5 text-[#14213D]" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
