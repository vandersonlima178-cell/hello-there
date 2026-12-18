import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  capaVolume1,
  capaVolume2,
  fichaBordaInfinita,
  fichaEscada,
  fichaGazebo,
  fichaPiscina,
} from "../assets/atlas-images";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Check,
  ClipboardList,
  Layers,
  ListChecks,
  Ruler,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

// ============================================================
// LINKS DE CHECKOUT — cole aqui os links da Hotmart/Kiwify.
// Básico  = Volume 1 (200 fichas) — R$ 19,99
// Premium = Volume 2 (400 fichas) — R$ 39,99
// Enquanto estiver "#", os botões levam à seção de planos.
// ============================================================
const CHECKOUT_BASICO =
  "https://seguroamplopay.com/checkout/cmxpb6yyd0fn001okeg57sp9l?offer=8IUPNB1";
const CHECKOUT_PREMIUM = "https://pay.cakto.com.br/3emtsih_1497620";

type MetaPixel = (
  acao: "track",
  evento: string,
  parametros?: Record<string, string | number>,
) => void;

function rastrearCheckout(url: string, valor: number, nome: string) {
  if (typeof window === "undefined") return;
  try {
    const destino = new URL(url, window.location.href);
    if (
      !["https:", "http:"].includes(destino.protocol) ||
      destino.origin === window.location.origin
    )
      return;
    const fbq = (window as Window & { fbq?: MetaPixel }).fbq;
    if (typeof fbq === "function")
      fbq("track", "InitiateCheckout", {
        currency: "BRL",
        value: valor,
        content_name: nome,
        content_type: "product",
      });
  } catch {
    // Link ainda não configurado: nenhum evento é disparado.
  }
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Atlas Visual da Construção Civil — Fichas Ilustradas Passo a Passo",
      },
      {
        name: "description",
        content:
          "Fichas ilustradas de construção civil com foto, corte esquemático cotado e passo a passo. Básico: Volume 1 com 200 fichas por R$ 19,99. Premium: Volume 2 com 400 fichas por R$ 39,99. PDF com acesso imediato no celular.",
      },
      { property: "og:title", content: "Atlas Visual da Construção Civil" },
      {
        property: "og:description",
        content:
          "200 ou 400 fichas ilustradas passo a passo: fundações, estruturas, telhados, hidráulica, elétrica, revestimentos e áreas externas. Acesso imediato em PDF.",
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

const fonteTitulo = {
  fontFamily: "'Archivo', 'Inter', system-ui, sans-serif",
} as const;

function BotaoCta({
  href,
  valor,
  nome,
  children,
  escuro = false,
}: {
  href: string;
  valor: number;
  nome: string;
  children: React.ReactNode;
  escuro?: boolean;
}) {
  const destino = href === "#" ? "#planos" : href;
  return (
    <a
      href={destino}
      onClick={() => rastrearCheckout(href, valor, nome)}
      className={
        "inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-bold tracking-wide shadow-lg transition hover:brightness-110 sm:w-auto " +
        (escuro ? "bg-white text-black" : "bg-[#FFC107] text-black shadow-[0_14px_36px_rgba(255,193,7,0.22)]")
      }
    >
      {children}
      <ArrowRight className="h-5 w-5" aria-hidden />
    </a>
  );
}

function Titulo({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={fonteTitulo}
      className="text-center text-2xl font-extrabold leading-tight text-white sm:text-3xl"
    >
      {children}
    </h2>
  );
}

const itensFicha = [
  {
    icone: BookOpen,
    titulo: "Foto do serviço",
    texto: "Imagem realista do tema, para reconhecer na hora o que vai executar.",
  },
  {
    icone: ClipboardList,
    titulo: "Função e aplicações",
    texto: "Para que serve, onde se aplica e quais são as partes principais.",
  },
  {
    icone: ListChecks,
    titulo: "Etapas básicas",
    texto: "A ordem de execução resumida, sem rodeio.",
  },
  {
    icone: Ruler,
    titulo: "Corte esquemático cotado",
    texto: "Desenho com medidas de referência para consultar na obra.",
  },
  {
    icone: Layers,
    titulo: "Passo a passo ilustrado",
    texto: "Quatro imagens mostrando a execução, etapa por etapa.",
  },
  {
    icone: BadgeCheck,
    titulo: "Dica prática e atenção",
    texto: "O cuidado que evita retrabalho, destacado em cada ficha.",
  },
];

const capitulosBasico = [
  "Fundações e contenções",
  "Estrutura de concreto, aço e madeira",
  "Alvenaria e vedações",
  "Coberturas e impermeabilização",
  "Hidráulica e sanitária",
  "Drenagem pluvial",
  "Elétrica e SPDA",
  "Revestimentos, pisos e pintura",
  "Esquadrias e vidros",
  "Áreas externas e paisagismo",
];

const capitulosPremium = [
  "Fundações profundas e geotecnia",
  "Estruturas especiais e pré-moldados",
  "Steel frame, drywall e fachadas",
  "Coberturas por material e calhas",
  "Hidráulica detalhada, gás e incêndio",
  "Drenagem urbana e tratamento",
  "Elétrica detalhada, solar e automação",
  "Revestimentos por material e forros",
  "Esquadrias, vidros e acessibilidade",
  "Piscinas, muros e paisagismo",
];

const amostra = [
  { src: fichaEscada, legenda: "Ficha 026 — Escada reta (Volume 1)" },
  { src: fichaPiscina, legenda: "Ficha 200 — Piscina de concreto (Volume 1)" },
  { src: fichaBordaInfinita, legenda: "Ficha 382 — Piscina de borda infinita (Volume 2)" },
  { src: fichaGazebo, legenda: "Ficha 400 — Gazebo de madeira (Volume 2)" },
];

const perguntas = [
  {
    p: "Como recebo o material?",
    r: "É um material digital em PDF. Depois da compra, o acesso é imediato e você consulta pelo celular, tablet ou computador, na obra ou em casa.",
  },
  {
    p: "Qual a diferença entre o Básico e o Premium?",
    r: "O Básico é o Volume 1, com 200 fichas dos temas fundamentais da obra, por R$ 19,99. O Premium é o Volume 2, com 400 fichas de temas diferentes e mais detalhados, por R$ 39,99. São volumes distintos: escolha o que combina com o seu momento.",
  },
  {
    p: "Serve para quem está começando?",
    r: "Sim. As fichas são visuais e diretas, pensadas para pedreiros, mestres de obra, estudantes e quem está construindo ou reformando e quer entender cada processo.",
  },
  {
    p: "Posso imprimir as fichas?",
    r: "Pode. O PDF é em formato A4, uma ficha por página, pronto para imprimir e levar para o canteiro.",
  },
  {
    p: "E se eu não gostar?",
    r: "Você tem 7 dias de garantia pela plataforma de pagamento. Se não for para você, é só pedir o reembolso dentro do prazo.",
  },
];

function PaginaDeVendas() {
  useEffect(() => {
    const fbq = (window as Window & { fbq?: MetaPixel }).fbq;
    if (typeof fbq === "function")
      fbq("track", "ViewContent", {
        content_name: "Atlas Visual da Construção Civil",
        content_type: "product",
        currency: "BRL",
      });
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] font-sans text-[#F5F5F5]">
      <div className="border-b border-white/10 bg-black px-4 py-2.5 text-center text-sm font-semibold text-[#D4D4D4]">
        Material digital em PDF ·{" "}
        <span className="text-[#FFC107]">acesso imediato</span> · consulte pelo
        celular
      </div>

      {/* HERO */}
      <header className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(255,193,7,0.16),transparent_34%),linear-gradient(180deg,#171717_0%,#050505_72%)] px-4 pb-14 pt-10 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-[#FFC107]/60 bg-[#FFC107]/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#FFC107]">
              Atlas Visual da Construção Civil
            </span>
            <h1
              style={fonteTitulo}
              className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl"
            >
              Cada serviço da obra explicado{" "}
              <span className="text-[#FFC107]">em uma ficha visual</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-[#D4D4D4]">
              Foto, corte cotado e passo a passo ilustrado para você estudar,
              consultar na obra e executar com mais segurança — sem perder
              tempo procurando referência.
            </p>
            <ul className="mt-6 grid gap-2.5 font-semibold text-[#F5F5F5]">
              {[
                "Básico: 200 fichas por R$ 19,99",
                "Premium: 400 fichas por R$ 39,99",
                "PDF A4, uma ficha por página, acesso imediato",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-5 w-5 flex-none text-[#FFC107]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BotaoCta
                href={CHECKOUT_PREMIUM}
                valor={39.99}
                nome="Atlas Premium — Volume 2 (400 fichas)"
              >
                Quero o Premium — R$ 39,99
              </BotaoCta>
              <a
                href="#planos"
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/40 px-6 py-4 text-base font-bold text-white transition hover:bg-white/10 sm:w-auto"
              >
                Ver os dois planos
              </a>
            </div>
            <p className="mt-3 text-sm text-[#A3A3A3]">
              Pagamento único · Pix ou cartão · garantia de 7 dias
            </p>
          </div>
          <div className="mx-auto flex w-full max-w-md items-end justify-center gap-3">
            <img
              src={capaVolume1}
              alt="Capa do Atlas Visual Volume 1 — 200 fichas"
              className="w-[47%] -rotate-3 rounded-2xl shadow-2xl ring-1 ring-white/30"
              loading="eager"
            />
            <img
              src={capaVolume2}
              alt="Capa do Atlas Visual Volume 2 — 400 fichas"
              className="w-[53%] rotate-2 rounded-2xl shadow-2xl ring-1 ring-white/30"
              loading="eager"
            />
          </div>
        </div>
      </header>

      {/* PARA QUEM É */}
      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <Titulo>Para quem é o Atlas</Titulo>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Pedreiros e ajudantes", "Consulta rápida de medidas e etapas, direto no celular."],
              ["Mestres de obra", "Referência visual para orientar a equipe e conferir a execução."],
              ["Estudantes", "Cada processo resumido em uma página, fácil de revisar."],
              ["Quem constrói ou reforma", "Entenda o que está sendo feito na sua obra, etapa por etapa."],
            ].map(([titulo, texto]) => (
              <div key={titulo} className="rounded-2xl border border-white/10 bg-[#111111] p-5 shadow-[0_18px_42px_rgba(0,0,0,0.35)]">
                <h3 style={fonteTitulo} className="text-lg font-bold text-white">
                  {titulo}
                </h3>
                <p className="mt-1.5 text-sm text-[#A3A3A3]">{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMO É CADA FICHA */}
      <section className="border-y border-white/5 bg-[#0D0D0D] px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <Titulo>Como é cada ficha</Titulo>
          <p className="mx-auto mt-3 max-w-2xl text-center text-[#A3A3A3]">
            Todas as fichas seguem o mesmo padrão visual. Você bate o olho e já
            sabe onde está cada informação.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {itensFicha.map(({ icone: Icone, titulo, texto }) => (
              <div key={titulo} className="rounded-2xl border border-white/10 bg-[#111111] p-5">
                <Icone className="h-7 w-7 text-white" aria-hidden />
                <h3 style={fonteTitulo} className="mt-3 text-lg font-bold text-white">
                  {titulo}
                </h3>
                <p className="mt-1 text-sm text-[#A3A3A3]">{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMOSTRA */}
      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <Titulo>Veja fichas de verdade</Titulo>
          <p className="mx-auto mt-3 max-w-2xl text-center text-[#A3A3A3]">
            Páginas reais dos dois volumes, do jeito que você recebe no PDF.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {amostra.map(({ src, legenda }) => (
              <figure key={src} className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-[0_18px_42px_rgba(0,0,0,0.35)]">
                <img src={src} alt={legenda} className="w-full" loading="lazy" />
                <figcaption className="px-3 py-2.5 text-center text-xs font-semibold text-white sm:text-sm">
                  {legenda}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* O QUE TEM DENTRO */}
      <section className="border-y border-white/5 bg-[#0D0D0D] px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <Titulo>O que tem dentro de cada volume</Titulo>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-6">
              <h3 style={fonteTitulo} className="text-xl font-extrabold text-white">
                Volume 1 — Básico · 200 fichas
              </h3>
              <p className="mt-1 text-sm text-[#A3A3A3]">
                Os temas fundamentais de uma obra, do alicerce ao acabamento.
              </p>
              <ul className="mt-4 grid gap-2 text-sm font-medium">
                {capitulosBasico.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-[#FFC107]" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border-2 border-[#FFC107] bg-[#17130A] p-6 shadow-[0_18px_48px_rgba(255,193,7,0.08)]">
              <h3 style={fonteTitulo} className="text-xl font-extrabold text-white">
                Volume 2 — Premium · 400 fichas
              </h3>
              <p className="mt-1 text-sm text-[#A3A3A3]">
                O dobro de fichas, com temas diferentes e mais detalhados.
              </p>
              <ul className="mt-4 grid gap-2 text-sm font-medium">
                {capitulosPremium.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-[#FFC107]" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className="scroll-mt-6 px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <Titulo>Escolha o seu volume</Titulo>
          <p className="mx-auto mt-3 max-w-2xl text-center text-[#A3A3A3]">
            Pagamento único, sem mensalidade. Acesso imediato após a compra.
          </p>
          <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2">
            <div className="flex flex-col rounded-3xl border border-white/10 bg-[#111111] p-7 shadow-[0_22px_55px_rgba(0,0,0,0.45)]">
              <p className="text-xs font-bold uppercase tracking-widest text-[#A3A3A3]">
                Básico
              </p>
              <h3 style={fonteTitulo} className="mt-1 text-2xl font-extrabold text-white">
                Volume 1 — 200 fichas
              </h3>
              <img
                src={capaVolume1}
                alt="Capa do Volume 1"
                className="mx-auto mt-5 w-48 max-w-full rounded-2xl shadow-lg"
                loading="lazy"
              />
              <ul className="mt-5 grid flex-1 gap-2 text-sm font-medium">
                {[
                  "200 fichas ilustradas passo a passo",
                  "Temas fundamentais da obra",
                  "PDF A4 com sumário completo",
                  "Acesso imediato no celular",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-[#FFC107]" aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-center">
                <span className="text-sm text-[#A3A3A3]">por apenas</span>
                <br />
                <span style={fonteTitulo} className="text-5xl font-extrabold text-white">
                  R$ 19,99
                </span>
              </p>
              <div className="mt-5">
                <BotaoCta
                  href={CHECKOUT_BASICO}
                  valor={19.99}
                  nome="Atlas Básico — Volume 1 (200 fichas)"
                  escuro
                >
                  Quero o Básico
                </BotaoCta>
              </div>
            </div>

            <div className="relative flex flex-col rounded-3xl bg-[#171717] p-7 text-white shadow-[0_24px_65px_rgba(255,193,7,0.12)] ring-4 ring-[#FFC107]">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFC107] px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-black">
                Mais completo
              </span>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFC107]">
                Premium
              </p>
              <h3 style={fonteTitulo} className="mt-1 text-2xl font-extrabold">
                Volume 2 — 400 fichas
              </h3>
              <img
                src={capaVolume2}
                alt="Capa do Volume 2"
                className="mx-auto mt-5 w-48 max-w-full rounded-2xl shadow-lg"
                loading="lazy"
              />
              <ul className="mt-5 grid flex-1 gap-2 text-sm font-medium text-[#F5F5F5]">
                {[
                  "400 fichas ilustradas passo a passo",
                  "Temas diferentes e mais detalhados",
                  "PDF A4 com sumário completo",
                  "Acesso imediato no celular",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-[#FFC107]" aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-center">
                <span className="text-sm text-[#A3A3A3]">
                  de <s>R$ 147</s> por apenas
                </span>
                <br />
                <span style={fonteTitulo} className="text-5xl font-extrabold text-[#FFC107]">
                  R$ 39,99
                </span>
              </p>
              <div className="mt-5">
                <BotaoCta
                  href={CHECKOUT_PREMIUM}
                  valor={39.99}
                  nome="Atlas Premium — Volume 2 (400 fichas)"
                >
                  Quero o Premium
                </BotaoCta>
              </div>
            </div>
          </div>
          <p className="mt-5 flex items-center justify-center gap-2 text-center text-sm text-[#A3A3A3]">
            <ShieldCheck className="h-5 w-5 flex-none text-[#FFC107]" aria-hidden />
            Compra segura pela plataforma de pagamento · garantia de 7 dias
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-white/5 bg-[#0D0D0D] px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <Titulo>Perguntas frequentes</Titulo>
          <div className="mt-8 grid gap-3">
            {perguntas.map(({ p, r }) => (
              <details key={p} className="rounded-2xl border border-white/10 bg-[#111111] p-5">
                <summary className="cursor-pointer font-bold text-white">
                  {p}
                </summary>
                <p className="mt-2 text-sm text-[#A3A3A3]">{r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="border-t border-white/10 bg-[radial-gradient(circle_at_center,rgba(255,193,7,0.14),transparent_38%),linear-gradient(180deg,#111111_0%,#050505_100%)] px-4 py-14 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <Smartphone className="mx-auto h-10 w-10 text-[#FFC107]" aria-hidden />
          <h2
            style={fonteTitulo}
            className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl"
          >
            Leve a obra no bolso, a partir de R$ 19,99
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#D4D4D4]">
            Escolha o volume, pague uma única vez e comece a consultar as
            fichas hoje mesmo.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <BotaoCta
              href={CHECKOUT_BASICO}
              valor={19.99}
              nome="Atlas Básico — Volume 1 (200 fichas)"
            >
              Básico — 200 fichas · R$ 19,99
            </BotaoCta>
            <BotaoCta
              href={CHECKOUT_PREMIUM}
              valor={39.99}
              nome="Atlas Premium — Volume 2 (400 fichas)"
            >
              Premium — 400 fichas · R$ 39,99
            </BotaoCta>
          </div>
          <p className="mt-4 text-sm text-[#A3A3A3]">
            Pagamento único · acesso imediato · garantia de 7 dias
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black px-4 py-8 text-center text-xs text-[#737373]">
        <p className="font-semibold text-[#D4D4D4]">
          Atlas Visual da Construção Civil
        </p>
        <p className="mx-auto mt-2 max-w-2xl">
          Material digital didático. As medidas apresentadas nas fichas são
          referências de estudo e devem ser conferidas e executadas conforme o
          projeto e as normas vigentes, com acompanhamento de profissional
          habilitado quando aplicável.
        </p>
      </footer>
    </main>
  );
}
