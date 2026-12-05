import { createFileRoute } from "@tanstack/react-router";
import { Wifi, Waves, UtensilsCrossed, Clock, Star, MapPin, Phone, MessageCircle, BedDouble, Briefcase, Car, Gamepad2, Shirt, Accessibility } from "lucide-react";
import fachada from "../assets/fachada-hd.jpg.asset.json";
import qIndividual from "../assets/quarto-individual.jpg.asset.json";
import qCasalSite from "../assets/quarto-casal-site.jpg.asset.json";
import qDuplo from "../assets/quarto-duplo.jpg.asset.json";
import qTriploCasal from "../assets/quarto-triplo-casal.jpg.asset.json";
import qQuadruplo from "../assets/quarto-quadruplo.jpg.asset.json";
import sPresidencial from "../assets/suite-presidencial.jpg.asset.json";
import sImperial from "../assets/suite-imperial.jpg.asset.json";
import gPiscina from "../assets/piscina-hd.jpg.asset.json";
import gLounge from "../assets/lounge.jpg.asset.json";
import gEventos from "../assets/eventos.jpg.asset.json";
import gTerraco from "../assets/terraco-eventos.jpg.asset.json";
import gCafe from "../assets/cafe-da-manha.jpg.asset.json";
import gSala from "../assets/sala-eventos.jpg.asset.json";
import gSuiteMaster from "../assets/suite-master.jpg.asset.json";
import gCasalVerde from "../assets/quarto-casal-verde.jpg.asset.json";
import gDecoracao from "../assets/decoracao.jpg.asset.json";
import quartoTriploA from "../assets/quarto-triplo.jpg.asset.json";
import suiteHidro from "../assets/suite-hidro.jpg.asset.json";
import piscinaA from "../assets/piscina-real.jpg.asset.json";
import restaurante from "../assets/restaurante.jpg.asset.json";
const hero = fachada.url, quartoTriplo = quartoTriploA.url, piscina = piscinaA.url;

const WHATS = "https://wa.me/552227314090?text=" + encodeURIComponent("Olá! Gostaria de consultar tarifas e disponibilidade no Hotel Cravo e Canela.");
const MAPS = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Hotel Cravo e Canela, R. Clóvis de Souza Medina, 82 - Parque São Caetano, Campos dos Goytacazes - RJ, 28040-710");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hotel Cravo e Canela | Campos dos Goytacazes - RJ" },
      { name: "description", content: "Conforto e praticidade em Campos dos Goytacazes. Atendimento 24h, piscina, restaurante e Wi-Fi grátis. Reserve direto pelo WhatsApp." },
      { property: "og:title", content: "Hotel Cravo e Canela | Campos dos Goytacazes" },
      { property: "og:description", content: "Atendimento 24h e reservas diretas pelo WhatsApp." },
    ],
  }),
  component: Index,
});

function WhatsButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a href={WHATS} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90 ${className}`}>
      <MessageCircle className="h-5 w-5" /> {children}
    </a>
  );
}

const quartos = [
  { img: qIndividual.url, icon: BedDouble, title: "Suíte Master Individual", text: "Cama de casal, ideal para quem viaja sozinho a trabalho.", items: ["Wi-Fi gratuito", "Ar-condicionado", "TV com Sky", "Frigobar"] },
  { img: qCasalSite.url, icon: BedDouble, title: "Suíte Master Casal", text: "Cama de casal em ambiente aconchegante para dois.", items: ["Wi-Fi gratuito", "Ar-condicionado", "TV com Sky", "Frigobar"] },
  { img: qDuplo.url, icon: Briefcase, title: "Suíte Master Duplo", text: "Duas camas de solteiro, ótima para colegas de trabalho.", items: ["Wi-Fi gratuito", "Ar-condicionado", "TV com Sky", "Frigobar"] },
  { img: quartoTriplo, icon: Briefcase, title: "Suíte Master Triplo", text: "Três camas de solteiro ou uma de casal e uma de solteiro.", items: ["Wi-Fi gratuito", "Ar-condicionado", "TV com Sky", "Frigobar"] },
  { img: qTriploCasal.url, icon: BedDouble, title: "Suíte Master Triplo (casal + solteiro)", text: "Uma cama de casal e uma de solteiro, perfeita para famílias.", items: ["Wi-Fi gratuito", "Ar-condicionado", "TV com Sky", "Frigobar"] },
  { img: qQuadruplo.url, icon: BedDouble, title: "Suíte Master Quádruplo", text: "Quatro camas de solteiro ou uma de casal e duas de solteiro.", items: ["Wi-Fi gratuito", "Ar-condicionado", "TV com Sky", "Frigobar"] },
  { img: sPresidencial.url, icon: BedDouble, title: "Suíte Presidencial", text: "Cama queen size, TV smart, telefone e banheira de hidromassagem.", items: ["Hidromassagem", "Wi-Fi gratuito", "Ar-condicionado", "Frigobar"] },
  { img: sImperial.url, icon: BedDouble, title: "Suíte Imperial", text: "Cama king size, jacuzzi dupla com banho de sais, salão de beleza, spa, adega e lobby particular.", items: ["Jacuzzi dupla", "Spa", "Wi-Fi gratuito", "Frigobar"] },
];

const comodidades = [
  { icon: Waves, title: "Piscina ao ar livre", text: "Para relaxar depois de um dia cheio." },
  { icon: UtensilsCrossed, title: "Restaurante no local", text: "Refeições sem precisar sair do hotel." },
  { icon: Wifi, title: "Wi-Fi gratuito", text: "Conexão em todas as áreas do hotel." },
  { icon: Clock, title: "Recepção 24 horas", text: "Atendimento a qualquer hora." },
  { icon: Car, title: "Estacionamento grátis", text: "Vagas para hóspedes sem custo extra." },
  { icon: Gamepad2, title: "Área de jogos", text: "Diversão para todas as idades." },
  { icon: Shirt, title: "Lavanderia", text: "Praticidade para estadias longas." },
  { icon: Accessibility, title: "Quartos acessíveis", text: "Opções com acessibilidade." },
];

const galeria = [
  { src: gLounge.url, alt: "Lounge do hotel" },
  { src: gCafe.url, alt: "Café da manhã" },
  { src: piscina, alt: "Piscina à noite" },
  { src: gSuiteMaster.url, alt: "Suíte Master" },
  { src: gTerraco.url, alt: "Terraço preparado para evento" },
  { src: restaurante.url, alt: "Restaurante" },
  { src: gCasalVerde.url, alt: "Quarto de casal" },
  { src: gEventos.url, alt: "Evento no hotel" },
  { src: suiteHidro.url, alt: "Suíte com hidromassagem" },
  { src: gSala.url, alt: "Sala de eventos" },
  { src: gDecoracao.url, alt: "Detalhes da decoração" },
];

function Index() {
  return (
    <div className="bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <span className="font-display text-2xl text-cream">Cravo <span className="text-gold">&</span> Canela</span>
          <a href="#contato" className="hidden text-sm font-medium text-cream/90 hover:text-cream sm:block">Contato</a>
        </div>
      </header>

      <section className="relative flex min-h-[92vh] items-center">
        <img src={hero} alt="Fachada do Hotel Pousada Cravo e Canela" width={1920} height={1920} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-espresso/90 via-espresso/60 to-espresso/20" />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-28">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-espresso/40 px-4 py-1.5 text-sm text-gold">
            <MapPin className="h-4 w-4" /> Parque São Caetano · Campos dos Goytacazes
          </p>
          <h1 className="max-w-2xl font-display text-4xl leading-tight text-cream sm:text-6xl">
            Conforto e praticidade no coração de Campos dos Goytacazes
          </h1>
          <p className="mt-5 max-w-xl text-lg text-cream/85">
            Atendimento 24 horas e reservas diretas, sem intermediários. Fale com a gente agora pelo WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsButton>Reservar pelo WhatsApp</WhatsButton>
            <span className="flex items-center gap-1.5 text-cream/90"><Star className="h-5 w-5 fill-gold text-gold" /> 4,3 · +1.400 avaliações</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Acomodações</p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl">Quartos e suítes para trabalho ou lazer</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Ambientes casuais, limpos e confortáveis, com tudo o que você precisa para uma boa estadia.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {quartos.map((q) => (
            <article key={q.title} className="overflow-hidden rounded-2xl border bg-card shadow-sm">
              <img src={q.img} alt={q.title} width={595} height={396} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <h3 className="flex items-center gap-2 font-display text-2xl"><q.icon className="h-6 w-6 text-primary" /> {q.title}</h3>
                <p className="mt-2 text-muted-foreground">{q.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {q.items.map((i) => <li key={i} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">{i}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <WhatsButton>Consultar tarifas e disponibilidade</WhatsButton>
        </div>
      </section>

      <section className="bg-secondary py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Comodidades e estrutura</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Tudo pensado para o seu bem-estar</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {comodidades.map((c) => (
                <div key={c.title} className="rounded-xl bg-card p-5 shadow-sm">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary"><c.icon className="h-5 w-5" /></span>
                  <h3 className="mt-3 font-semibold">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            <img src={gPiscina.url} alt="Piscina ao ar livre do hotel" width={595} height={396} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lg" />
            <div className="grid grid-cols-2 gap-4">
              <img src={restaurante.url} alt="Restaurante do hotel" width={595} height={744} loading="lazy" className="aspect-square w-full rounded-2xl object-cover shadow-md" />
              <img src={suiteHidro.url} alt="Suíte com hidromassagem" width={595} height={396} loading="lazy" className="aspect-square w-full rounded-2xl object-cover shadow-md" />
            </div>
          </div>
        </div>
      </section>


      <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Galeria</p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl">Conheça nossos espaços</h2>
        <div className="mt-10 columns-2 gap-4 md:columns-3 [&>img]:mb-4">
          {galeria.map((g) => (
            <img key={g.alt} src={g.src} alt={g.alt} loading="lazy" className="w-full break-inside-avoid rounded-xl object-cover shadow-sm" />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-28">
        <div className="flex justify-center gap-1">
          {[0, 1, 2, 3].map((i) => <Star key={i} className="h-7 w-7 fill-gold text-gold" />)}
          <Star className="h-7 w-7 text-gold" />
        </div>
        <p className="mt-4 font-display text-6xl text-primary">4,3<span className="text-3xl text-muted-foreground">/5</span></p>
        <h2 className="mt-3 font-display text-2xl sm:text-3xl">Mais de 1.400 avaliações de hóspedes</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Hóspedes que voltam e recomendam. Uma hospedagem acolhedora, prática e bem localizada em Campos dos Goytacazes.</p>
      </section>

      <section id="contato" className="bg-espresso py-20 text-cream sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">Localização e contato</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Venha nos visitar</h2>
            <ul className="mt-8 space-y-5">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" /><span>R. Clóvis de Souza Medina, 82 - Parque São Caetano,<br />Campos dos Goytacazes - RJ, 28040-710</span></li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" /><span><a href="tel:+552227314090" className="hover:underline">(22) 2731-4090 · WhatsApp</a><br /><a href="tel:+552227243167" className="hover:underline">(22) 2724-3167 · telefone</a></span></li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" /><span>Aberto 24 horas, todos os dias</span></li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <WhatsButton>Falar no WhatsApp</WhatsButton>
              <a href={MAPS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 font-semibold hover:bg-cream/10">
                <MapPin className="h-5 w-5" /> Ver no mapa
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-cream/10">
            <iframe title="Mapa do Hotel Cravo e Canela" loading="lazy" className="h-80 w-full md:h-full"
              src="https://maps.google.com/maps?q=-21.7590838,-41.3460865&z=16&output=embed" />
          </div>
        </div>
      </section>

      <footer className="bg-espresso pb-24 pt-2 text-center text-sm text-cream/60">
        © {new Date().getFullYear()} Hotel Cravo e Canela · Campos dos Goytacazes - RJ
      </footer>

      <a href={WHATS} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-cream shadow-xl transition hover:scale-105">
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}
