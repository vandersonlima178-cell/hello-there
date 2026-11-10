import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ebook from "@/assets/ebook.jpg";
import ceia from "@/assets/ceia.jpg";
import doces from "@/assets/doces.jpg";

const CHECKOUT_BASICO = "#ofertas";
const CHECKOUT_PREMIUM = "#ofertas";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "200 Receitas de Natal – A Ceia Perfeita" },
      { name: "description", content: "200 receitas práticas e tradicionais de Natal, com bônus exclusivos. Acesso imediato." },
      { property: "og:title", content: "200 Receitas de Natal – A Ceia Perfeita" },
      { property: "og:description", content: "Receitas práticas e tradicionais para encantar a família neste Natal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Cta({ children, href = "#ofertas" }: { children: React.ReactNode; href?: string }) {
  return (
    <a href={href} className="mx-auto block w-full max-w-md rounded-full bg-cta px-6 py-4 text-center text-lg font-black uppercase text-cta-foreground shadow-cta animate-pulse-soft">
      {children}
    </a>
  );
}

const vantagens = [
  "🎄 200 receitas exclusivas de Natal",
  "🍗 Entradas, pratos principais, sobremesas e bebidas",
  "✨ Ceias tradicionais e modernas",
  "⏰ Instruções simples e diretas",
  "👩‍🍳 Ideal para iniciantes",
  "💚 Ingredientes fáceis de encontrar",
];
const receitas = [
  ["Peru Assado com Ervas", ceia], ["Tender com Abacaxi", ceia], ["Rabanada Especial", ceia],
  ["Panettone Caseiro", ceia], ["Pavê de Chocolate", doces], ["Cookies de Gengibre", doces],
] as const;
const bonus = [
  ["🗓️ Guia da Ceia Perfeita", "Listas, horários e etapas para deixar tudo pronto sem estresse.", "29,90"],
  ["🎀 Guia de Decoração da Mesa", "Cores, arranjos e combinações simples que encantam.", "24,90"],
  ["🍗 Ceia Econômica", "10 menus completos por menos de R$150.", "19,90"],
];
const depoimentos = [
  ["Patrícia R.", "Fiz a rabanada e o tender, todo mundo pediu a receita! 🎄"],
  ["Marta O.", "Nunca tinha feito ceia sozinha. Ficou perfeita, muito fácil de seguir."],
  ["Sônia A.", "O pavê de chocolate foi o sucesso da noite! Amei o livro."],
];
const faq = [
  ["São realmente 200 receitas diferentes?", "Sim! São 200 receitas entre entradas, pratos, sobremesas e bebidas."],
  ["Como vou receber?", "Você recebe o acesso imediatamente pelo WhatsApp após a confirmação do pagamento."],
  ["Não sei cozinhar muito bem, é para mim?", "Sim! O passo a passo é simples e pensado para iniciantes."],
  ["Posso acessar pelo celular?", "Pode, no celular, tablet ou computador. Também pode imprimir."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia. Devolvemos 100% do valor."],
];

function Index() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="bg-accent py-2 text-center text-sm font-bold text-accent-foreground">⌛ Oferta especial disponível por tempo limitado</div>

      <section className="bg-hero px-4 pb-12 pt-10 text-center text-primary-foreground">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-display text-4xl font-black leading-tight md:text-5xl">🎅 200 Receitas de Natal – A Grande Enciclopédia da Ceia Perfeita</h1>
          <p className="mt-4 text-lg opacity-90">Receitas deliciosas, práticas e tradicionais, incluindo drinks, para encantar toda a família neste Natal 🎄✨</p>
          <img src={ebook} alt="E-book 200 Receitas de Natal" width={1024} height={1024} className="mx-auto mt-8 w-full max-w-sm rounded-3xl shadow-2xl" />
          <p className="mt-6 font-bold">⭐ Oferta Especial de Natal</p>
          <p className="mt-1"><s className="opacity-75">De R$ 36,00</s> → Agora por apenas</p>
          <p className="font-display text-6xl font-black text-accent">R$ 16</p>
          <div className="mt-6"><Cta>🧑‍🍳 Quero minhas receitas</Cta></div>
          <p className="mt-3 text-sm opacity-90">⚡ Acesso imediato pelo WhatsApp após o pagamento</p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-12">
        <h2 className="text-center font-display text-3xl font-black text-primary">🌟 Vantagens do Produto</h2>
        <ul className="mt-6 space-y-3">
          {vantagens.map((v) => (
            <li key={v} className="flex gap-3 rounded-2xl border bg-card p-4 font-bold shadow-sm"><span className="text-secondary">✓</span>{v}</li>
          ))}
        </ul>
      </section>

      <section className="bg-muted px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center font-display text-3xl font-black text-primary">🎁 Por que este livro é indispensável</h2>
          <div className="mt-6 grid gap-4">
            {[["✨ Sabores em cada página", "Clássicos natalinos e novas ideias para surpreender a família."],
              ["🍴 Variedade infinita", "Carnes, aves, sobremesas, versões leves e vegetarianas."],
              ["💫 Feito com amor", "Receitas criadas para unir a família na ceia."]].map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-card p-5 shadow-sm"><h3 className="text-xl font-black">{t}</h3><p className="mt-1 text-muted-foreground">{d}</p></div>
            ))}
          </div>
          <div className="mt-8"><Cta>🎄 Sim, quero minhas receitas</Cta></div>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-12">
        <h2 className="text-center font-display text-3xl font-black text-primary">Veja o que nossas clientes dizem</h2>
        <div className="mt-6 grid gap-4">
          {depoimentos.map(([n, t]) => (
            <div key={n} className="rounded-2xl border-l-4 border-secondary bg-card p-5 shadow-sm">
              <p>“{t}”</p><p className="mt-2 text-sm font-bold text-muted-foreground">🎄 {n} · ⭐⭐⭐⭐⭐</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-black text-primary">Algumas das 200 receitas</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
            {receitas.map(([n, img]) => (
              <div key={n} className="overflow-hidden rounded-2xl bg-card shadow-sm">
                <img src={img} alt={n} loading="lazy" width={1024} height={1024} className="aspect-square w-full object-cover" />
                <p className="p-3 text-center font-bold">{n}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xl font-black">...e muito mais!</p>
          <div className="mt-6"><Cta>🎄 Quero as receitas</Cta></div>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-12">
        <h2 className="text-center font-display text-3xl font-black text-primary">🎁 Compre hoje e ganhe estes bônus</h2>
        <div className="mt-6 grid gap-4">
          {bonus.map(([t, d, p], i) => (
            <div key={t} className="rounded-2xl border-2 border-dashed border-accent bg-card p-5">
              <p className="text-xs font-black uppercase text-primary">Bônus {i + 1}</p>
              <h3 className="text-xl font-black">{t}</h3>
              <p className="mt-1 text-muted-foreground">{d}</p>
              <p className="mt-2"><s className="text-muted-foreground">R$ {p}</s> <b className="text-secondary">GRÁTIS</b></p>
            </div>
          ))}
        </div>
      </section>

      <section id="ofertas" className="bg-hero px-4 py-12">
        <h2 className="text-center font-display text-3xl font-black text-primary-foreground">🎄 Escolha sua oferta</h2>
        <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-card p-6">
            <p className="font-bold text-muted-foreground">🎁 Oferta Básica</p>
            <h3 className="font-display text-2xl font-black">200 Receitas de Natal</h3>
            <ul className="mt-4 space-y-2 text-sm">{["Acesso vitalício", "Acesso imediato pelo WhatsApp", "Receitas testadas", "Somente o livro principal", "Garantia de 7 dias"].map((x) => <li key={x}>✓ {x}</li>)}</ul>
            <p className="mt-4"><s className="text-muted-foreground">R$ 36,00</s></p>
            <p className="font-display text-5xl font-black text-primary">R$ 16</p>
            <p className="mb-4 text-sm text-muted-foreground">Pagamento único</p>
            <Cta href={CHECKOUT_BASICO}>Comprar agora</Cta>
          </div>
          <div className="relative rounded-3xl border-4 border-accent bg-card p-6">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-sm font-black">★ MAIS POPULAR</span>
            <p className="font-bold text-muted-foreground">🌟 Edição Premium</p>
            <h3 className="font-display text-2xl font-black">200 Receitas + Todos os Bônus</h3>
            <ul className="mt-4 space-y-2 text-sm">{["200 receitas completas", "Passo a passo detalhado", "3 bônus exclusivos", "Versão imprimível", "Acesso vitalício", "Garantia de 7 dias"].map((x) => <li key={x}>✓ {x}</li>)}</ul>
            <p className="mt-4"><s className="text-muted-foreground">R$ 60,00</s></p>
            <p className="font-display text-5xl font-black text-primary">R$ 27</p>
            <p className="mb-4 text-sm text-muted-foreground">Pagamento único</p>
            <Cta href={CHECKOUT_PREMIUM}>Comprar agora</Cta>
          </div>
        </div>
        <p className="mt-6 text-center text-sm font-bold text-primary-foreground">🔒 Compra segura · ✅ Garantia de 7 dias</p>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-12">
        <h2 className="text-center font-display text-3xl font-black text-primary">Perguntas frequentes</h2>
        <div className="mt-6 space-y-3">
          {faq.map(([q, a], i) => (
            <div key={q} className="rounded-2xl border bg-card">
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full justify-between p-4 text-left font-bold">{q}<span>{open === i ? "−" : "+"}</span></button>
              {open === i && <p className="px-4 pb-4 text-muted-foreground">{a}</p>}
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-foreground py-6 text-center text-sm text-background">© 2026 200 Receitas de Natal</footer>
    </main>
  );
}
