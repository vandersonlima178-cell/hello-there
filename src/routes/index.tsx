import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Video,
  Smile,
  Paperclip,
  Mic,
  Camera,
  BookOpen,
  Check,
  ChevronDown,
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  Gift,
  Heart,
  LockKeyhole,
  MessageCircle,
  CheckCheck,
  MoreVertical,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import ebook from "@/assets/ebook.jpg";

const CHECKOUT_BASICO = "#ofertas";
const CHECKOUT_PREMIUM = "#ofertas";

// Fotografias selecionadas do Pexels, com licença gratuita. O livro mantém sua capa original.
const photo = (id: number, width = 1000) =>
  "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=" + width;

const fotos = {
  hero: photo(6210762, 1400),
  ceia: photo(5727975, 1100),
  tender: photo(15362097, 800),
  rabanada: photo(15820912, 800),
  panetone: photo(16336319, 800),
  pave: photo(15455285, 800),
  biscoitos: photo(10366292, 800),
  detalhes: photo(10397205, 1000),
};

const vantagens = [
  "200 receitas exclusivas de Natal",
  "Entradas, pratos principais, sobremesas e bebidas",
  "Ceias tradicionais e modernas",
  "Instruções simples e diretas",
  "Ideal para iniciantes",
  "Ingredientes fáceis de encontrar",
];

const receitas = [
  { nome: "Peru Assado com Ervas", categoria: "Pratos principais", imagem: fotos.ceia },
  { nome: "Tender com Abacaxi", categoria: "Clássicos da ceia", imagem: fotos.tender },
  { nome: "Rabanada Especial", categoria: "Sobremesas", imagem: fotos.rabanada },
  { nome: "Panettone Caseiro", categoria: "Receitas natalinas", imagem: fotos.panetone },
  { nome: "Pavê de Chocolate", categoria: "Sobremesas", imagem: fotos.pave },
  { nome: "Cookies de Gengibre", categoria: "Doces e biscoitos", imagem: fotos.biscoitos },
];

const bonus = [
  { titulo: "Guia da Ceia Perfeita", descricao: "Listas, horários e etapas para deixar tudo pronto sem estresse.", valor: "29,90" },
  { titulo: "Guia de Decoração da Mesa", descricao: "Cores, arranjos e combinações simples que encantam.", valor: "24,90" },
  { titulo: "Ceia Econômica", descricao: "10 menus completos por menos de R$150.", valor: "19,90" },
];

const conversasExemplo = [
  {
    nome: "Juliana A.",
    foto: "/conversas/perfil_ilustrativo_1.jpg",
    imagemPrato: "/conversas/receita_cliente_ilustrativa_1.jpg",
    prato: "Rabanadas de Natal",
    mensagens: [
      { tipo: "recebida", texto: "Oi, bom dia! 🎄 Nunca fiz a ceia de Natal sozinha. As receitas são fáceis?", horario: "10:20" },
      { tipo: "enviada", texto: "Bom dia! 😊 Sim! O material tem instruções simples, inclusive para quem está começando.", horario: "10:21" },
      { tipo: "recebida", texto: "Ahh, que bom! Quero preparar algo especial pra minha família ❤️", horario: "10:23" },
    ],
  },
  {
    nome: "Camila R.",
    foto: "/conversas/perfil_ilustrativo_2.jpg",
    imagemPrato: "/conversas/receita_cliente_ilustrativa_2.jpg",
    prato: "Pavê de chocolate",
    mensagens: [
      { tipo: "recebida", texto: "Boa tarde! Tem só receitas doces ou vem salgados também?", horario: "14:35" },
      { tipo: "enviada", texto: "Oii! Tem entradas, pratos principais, sobremesas e bebidas 😍", horario: "14:36" },
      { tipo: "recebida", texto: "Perfeito! Assim fica fácil organizar o cardápio inteiro 🥰", horario: "14:38" },
    ],
  },
  {
    nome: "Fernanda M.",
    foto: "/conversas/perfil_ilustrativo_3.jpg",
    imagemPrato: "/conversas/receita_cliente_ilustrativa_3.jpg",
    prato: "Assado para a ceia",
    mensagens: [
      { tipo: "recebida", texto: "Boa noite! O livro é digital? Posso abrir pelo celular enquanto cozinho?", horario: "18:09" },
      { tipo: "enviada", texto: "Isso mesmo! 📱 Dá pra consultar no celular, no tablet ou no computador.", horario: "18:10" },
      { tipo: "recebida", texto: "Maravilha, era exatamente o que eu precisava! Obrigada 💕", horario: "18:12" },
    ],
  },
  {
    nome: "Renata L.",
    foto: "/conversas/perfil_ilustrativo_4.jpg",
    imagemPrato: "/conversas/receita_cliente_ilustrativa_4.jpg",
    prato: "Panetone caseiro",
    mensagens: [
      { tipo: "recebida", texto: "Oii! Vi que são 200 receitas 🎅 Tem opções de sobremesa pra ceia?", horario: "09:55" },
      { tipo: "enviada", texto: "Tem sim! Rabanadas, pavês e várias outras ideias natalinas.", horario: "09:56" },
      { tipo: "recebida", texto: "Amei as opções! Vou conferir os detalhes dos bônus 🎁", horario: "09:58" },
    ],
  },
];
const faq = [
  ["São realmente 200 receitas diferentes?", "Sim! São 200 receitas entre entradas, pratos, sobremesas e bebidas."],
  ["Como vou receber?", "Você recebe o acesso imediatamente pelo WhatsApp após a confirmação do pagamento."],
  ["Não sei cozinhar muito bem, é para mim?", "Sim! O passo a passo é simples e pensado para iniciantes."],
  ["Posso acessar pelo celular?", "Pode, no celular, tablet ou computador. Também pode imprimir."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia. Devolvemos 100% do valor."],
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "200 Receitas de Natal | A Grande Enciclopédia da Ceia Perfeita" },
      { name: "description", content: "Prepare uma ceia inesquecível com 200 receitas natalinas. Conheça as receitas, os bônus e as ofertas do e-book." },
      { property: "og:title", content: "200 Receitas de Natal – A Ceia Perfeita" },
      { property: "og:description", content: "Pratos, sobremesas e bebidas para transformar sua ceia de Natal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Botao({ children, href = "#ofertas", light = false }: { children: ReactNode; href?: string; light?: boolean }) {
  return (
    <a href={href} className={"group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl px-6 py-4 text-center text-base font-black shadow-lg transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-emerald-500 sm:w-auto sm:min-w-72 " + (light ? "bg-white text-[#264e34] hover:bg-[#fff5dc]" : "bg-[#27844c] text-white hover:bg-[#1c6d3d]")}>
      {children}<ArrowRight aria-hidden="true" size={20} className="transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Titulo({ tag, children, inverse = false }: { tag: string; children: ReactNode; inverse?: boolean }) {
  return (
    <div className="mx-auto mb-9 max-w-3xl text-center">
      <span className={"mb-3 inline-block text-xs font-black uppercase tracking-[0.22em] " + (inverse ? "text-[#ffd78e]" : "text-[#a94834]")}>{tag}</span>
      <h2 className={"font-display text-3xl font-black leading-tight sm:text-4xl " + (inverse ? "text-white" : "text-[#30342b]")}>{children}</h2>
    </div>
  );
}

function BarraStatusConversa({ clara, hora, bateria }: { clara: boolean; hora: string; bateria: number }) {
  return (
    <div
      className={"flex h-[28px] items-center justify-between px-[13px] leading-none " +
        (clara ? "bg-[#f8f8f8] text-[#202425]" : "bg-[#075e54] text-white")}
      aria-hidden="true"
    >
      <span className="text-[13px] font-semibold tabular-nums tracking-[-0.15px]">{hora}</span>
      <div className="flex items-center gap-[5px]">
        {/* Desenho vetorial estável: sem glifos quebrados nem caracteres falsos de operadora. */}
        <svg viewBox="0 0 18 14" width="18" height="14" fill="currentColor">
          <rect x="1" y="10" width="3" height="3" rx=".55" />
          <rect x="5.1" y="7.6" width="3" height="5.4" rx=".55" />
          <rect x="9.2" y="4.7" width="3" height="8.3" rx=".55" />
          <rect x="13.3" y="1.3" width="3" height="11.7" rx=".55" />
        </svg>
        <svg viewBox="0 0 20 15" width="18" height="14" fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M2.2 5.25a12.1 12.1 0 0 1 15.6 0" strokeWidth="2" />
          <path d="M5.3 8.3a7.6 7.6 0 0 1 9.4 0" strokeWidth="2" />
          <path d="M8.7 11.45a2.3 2.3 0 0 1 2.6 0" strokeWidth="2.4" />
        </svg>
        <span className="ml-[2px] text-[11px] font-medium tabular-nums">{bateria}%</span>
        <svg viewBox="0 0 28 14" width="27" height="14" fill="none">
          <rect x=".8" y="1" width="23" height="12" rx="2.6" stroke="currentColor" strokeWidth="1.35" opacity=".86" />
          <rect x="3.2" y="3.2" width={17.7 * bateria / 100} height="7.6" rx="1.1" fill="currentColor" />
          <rect x="25.25" y="4.5" width="1.9" height="5" rx=".8" fill="currentColor" opacity=".8" />
        </svg>
      </div>
    </div>
  );
}

function Index() {
  const [faqAberta, setFaqAberta] = useState<number | null>(0);
  const [conversaAtual, setConversaAtual] = useState(0);
  const [carrosselPausado, setCarrosselPausado] = useState(false);
  const [interagindoComCarrossel, setInteragindoComCarrossel] = useState(false);
  const inicioToque = useRef<number | null>(null);

  useEffect(() => {
    if (carrosselPausado || interagindoComCarrossel) return;
    const intervalo = window.setInterval(() => {
      setConversaAtual((atual) => (atual + 1) % conversasExemplo.length);
    }, 2000);
    return () => window.clearInterval(intervalo);
  }, [carrosselPausado, interagindoComCarrossel]);

  function avancarConversa(passo: number) {
    setConversaAtual((atual) => (atual + passo + conversasExemplo.length) % conversasExemplo.length);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf1] text-[#30342b]">
      <div className="bg-[#7e2630] px-4 py-2.5 text-center text-xs font-black tracking-wide text-white sm:text-sm">
        ✦ Especial de Natal • Receitas para reunir quem você ama ✦
      </div>

      <header className="border-b border-[#f0e0c6] bg-[#fffaf1]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
          <a href="#inicio" className="flex items-center gap-2 font-display text-base font-black text-[#7e2630] sm:text-xl" aria-label="200 Receitas de Natal, voltar ao início">
            <span aria-hidden="true" className="text-2xl">✳</span> Receitas de Natal
          </a>
          <a href="#ofertas" className="rounded-full bg-[#7e2630] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#5d1a22] sm:px-6 sm:text-sm">VER OFERTAS</a>
        </div>
      </header>

      <section id="inicio" className="relative bg-[#fff5e5] px-5 pb-16 pt-12 md:pb-20 md:pt-20">
        <div className="pointer-events-none absolute -left-16 top-6 h-56 w-56 rounded-full bg-[#ecd4b8] opacity-45 blur-3xl" />
        <div className="pointer-events-none absolute -right-12 bottom-0 h-64 w-64 rounded-full bg-[#d9b88a] opacity-20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.03fr]">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e4c29b] bg-white px-4 py-2 text-xs font-black uppercase tracking-wide text-[#8a3e34]">
              <Sparkles size={15} /> Edição Especial de Natal
            </span>
            <h1 className="mt-5 font-display text-4xl font-black leading-[1.13] text-[#4d2226] sm:text-5xl lg:text-[3.65rem]">
              Sua ceia de Natal pode ser <span className="text-[#ac5035]">inesquecível.</span>
            </h1>
            <p className="mt-5 text-lg font-semibold leading-relaxed text-[#5e554c] sm:text-xl">
              Descubra <strong className="text-[#8a2d37]">200 receitas de Natal</strong> deliciosas, práticas e tradicionais — com entradas, pratos principais, sobremesas e bebidas para encantar toda a família.
            </p>
            <div className="mx-auto mt-6 flex max-w-lg flex-wrap justify-center gap-2 lg:mx-0 lg:justify-start">
              {["Ingredientes acessíveis", "Passo a passo simples", "Acesso digital"].map((texto) => (
                <span key={texto} className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#586647]"><Check size={14} />{texto}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
              <Botao>QUERO MINHAS RECEITAS</Botao>
              <p className="flex items-center gap-2 text-sm font-bold text-[#676054]"><LockKeyhole size={16} />Pagamento único • Acesso digital</p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="overflow-hidden rounded-[2rem] border-[7px] border-white bg-[#e5c7a5] shadow-[0_24px_70px_rgba(66,30,24,0.2)]">
              <img src={fotos.hero} alt="Mesa de Natal decorada e preparada para uma ceia especial" width={1400} height={900} fetchPriority="high" className="aspect-[5/4] w-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-3 flex items-center gap-3 rounded-2xl border border-[#f1dfc6] bg-white p-3 shadow-xl sm:-left-8 sm:p-4">
              <img src={ebook} alt="Capa do e-book 200 Receitas de Natal" width={88} height={100} className="h-20 w-16 rounded-lg object-cover sm:h-24 sm:w-20" />
              <div><p className="font-display text-2xl font-black text-[#8a2d37]">200</p><p className="text-xs font-extrabold leading-tight text-[#635b52] sm:text-sm">receitas para<br />celebrar o Natal</p></div>
            </div>
            <div className="absolute -right-2 -top-5 rotate-6 rounded-xl bg-[#7e2630] px-4 py-3 font-black text-white shadow-xl sm:-right-5">
              <Star size={17} className="mx-auto mb-1 fill-[#f6cd75] text-[#f6cd75]" /><span className="text-sm">ESPECIAL<br />DE NATAL</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#326746] px-5 py-7 text-white">
        <div className="mx-auto grid max-w-5xl gap-5 text-center sm:grid-cols-3">
          <div className="flex items-center justify-center gap-3"><BookOpen size={25} /><span className="font-black">200 receitas em um só lugar</span></div>
          <div className="flex items-center justify-center gap-3"><UtensilsCrossed size={25} /><span className="font-black">Para todos os momentos da ceia</span></div>
          <div className="flex items-center justify-center gap-3"><Heart size={25} /><span className="font-black">Feito para reunir a família</span></div>
        </div>
      </section>

      <section className="px-5 py-16 sm:py-20" id="vantagens">
        <Titulo tag="Tudo o que você precisa">Uma coleção completa para o seu Natal</Titulo>
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vantagens.map((texto, i) => (
            <div key={texto} className="flex items-start gap-4 rounded-2xl border border-[#eee1d0] bg-white p-6 shadow-[0_7px_30px_rgba(77,44,28,0.045)]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f9eee4] text-xl text-[#9c3e39]">{["✦","❖","✶","✧","✳","❀"][i]}</span>
              <div><h3 className="font-black text-[#35382e]">{texto}</h3><p className="mt-1 text-sm leading-relaxed text-[#82766c]">Praticidade e inspiração para planejar a sua ceia.</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f6eadb] px-5 py-16 sm:py-20" id="receitas">
        <Titulo tag="Uma prévia da coleção">Receitas para todos os gostos</Titulo>
        <p className="mx-auto -mt-5 mb-9 max-w-2xl text-center text-[#75685d]">Do prato principal à sobremesa, encontre ideias para deixar cada momento mais saboroso.</p>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {receitas.map((item) => (
            <article key={item.nome} className="group overflow-hidden rounded-2xl border border-[#ead8bf] bg-white shadow-sm transition-transform duration-200 hover:-translate-y-1">
              <div className="overflow-hidden bg-[#ead8bf]"><img src={item.imagem} alt={item.nome} loading="lazy" width={800} height={800} className="aspect-[1.12/1] w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="p-3.5 sm:p-5"><span className="text-[10px] font-black uppercase tracking-widest text-[#ad584c] sm:text-xs">{item.categoria}</span><h3 className="mt-1 font-display text-base font-bold leading-snug text-[#332a28] sm:text-xl">{item.nome}</h3></div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center"><p className="mb-5 font-display text-xl font-black text-[#7e2630]">E muitas outras delícias esperando por você!</p><Botao>CONHECER AS OFERTAS</Botao></div>
      </section>

      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <img src={fotos.detalhes} alt="Biscoitos natalinos preparados com especiarias e decoração festiva" width={1000} height={1000} loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl lg:aspect-[5/4]" />
          <div>
            <span className="text-xs font-black uppercase tracking-[0.22em] text-[#9f4b3e]">Mais facilidade para você</span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#4d2226] sm:text-4xl">Planeje a ceia com mais sabor e menos complicação.</h2>
            <p className="mt-5 text-lg leading-relaxed text-[#6e6258]">Não importa se você está preparando sua primeira ceia ou quer renovar o cardápio: tenha uma variedade de ideias reunidas em um único e-book.</p>
            <ul className="mt-6 space-y-4">
              {[
                ["Receitas que cabem na sua rotina", "Instruções práticas e fáceis de acompanhar."],
                ["Variedade para surpreender", "Pratos, doces, bebidas e opções para compartilhar."],
                ["Consulte quando quiser", "Acesse pelo celular, tablet ou computador."],
              ].map(([titulo, descricao]) => (
                <li key={titulo} className="flex gap-3"><span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e4f0e4] text-[#2e7a48]"><Check size={17} /></span><span><strong className="block text-[#3b4238]">{titulo}</strong><span className="text-sm text-[#766c62]">{descricao}</span></span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#7e2630] px-5 py-16 sm:py-20">
        <Titulo tag="Presentes especiais para sua ceia" inverse>Garanta também estes 3 bônus</Titulo>
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          {bonus.map((item, i) => (
            <div key={item.titulo} className="relative rounded-2xl border border-[#f1d6b4]/60 bg-[#fff9ef] p-7 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f9e6ca] text-[#8f3434]"><Gift size={26} /></div>
              <span className="text-xs font-black uppercase tracking-[0.18em] text-[#ad5b48]">Bônus 0{i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#4c2929]">{item.titulo}</h3>
              <p className="mt-3 min-h-16 text-sm leading-relaxed text-[#74685d]">{item.descricao}</p>
              <div className="mt-6 border-t border-[#eedfca] pt-4"><span className="text-sm text-[#8d8175] line-through">R$ {item.valor}</span><span className="ml-3 rounded-full bg-[#e0eedb] px-3 py-1 text-sm font-black text-[#266b3c]">GRÁTIS</span></div>
            </div>
          ))}
        </div>
      </section>

      <section id="conversas" className="bg-[#fff8ee] px-4 py-14 sm:py-20" aria-labelledby="titulo-conversas">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#f0e6da] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#8a3b37]">
            <MessageCircle size={16} /> Printis das Conversas dos nossos clientes.
          </span>
          <h2 id="titulo-conversas" className="font-display text-3xl font-black leading-tight text-[#4d2226] sm:text-4xl">
            Um Natal cheio de receitas para compartilhar🎄✨
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#74685f] sm:text-base">

          </p>
          <p className="mx-auto mt-4 max-w-2xl rounded-xl border border-[#e5cbab] bg-[#fff0dc] px-5 py-3 text-sm font-semibold leading-relaxed text-[#74523e]">
          </p>
        </div>

        <div
          className="mx-auto max-w-[530px]"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Conversas ilustrativas sobre as receitas de Natal"
          onMouseEnter={() => setInteragindoComCarrossel(true)}
          onMouseLeave={() => setInteragindoComCarrossel(false)}
          onFocusCapture={() => setInteragindoComCarrossel(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setInteragindoComCarrossel(false);
            }
          }}
        >
          <div
            className="overflow-hidden"
            onTouchStart={(event) => {
              inicioToque.current = event.touches[0]?.clientX ?? null;
              setInteragindoComCarrossel(true);
            }}
            onTouchEnd={(event) => {
              if (inicioToque.current !== null) {
                const deslocamento = (event.changedTouches[0]?.clientX ?? inicioToque.current) - inicioToque.current;
                if (Math.abs(deslocamento) > 50) avancarConversa(deslocamento < 0 ? 1 : -1);
              }
              inicioToque.current = null;
              setInteragindoComCarrossel(false);
            }}
          >
            <div
              className="flex items-start transition-transform duration-500 ease-in-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${conversaAtual * 100}%)` }}
            >
              {conversasExemplo.map((conversa, indice) => {
            const ios = indice % 2 === 0;
            const textColor = ios ? "text-[#22282b]" : "text-white";
            const blueIcon = ios ? "text-[#1680cd]" : "text-white";
            const statusTime = ["19:24", "10:24", "14:38", "14:27"][indice];
            const battery = [62, 83, 82, 87][indice];
            return (
              <article
                key={conversa.nome}
                aria-label={"Simulação de tela de conversa com " + conversa.nome}
                className="w-full shrink-0 overflow-hidden border border-[#e3dfd8] bg-[#f1eee9] shadow-[0_6px_22px_rgba(35,35,30,0.1)]"
                style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
              >
                <BarraStatusConversa clara={ios} hora={statusTime} bateria={battery} />

                <div className={"flex h-[67px] items-center gap-[9px] border-b px-[11px] " + (ios ? "border-[#e6e6e6] bg-[#f8f8f8] text-[#1e2022]" : "border-[#075e54] bg-[#075e54] text-white")}>
                  <ArrowLeft size={26} strokeWidth={2.6} className={"shrink-0 " + blueIcon} aria-hidden="true" />
                  <img
                    src={conversa.foto}
                    alt={"Foto do perfil ilustrativo " + conversa.nome}
                    width={49}
                    height={49}
                    loading="lazy"
                    className="h-[48px] w-[48px] shrink-0 rounded-full object-cover"
                  />
                  <div className={"min-w-0 flex-1 " + textColor}>
                    <div className="truncate text-[17px] font-semibold leading-[1.2]">{conversa.nome}</div>
                    <div className={"mt-[2px] text-[13px] leading-[1.2] " + (ios ? "text-[#858585]" : "text-[#d7ece8]")}>online</div>
                  </div>
                  <div className={"flex shrink-0 items-center gap-[14px] " + blueIcon} aria-hidden="true">
                    <Video size={23} strokeWidth={2.2} />
                    <Phone size={22} strokeWidth={2.2} />
                    {!ios && <MoreVertical size={20} strokeWidth={2.4} />}
                  </div>
                </div>

                <div
                  className="flex flex-col gap-[5px] px-[14px] pb-[17px] pt-[12px]"
                  style={{
                    backgroundColor:"#eeeae5",
                    backgroundImage:"radial-gradient(circle at 22% 36%,rgba(255,255,255,.25),transparent 46%),radial-gradient(circle at 82% 65%,rgba(211,202,189,.18),transparent 38%)",
                  }}
                >
                  {/* Primeiras mensagens na parte superior, como nos screenshots originais. */}
                  {conversa.mensagens.slice(0, 2).map((mensagem, i) => (
                    <div
                      key={"antes-"+i}
                      className={"relative max-w-[88%] rounded-[11px] px-[12px] pb-[5px] pt-[7px] shadow-[0_1px_1px_rgba(0,0,0,.08)] " +
                        (mensagem.tipo === "enviada" ? "self-end rounded-tr-[2px] bg-[#dcf8c6]" : "self-start rounded-tl-[2px] bg-white")}
                    >
                      <p className="break-words text-[16px] leading-[1.35] text-[#1b211e]">{mensagem.texto}</p>
                      <div className="mt-[2px] flex items-center justify-end gap-[3px] pl-[33px] text-[11px] leading-[13px] text-[#929794]">
                        <span>{mensagem.horario}</span>
                        {mensagem.tipo === "enviada" && <CheckCheck size={15} className="text-[#53a5c8]" aria-hidden="true" />}
                      </div>
                    </div>
                  ))}

                  {/* A foto ocupa um balão branco da conversa, não um card do site. */}
                  <div className={"mt-[2px] w-[78%] self-start rounded-[10px] rounded-tl-[3px] bg-white p-[4px] shadow-[0_1px_2px_rgba(0,0,0,.12)] " + (indice === 2 ? "w-[80%]" : "")}>
                    <div className="relative overflow-hidden rounded-[7px]">
                      <img
                        src={conversa.imagemPrato}
                        alt={"Foto ilustrativa de " + conversa.nome + " mostrando " + conversa.prato.toLowerCase()}
                        width={490}
                        height={560}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover object-center"
                      />
                      <span className="absolute bottom-[5px] right-[7px] rounded-[3px] bg-black/25 px-[4px] text-[11px] leading-[17px] text-white">{conversa.mensagens[1].horario}</span>
                    </div>
                  </div>

                  {/* Mensagem após a foto: a ordem e o texto das mensagens originais foram preservados. */}
                  {conversa.mensagens.slice(2).map((mensagem, i) => (
                    <div
                      key={"depois-"+i}
                      className={"relative max-w-[89%] rounded-[11px] px-[12px] pb-[5px] pt-[7px] shadow-[0_1px_1px_rgba(0,0,0,.08)] " +
                        (mensagem.tipo === "enviada" ? "self-end rounded-tr-[2px] bg-[#dcf8c6]" : "self-start rounded-tl-[2px] bg-white")}
                    >
                      <p className="break-words text-[16px] leading-[1.35] text-[#1b211e]">{mensagem.texto}</p>
                      <div className="mt-[2px] flex items-center justify-end gap-[3px] pl-[33px] text-[11px] leading-[13px] text-[#929794]">
                        <span>{mensagem.horario}</span>
                        {mensagem.tipo === "enviada" && <CheckCheck size={15} className="text-[#53a5c8]" aria-hidden="true" />}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input e microfone reproduzem os dois padrões de tela enviados; não são interativos. */}
                {ios ? (
                  <div className="flex h-[57px] items-center gap-[9px] border-t border-[#e2ddd7] bg-[#f6f6f6] px-[9px] text-[#258ad2]" aria-hidden="true">
                    <span className="text-[33px] font-light leading-none">+</span>
                    <div className="flex h-[38px] min-w-0 flex-1 items-center gap-[8px] rounded-full border border-[#dedede] bg-white px-[14px]">
                      <span className="min-w-0 flex-1 truncate text-[16px] text-[#929292]">Mensagem</span>
                      <Camera size={23} strokeWidth={2} className="shrink-0" />
                    </div>
                    <Mic size={25} strokeWidth={1.9} className="shrink-0" />
                  </div>
                ) : (
                  <div className="flex h-[68px] items-center gap-[8px] bg-[#eeeae5] px-[8px] pb-[7px] pt-[3px]" aria-hidden="true">
                    <div className="flex h-[49px] min-w-0 flex-1 items-center gap-[10px] rounded-full bg-white px-[13px]">
                      <Smile size={24} className="shrink-0 text-[#7b817e]" />
                      <span className="min-w-0 flex-1 truncate text-[16px] text-[#959995]">Mensagem</span>
                      <Paperclip size={22} className="shrink-0 text-[#747c78]" />
                      <Camera size={23} className="shrink-0 text-[#747c78]" />
                    </div>
                    <span className="flex h-[53px] w-[53px] shrink-0 items-center justify-center rounded-full bg-[#008c78] text-white">
                      <Mic size={27} strokeWidth={2.4} />
                    </span>
                  </div>
                )}
              </article>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => avancarConversa(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9c9b9] bg-white text-[#7e2630] shadow-sm transition-colors hover:bg-[#f4e4d2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7e2630]"
              aria-label="Conversa anterior"
            >
              <ChevronLeft size={23} />
            </button>

            <div className="flex items-center gap-2" aria-label="Selecionar conversa">
              {conversasExemplo.map((conversa, indice) => (
                <button
                  type="button"
                  key={conversa.nome}
                  onClick={() => setConversaAtual(indice)}
                  aria-label={`Exibir conversa ${indice + 1} de ${conversasExemplo.length}`}
                  aria-current={indice === conversaAtual ? "true" : undefined}
                  className={"h-2.5 rounded-full transition-all duration-200 " +
                    (indice === conversaAtual ? "w-7 bg-[#7e2630]" : "w-2.5 bg-[#d1b7a4] hover:bg-[#a77c65]")}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => avancarConversa(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9c9b9] bg-white text-[#7e2630] shadow-sm transition-colors hover:bg-[#f4e4d2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7e2630]"
              aria-label="Próxima conversa"
            >
              <ChevronRight size={23} />
            </button>

            <button
              type="button"
              onClick={() => setCarrosselPausado((atual) => !atual)}
              aria-label={carrosselPausado ? "Retomar passagem automática" : "Pausar passagem automática"}
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-[#d9c9b9] bg-white text-[#7e2630] shadow-sm transition-colors hover:bg-[#f4e4d2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7e2630]"
            >
              {carrosselPausado ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />}
            </button>
          </div>
        </div>
        <div className="mt-10 text-center"><Botao>VER AS OFERTAS DE NATAL</Botao></div>
      </section>

      <section id="ofertas" className="scroll-mt-4 bg-[#f2e4cf] px-5 py-16 sm:py-20">
        <Titulo tag="Escolha a opção ideal para você">Seu Natal mais saboroso começa aqui</Titulo>
        <div className="mx-auto grid max-w-4xl items-stretch gap-6 md:grid-cols-2">
          <article className="flex flex-col rounded-3xl border border-[#dcc9aa] bg-white p-7 shadow-lg sm:p-8">
            <span className="text-sm font-black uppercase tracking-widest text-[#8f4c41]">Oferta Básica</span>
            <h3 className="mt-3 font-display text-2xl font-black text-[#4d2226]">200 Receitas de Natal</h3>
            <p className="mt-3 text-sm text-[#76685e]">Toda a inspiração que você precisa em um único e-book.</p>
            <ul className="my-6 space-y-3">
              {["200 receitas completas", "Acesso vitalício", "Acesso digital após o pagamento", "Somente o livro principal", "Garantia de 7 dias"].map((v) => <li className="flex gap-2 text-sm font-bold text-[#47463e]" key={v}><Check size={18} className="shrink-0 text-[#2e8b52]" />{v}</li>)}
            </ul>
            <div className="mt-auto border-t border-[#f1e6d6] pt-6"><p className="text-sm text-[#8b7e72]">De <s>R$ 36,00</s> por</p><p className="my-2 font-display text-5xl font-black text-[#7e2630]">R$ 16<span className="text-xl">,00</span></p><p className="mb-5 text-xs text-[#8b7e72]">Pagamento único</p><Botao href={CHECKOUT_BASICO}>ESCOLHER BÁSICO</Botao></div>
          </article>

          <article className="relative flex flex-col rounded-3xl border-[3px] border-[#326746] bg-white p-7 shadow-[0_20px_60px_rgba(48,89,51,0.18)] sm:p-8">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#326746] px-5 py-2 text-xs font-black tracking-wider text-white">★ OFERTA MAIS COMPLETA</div>
            <span className="text-sm font-black uppercase tracking-widest text-[#36734c]">Edição Premium</span>
            <h3 className="mt-3 font-display text-2xl font-black text-[#4d2226]">200 Receitas + Todos os Bônus</h3>
            <p className="mt-3 text-sm text-[#76685e]">O e-book completo acompanhado de 3 guias extras.</p>
            <ul className="my-6 space-y-3">
              {["200 receitas completas", "Passo a passo detalhado", "3 bônus exclusivos", "Versão imprimível", "Acesso vitalício", "Garantia de 7 dias"].map((v) => <li className="flex gap-2 text-sm font-bold text-[#47463e]" key={v}><Check size={18} className="shrink-0 text-[#2e8b52]" />{v}</li>)}
            </ul>
            <div className="mt-auto border-t border-[#f1e6d6] pt-6"><p className="text-sm text-[#8b7e72]">De <s>R$ 60,00</s> por</p><p className="my-2 font-display text-5xl font-black text-[#267046]">R$ 27<span className="text-xl">,00</span></p><p className="mb-5 text-xs text-[#8b7e72]">Pagamento único</p><Botao href={CHECKOUT_PREMIUM}>QUERO A PREMIUM</Botao></div>
          </article>
        </div>
        <p className="mt-8 flex flex-wrap items-center justify-center gap-2 text-center text-sm font-bold text-[#5f554a]"><ShieldCheck size={20} className="text-[#34764d]" />Garantia de 7 dias <span className="px-1">•</span><LockKeyhole size={17} />Compra segura</p>
      </section>

      <section className="px-5 py-16 sm:py-20">
        <Titulo tag="Tire suas dúvidas">Perguntas frequentes</Titulo>
        <div className="mx-auto max-w-3xl space-y-3">
          {faq.map(([pergunta, resposta], i) => (
            <div key={pergunta} className="overflow-hidden rounded-2xl border border-[#eadccb] bg-white">
              <h3><button type="button" aria-expanded={faqAberta === i} aria-controls={"faq-" + i} onClick={() => setFaqAberta(faqAberta === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-extrabold text-[#4b352f]"><span>{pergunta}</span><ChevronDown size={20} className={"shrink-0 text-[#9e4b42] transition-transform " + (faqAberta === i ? "rotate-180" : "")} /></button></h3>
              {faqAberta === i && <p id={"faq-" + i} className="px-5 pb-5 leading-relaxed text-[#74695e]">{resposta}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#326746] px-5 py-10 text-center text-white">
        <h2 className="font-display text-2xl font-black sm:text-3xl">Comece a preparar um Natal cheio de sabor!</h2>
        <p className="mx-auto mb-6 mt-3 max-w-lg text-sm text-[#e0eee0]">Escolha sua edição e tenha as receitas sempre à mão.</p>
        <Botao light>VER MINHAS OFERTAS</Botao>
      </section>

      <footer className="bg-[#392b2a] px-5 py-8 text-center text-sm text-[#f7eadc]">
        <p className="font-display text-lg font-black">✳ Receitas de Natal</p>
        <p className="mt-2 opacity-80">© 2026 200 Receitas de Natal. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
