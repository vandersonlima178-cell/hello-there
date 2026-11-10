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
  Check,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  MessageCircle,
  CheckCheck,
  MoreVertical,
  Phone,
} from "lucide-react";

const CHECKOUT_BASICO = "#ofertas";
const CHECKOUT_PREMIUM = "#ofertas";

// As conversas e os controles de carrossel abaixo foram preservados do projeto anterior.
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


const vantagensNatal = [
  "🎄 200 Receitas Exclusivas de Natal",
  "🍗 Cardápios completos: entradas, pratos principais, sobremesas e bebidas",
  "✨ Inspiração das ceias tradicionais e modernas",
  "⏰ Economia de tempo com instruções simples e diretas",
  "👩‍🍳 Ideal para iniciantes e amantes da cozinha",
  "💚 Ingredientes fáceis de encontrar em qualquer mercado",
];

const catalogoNatal = [
  ["Peru Assado com Ervas", "350"],
  ["Tender de Natal com Abacaxi", "280"],
  ["Rabanada Especial de Natal", "220"],
  ["Panettone Caseiro Tradicional", "245"],
  ["Chester Glaceado com Mel", "320"],
  ["Farofa Natalina Completa", "180"],
  ["Bacalhau à Portuguesa", "265"],
  ["Arroz de Natal com Frutas", "195"],
  ["Pavê de Chocolate Cremoso", "310"],
  ["Torta de Nozes e Castanhas", "285"],
  ["Salada de Frutas Tropicais", "120"],
  ["Bolo Rei Português", "230"],
  ["Ponche de Frutas Natalino", "145"],
  ["Cookies de Gengibre de Natal", "165"],
] as const;

const itensBasico = [
  "200 Receitas de Natal – Acesso Vitalício",
  "Acesso imediato pelo WhatsApp",
  "Receitas completas e testadas",
  "Garantia de 7 dias",
];

const itensPremium = [
  "200 Receitas de Natal completas",
  "Entradas, pratos principais, sobremesas e bebidas",
  "Ingredientes fáceis de encontrar",
  "Passo a passo detalhado",
  "Acesso vitalício",
  "Acesso imediato pelo WhatsApp",
  "Garantia de 7 dias",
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
    <main className="natal-site">
      <div className="natal-top-bar">⌛ Oferta especial disponível por tempo limitado</div>

      <div className="natal-container">
        <header className="natal-cabecalho">
          <h1>🎅 200 Receitas de Natal – A Grande Enciclopédia da Ceia Perfeita</h1>
          <p className="natal-subtitulo">
            Receitas deliciosas, práticas e tradicionais, incluindo drinks e bebidas, para encantar toda a família neste Natal 🎄✨
          </p>
          <div className="natal-tags">
            <span>🎄 ESPECIAL NATAL</span>
            <span>⭐ Oferta Especial</span>
          </div>
          <p className="natal-acesso"><strong>⚡ Acesso imediato pelo WhatsApp após a confirmação do pagamento</strong></p>

          <div className="natal-price-box">
            <p>De <span className="natal-preco-antigo">R$ 36,00</span></p>
            <div className="natal-preco-grande">R$ 16</div>
            <p className="natal-pagamento">Pagamento Único</p>
            <a href="#ofertas" className="natal-btn-cta">COMPRAR AGORA</a>
            <p className="natal-seguranca">Compra Segura | Garantia de 7 Dias</p>
          </div>
        </header>

        <section className="natal-sessao" aria-labelledby="natal-vantagens">
          <h2 className="natal-section-title" id="natal-vantagens">🌟 Vantagens do Produto</h2>
          <ul className="natal-features">
            {vantagensNatal.map((vantagem) => (
              <li key={vantagem}>{vantagem}</li>
            ))}
          </ul>
        </section>

        <section className="natal-sessao" aria-labelledby="natal-indispensavel">
          <h2 className="natal-section-title" id="natal-indispensavel">🎁 Por Que Este Livro É Indispensável</h2>
          <div className="natal-argumentos">
            <h3>✨ Sabores de Natal em Cada Página</h3>
            <p>Clássicos natalinos e novas ideias para surpreender toda a família e fazer sua ceia brilhar.</p>
            <h3>🍴 Variedade Infinita</h3>
            <p>Receitas com carnes, aves, sobremesas, versões leves e vegetarianas. Opções para todos os gostos e necessidades.</p>
            <h3>💫 Feito com Amor e Tradição</h3>
            <p>Cada receita foi criada para unir a família e deixar a ceia inesquecível, com aquele toque especial de Natal.</p>
          </div>
        </section>

        <section className="natal-sessao" aria-labelledby="natal-receitas">
          <h2 className="natal-section-title" id="natal-receitas">Veja Algumas das 200 Receitas de Natal:</h2>
          <p className="natal-lead">200 Receitas Especiais para Transformar Seu Natal em uma Celebração Inesquecível!</p>
          <div className="natal-recipe-grid">
            {catalogoNatal.map(([nome, calorias]) => (
              <article className="natal-recipe-card" key={nome}>
                <h3>{nome}</h3>
                <p>🎄 {calorias} calorias</p>
              </article>
            ))}
          </div>
          <p className="natal-mais">...e muito mais!</p>
          <p className="natal-nota">Os valores calóricos reproduzem o material de referência; podem variar conforme os ingredientes e as porções.</p>
        </section>

        <section className="natal-sessao" aria-labelledby="natal-bonus">
          <h2 className="natal-section-title" id="natal-bonus">🎁 Compre Hoje e Receba Estes Bônus Grátis:</h2>
          <div className="natal-argumentos">
            <h3>🗓️ BÔNUS 1: Guia da Ceia Perfeita – Lista e Passo a Passo de Preparo</h3>
            <p>Organize sua ceia do início ao fim! Um planejamento prático com listas, horários e etapas para deixar tudo pronto sem estresse e no tempo certo.</p>
            <h3>🎀 BÔNUS 2: Guia de Decoração e Montagem da Mesa de Natal</h3>
            <p>Aprenda a criar uma mesa natalina linda e acolhedora — com dicas de cores, arranjos e combinações simples que encantam qualquer convidado.</p>
            <h3>🍗 BÔNUS 3: Mini Livro da "Ceia Econômica" – 10 Menus Prontos por Menos de R$150</h3>
            <p>Monte jantares completos, deliciosos e acessíveis — cardápios testados e calculados para economizar sem abrir mão do sabor.</p>
          </div>
        </section>

        <section className="natal-sessao" id="ofertas" aria-labelledby="natal-ofertas">
          <h2 className="natal-section-title" id="natal-ofertas">🎄 Escolha Sua Oferta Especial de Natal</h2>
          <article className="natal-offer-box">
            <h3>200 Receitas de Natal</h3>
            <ul className="natal-features">
              {itensBasico.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="natal-preco-antigo">R$ 36,00</p>
            <p className="natal-offer-price">R$ 16</p>
            <a href={CHECKOUT_BASICO} className="natal-btn-cta">COMPRAR AGORA</a>
          </article>
          <article className="natal-offer-box natal-premium">
            <h3>200 Receitas de Natal Edição PREMIUM</h3>
            <ul className="natal-features">
              {itensPremium.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="natal-bonus-tag">🎁 BÔNUS EXCLUSIVOS GRÁTIS</p>
            <ul className="natal-features">
              {["Guia da Ceia Perfeita", "Guia de Decoração", "Mini Livro da 'Ceia Econômica'", "Versão Imprimível"].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="natal-preco-antigo">R$ 60,00</p>
            <p className="natal-offer-price">R$ 27</p>
            <a href={CHECKOUT_PREMIUM} className="natal-btn-cta">COMPRAR AGORA</a>
          </article>
        </section>
      </div>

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


      <footer className="natal-footer">
        <p>© 2026 200 Receitas de Natal. Todos os direitos reservados.</p>
        <p>Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook.</p>
      </footer>
    </main>
  );
}
