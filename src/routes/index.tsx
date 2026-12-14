import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";
import capaNatal from "../assets/ebook.jpg";
import ceiaNatal from "../assets/ceia.jpg";
import docesNatal from "../assets/doces.jpg";
import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import rodrigo from "@/assets/depoimento-rodrigo.asset.json";
import lucas from "@/assets/depoimento-lucas.asset.json";
import eduardo from "@/assets/depoimento-eduardo.asset.json";
import roberto from "@/assets/depoimento-roberto.asset.json";
import rafael from "@/assets/depoimento-rafael.asset.json";
import carlos from "@/assets/depoimento-carlos.asset.json";

// Defina os links reais em VITE_CHECKOUT_BASICO_URL e VITE_CHECKOUT_PREMIUM_URL.
// Sem checkout configurado, os botões continuam levando à seção de ofertas.
const CHECKOUT_BASICO = import.meta.env["VITE_CHECKOUT_BASICO_URL"]?.trim() || "#ofertas";
const CHECKOUT_PREMIUM = import.meta.env["VITE_CHECKOUT_PREMIUM_URL"]?.trim() || "#ofertas";

type MetaPixel = (acao: "track", evento: string, parametros?: Record<string, string | number>) => void;

function rastrearMeta(evento: "ViewContent" | "InitiateCheckout", parametros: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const fbq = (window as Window & { fbq?: MetaPixel }).fbq;
  if (typeof fbq === "function") fbq("track", evento, parametros);
}

function iniciarCheckoutSeReal(url: string, valor: number, nome: string) {
  if (typeof window === "undefined") return;
  // NUNCA tratar cliques em #ofertas ou links internos como início de checkout ou compra.
  try {
    const destino = new URL(url, window.location.href);
    if (!["https:", "http:"].includes(destino.protocol) || destino.origin === window.location.origin) return;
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

const depoimentosClientes = [
  { nome: "Rodrigo Serralheria", imagem: rodrigo },
  { nome: "Lucas Oliveira", imagem: lucas },
  { nome: "Eduardo Martins", imagem: eduardo },
  { nome: "Roberto Serralheria", imagem: roberto },
  { nome: "Rafael Lima - Móveis", imagem: rafael },
  { nome: "Carlos Serralheiro", imagem: carlos },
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

function Index() {
  const rastreouVisualizacao = useRef(false);

  useEffect(() => {
    if (rastreouVisualizacao.current) return;
    rastreouVisualizacao.current = true;
    rastrearMeta("ViewContent", { content_name: "200 Receitas de Natal", content_type: "product", currency: "BRL" });
  }, []);

  return (
    <main className="natal-site ref-site">


      <div className="ref-banner">🎄 Especial de Natal — Receitas para uma ceia inesquecível</div>
      <nav className="testimonials-nav" aria-label="Navegação da página">
        <Button asChild variant="ghost"><a href="#conversas"><MessageCircle aria-hidden="true" />Depoimentos</a></Button>
      </nav>
      <header className="ref-hero">
        <div className="ref-hero-inner">
          <h1 className="ref-main-title">🎅 <span className="ref-gradient-text">200 Receitas de Natal — A Grande Enciclopédia da Ceia Perfeita</span></h1>
          <p className="ref-subtitle">Receitas deliciosas, práticas e tradicionais, incluindo drinks e bebidas, para encantar toda a família neste Natal 🎄✨</p>
          <div className="ref-promo-card" role="img" aria-label="200 receitas para sua ceia de Natal, com uma mesa natalina e imagem do e-book">
            <img src={ceiaNatal} alt="" aria-hidden="true" />
            <div className="ref-promo-shade" aria-hidden="true"></div>
            <div className="ref-promo-words">
              <strong>200</strong>
              <span>RECEITAS PARA SUA</span>
              <em>CEIA DE NATAL</em>
              <small>Sabores especiais para celebrar com a família</small>
            </div>
            <div className="ref-promo-ebook" aria-hidden="true"><img src={capaNatal} alt="" /></div>
          </div>
          <div className="ref-hero-pill">⭐ Oferta Especial de Natal</div>
          <p className="ref-was">De <s>R$ 27,99</s> → Agora por apenas</p>
          <strong className="ref-hero-price">R$ 14,99</strong>
          <a className="ref-gradient-btn" href="#ofertas">🎄 SIM, QUERO TER UMA CEIA DE NATAL PERFEITA</a>
          <p className="ref-hero-note">⚡ Material digital para consultar sempre que precisar</p>
        </div>
      </header>
      <section className="ref-section ref-advantages" aria-labelledby="ref-advantages-title">
        <div className="ref-shell">
          <h2 id="ref-advantages-title" className="ref-title ref-gradient-text">🍁 Vantagens do Produto</h2>
          <ul className="ref-advantages-list">
            {vantagensNatal.map((vantagem,indice) => <li key={vantagem}><span className="ref-round-icon">{["🎄","🍗","✨","⌛","👩‍🍳","🛒"][indice]}</span><span className="ref-tick">✓</span>{vantagem.replace(/^[^\p{L}\p{N}]+/u,"")}</li>)}
          </ul>
        </div>
      </section>
      <section className="ref-section ref-why" aria-labelledby="ref-why-title">
        <div className="ref-shell">
          <h2 id="ref-why-title" className="ref-title ref-red">🎁 Por Que Este Livro É Indispensável</h2>
          <div className="ref-why-list">
            <article className="ref-why-card"><div className="ref-why-icon">♡</div><div><h3>✨ Sabores de Natal em Cada Página</h3><p>Clássicos natalinos e novas ideias para surpreender toda a família e fazer sua ceia brilhar.</p></div></article>
            <article className="ref-why-card"><div className="ref-why-icon">ϟ</div><div><h3>🍴 Variedade para Todos os Gostos</h3><p>Receitas com carnes, aves, sobremesas, acompanhamentos e bebidas. Diferentes opções para a sua mesa.</p></div></article>
            <article className="ref-why-card"><div className="ref-why-icon">♧</div><div><h3>💫 Feito com Amor e Tradição</h3><p>Receitas para unir a família e deixar sua ceia inesquecível, com aquele toque especial de Natal.</p></div></article>
          </div>
        </div>
      </section>
      <section id="conversas" className="testimonials-section px-4 py-14 sm:py-20" aria-labelledby="titulo-conversas">
        <div className="mx-auto mb-8 max-w-4xl text-center">
          <MessageCircle className="mx-auto mb-3 text-secondary" size={28} aria-hidden="true" />
          <h2 id="titulo-conversas" className="text-3xl font-black leading-tight text-primary sm:text-4xl">Depoimentos dos clientes</h2>

        </div>
        <TestimonialsCarousel slides={depoimentosClientes.map((depoimento) => (
          <img
            key={depoimento.nome}
            src={depoimento.imagem.url}
            alt={`Conversa de WhatsApp com ${depoimento.nome} sobre projetos de serralheria`}
            width={756}
            height={1344}
            loading="lazy"
            className="aspect-[9/16] w-full rounded-lg border border-border bg-card object-contain"
          />
        ))} />
        <div className="mt-10 text-center"><Botao>VER AS OFERTAS DE NATAL</Botao></div>
      </section>




      <section className="ref-section ref-showcase" aria-labelledby="ref-showcase-title">
        <div className="ref-shell">
          <h2 className="ref-title" id="ref-showcase-title">Algumas das Receitas que você irá receber:</h2>
          <div className="ref-preview-grid">
            {[
              {titulo:"Arroz Natalino",sub:"Uma receita cheia de cor e sabor",img:ceiaNatal,tag:"Acompanhamentos"},
              {titulo:"Bacalhau Especial",sub:"Uma opção deliciosa para celebrar",img:ceiaNatal,tag:"Pratos principais"},
              {titulo:"Arroz Doce",sub:"Clássico cremoso para a sobremesa",img:docesNatal,tag:"Sobremesas"},
              {titulo:"Carne com Molho",sub:"Uma ideia especial para sua mesa",img:ceiaNatal,tag:"Pratos principais"}
            ].map((receita,indice) => (
              <article className="ref-preview-card" key={receita.titulo}>
                <div className="ref-preview-photo"><img src={receita.img} alt={receita.titulo} loading="lazy"/><h3>{receita.titulo}</h3></div>
                <div className="ref-preview-section-name">✦ {receita.tag}</div>
                <div className="ref-preview-details">
                  <p><strong>Ingredientes acessíveis</strong>Encontre opções práticas para organizar seu cardápio.</p>
                  <p><strong>Como preparar</strong>Consulte as instruções da receita no material digital.</p>
                  <p><strong>Dica especial</strong>Adapte a apresentação para a sua ceia.</p>
                </div>
                <div className="ref-preview-footer">✦ Receitas para celebrar ✦</div>
              </article>
            ))}
          </div>
          <div className="ref-preview-note"><p>...e muito mais! Receitas deliciosas, tradicionais e especiais para o Natal.</p><a href="#ofertas" className="ref-gradient-btn">🎄 QUERO AS RECEITAS</a></div>
        </div>
      </section>
      <section className="ref-section ref-bonus" aria-labelledby="ref-bonus-title">
        <div className="ref-shell">
          <h2 id="ref-bonus-title" className="ref-title ref-gradient-text">🎁 Compre Hoje e Receba Estes Bônus Grátis:</h2>
          <div className="ref-bonus-grid">
            <article className="ref-bonus-card">
              <img className="ref-bonus-image" src={capaNatal} alt="Prévia do guia da ceia" loading="lazy" />
              <h3>BÔNUS 1: Guia da Ceia Perfeita — Lista e Passo a Passo</h3><p>Organize sua ceia do início ao fim, com listas, horários e etapas para preparar os pratos.</p><span className="ref-free-label">INCLUSO NO PREMIUM</span>
            </article>
            <article className="ref-bonus-card">
              <img className="ref-bonus-image" src={ceiaNatal} alt="Imagem de mesa natalina" loading="lazy"/>
              <h3>BÔNUS 2: Guia de Decoração e Montagem da Mesa</h3><p>Aprenda a criar uma mesa natalina bonita e acolhedora com ideias simples.</p><span className="ref-free-label">INCLUSO NO PREMIUM</span>
            </article>
            <article className="ref-bonus-card">
              <img className="ref-bonus-image" src={docesNatal} alt="Inspiração de receita natalina" loading="lazy"/>
              <h3>BÔNUS 3: Mini Livro da Ceia Econômica</h3><p>Monte opções de cardápios deliciosos e acessíveis, planejando os gastos.</p><span className="ref-free-label">INCLUSO NO PREMIUM</span>
            </article>
          </div>
          <p className="ref-bonus-total">BÔNUS SEM CUSTO EXTRA <small>• Inclusos na edição Premium</small></p>
        </div>
      </section>
      <section className="ref-section ref-offers" id="ofertas" aria-labelledby="ref-offers-title">
        <div className="ref-shell">
          <h2 id="ref-offers-title" className="ref-title ref-gradient-text">🎄 Escolha Sua Oferta Especial de Natal</h2>
          <div className="ref-offers-grid">
            <article className="ref-offer">
              <span className="ref-offer-label">✦ OFERTA BÁSICA</span><h3>200 Receitas de Natal</h3>
              <ul>{itensBasico.map(item=><li key={item}>✓ {item}</li>)}</ul>
              <div className="ref-offer-pricing"><span><s>R$ 27,99</s> <b>OFERTA</b></span><strong>R$ 14,99</strong><small>Pagamento único</small></div>
              <a href={CHECKOUT_BASICO} onClick={() => iniciarCheckoutSeReal(CHECKOUT_BASICO, 14.99, "200 Receitas de Natal - Básico")} className="ref-gradient-btn">COMPRAR AGORA</a><p className="ref-secure">🔒 Compra segura · Garantia de 7 dias</p>
            </article>
            <article className="ref-offer ref-offer-premium">
              <span className="ref-popular">⭐ MAIS POPULAR</span><span className="ref-offer-label">✦ EDIÇÃO PREMIUM</span><h3>200 Receitas de Natal Edição <b>PREMIUM</b></h3>
              <ul>{itensPremium.map(item=><li key={item}>✓ {item}</li>)}</ul>
              <div className="ref-premium-bonus"><h4>🎁 BÔNUS EXCLUSIVOS GRÁTIS</h4><p>✓ Guia da Ceia Perfeita</p><p>✓ Guia de Decoração</p><p>✓ Mini Livro da Ceia Econômica</p><p>✓ Versão Imprimível</p></div>
              <div className="ref-offer-pricing"><span><s>R$ 40,00</s> <b>OFERTA</b></span><strong>R$ 27,99</strong><small>Pagamento único</small></div>
              <a href={CHECKOUT_PREMIUM} onClick={() => iniciarCheckoutSeReal(CHECKOUT_PREMIUM, 27.99, "200 Receitas de Natal - Premium")} className="ref-gradient-btn">COMPRAR AGORA</a><p className="ref-secure">🔒 Compra segura · Garantia de 7 dias</p>
            </article>
          </div>
        </div>
      </section>
      <section className="ref-section ref-social" aria-labelledby="ref-social-title"><div className="ref-shell">
        <h2 className="ref-title" id="ref-social-title">Um Natal com mais sabor e praticidade</h2>
        <div className="ref-social-card"><p>🎄 Com as receitas reunidas em um único material, fica mais fácil escolher o cardápio, organizar as compras e preparar sua ceia com carinho.</p><span>200 Receitas de Natal · Material digital</span></div>
      </div></section>
      <section className="ref-section ref-faq" aria-labelledby="ref-faq-title"><div className="ref-shell">
        <h2 className="ref-title ref-red" id="ref-faq-title">PERGUNTAS FREQUENTES (FAQ)</h2>
        <div className="ref-faq-list">
          <details><summary>🎄 São realmente 200 receitas diferentes de Natal?</summary><p>O e-book é anunciado com 200 receitas natalinas, incluindo opções doces e salgadas.</p></details>
          <details><summary>🎁 Como vou receber as 200 receitas?</summary><p>Em formato digital. Confira o procedimento exato de entrega indicado pela plataforma de pagamento.</p></details>
          <details><summary>❗ Não sou muito boa cozinhando... isso é para mim?</summary><p>Sim. O conteúdo inclui opções com ingredientes acessíveis e instruções práticas para iniciantes.</p></details>
          <details><summary>📱 Posso acessar do meu celular?</summary><p>Sim, o material digital pode ser consultado em celular, tablet e computador.</p></details>
          <details><summary>✅ E se eu não gostar? Tem reembolso?</summary><p>Confira as condições de garantia e reembolso de 7 dias disponíveis na plataforma de pagamento.</p></details>
        </div>
      </div></section>
      <footer className="natal-footer">
        <p>© 2026 200 Receitas de Natal. Todos os direitos reservados.</p>
        <p>Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook.</p>
      </footer>
    </main>
  );
}
