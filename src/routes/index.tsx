import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Clock, MapPin, Truck, UtensilsCrossed, ShieldCheck, Quote, Phone } from "lucide-react";
import heroImg from "@/assets/nanu-real/hero-real.jpg";
import khichuriImg from "@/assets/dish-khichuri.jpg";
import kalabhunaImg from "@/assets/dish-kalabhuna.jpg";
import kulfiImg from "@/assets/dish-kulfi.jpg";
import bhortaImg from "@/assets/dish-bhorta.jpg";
import polaoImg from "@/assets/dish-polao.jpg";
import khichuriFeatureImg from "@/assets/nanu-real/achari-khichuri-beef-kosha.jpg";
import interiorImg from "@/assets/nanu-real/interior-real.jpg";
import dailyDeal1Img from "@/assets/nanu-real/daily-deal-1.jpg";
import dailyDeal2Img from "@/assets/nanu-real/daily-deal-2.jpg";
import chickenAluCurryImg from "@/assets/nanu-real/chicken-alu-curry.jpg";
import tomatoBhortaImg from "@/assets/nanu-real/tomato-bhorta.jpg";
import payeshImg from "@/assets/nanu-real/payesh.jpg";
import { SiteLayout } from "@/components/site-layout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nanu's Food Factory — Authentic Bengali Home Cooking in Dhaka" },
      {
        name: "description",
        content:
          "Known for beef kala bhuna, achari khichuri and comforting Bengali favourites in Bashundhara, Dhaka. Dine in, take away or order delivery.",
      },
      { property: "og:title", content: "Nanu's Food Factory — Authentic Bengali Home Cooking" },
      {
        property: "og:description",
        content:
          "A warm Bengali kitchen in Bashundhara, Dhaka, serving familiar flavours, hearty plates and everyday comfort.",
      },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const signature = [
  { name: "Beef Thali", desc: "A generous spread of rice, dal, kala bhuna, bhorta and all the little comforts around it.", img: heroImg, tag: "Most popular" },
  { name: "Beef Kala Bhuna", desc: "Slow-cooked the old-fashioned way until the spice turns deep, dark and rich.", img: kalabhunaImg, tag: "Signature" },
  { name: "Achari Khichuri", desc: "Warm, fragrant khichuri with a pickle-spiced edge and a proper comforting finish.", img: khichuriImg, tag: "Rainy-day favourite" },
  { name: "Malai Pista Kulfi", desc: "A creamy, slow-set kulfi with pistachio and cardamom for the sweet ending you wait for.", img: kulfiImg, tag: "Dessert" },
  { name: "Bhorta Platter", desc: "A table-filling mix of soft, smoky, spicy bhortas made for sharing and second helpings.", img: bhortaImg, tag: "Homely" },
  { name: "Biye Barir Polao", desc: "Soft, aromatic polao with the festive touch that makes it feel like a family occasion.", img: polaoImg, tag: "Festive" },
];

const reviews = [
  {
    quote: "Bengali soul food. Fresh, delicious and tastes like home cooked meal. Their bhortas are too good.",
    name: "Farhan Malique",
    meta: "Google Review",
  },
  {
    quote: "Delighting customers for over 10 years. The taste still feels like an old aunty's kitchen — truly homely.",
    name: "Dewan Asif",
    meta: "Local Guide · 614 reviews",
  },
  {
    quote: "I called this place my second home. Service is up to the mark and the food is amazing.",
    name: "Mustain Bin Arif",
    meta: "Local Guide · 109 reviews",
  },
];

const menuHighlights = [
  {
    name: "Achari Khichuri with Beef Kosha & Egg Omelette",
    price: "Tk 330",
    desc: "A hearty plate of achari khichuri served with tender beef kosha and omelette.",
    img: khichuriFeatureImg,
  },
  {
    name: "Daily Deal 1",
    price: "Tk 260",
    desc: "An easy, satisfying everyday plate with rice, dal, chicken alu curry, bhorta and omelette.",
    img: dailyDeal1Img,
  },
  {
    name: "Daily Deal 2",
    price: "Tk 280",
    desc: "A fuller plate built around beef kosha, rice, bhorta, dal and omelette.",
    img: dailyDeal2Img,
  },
  {
    name: "Chicken Alu Curry",
    price: "Tk 260",
    desc: "Home-style chicken curry with potato in a gently spiced gravy.",
    img: chickenAluCurryImg,
  },
  {
    name: "Tomato Bhorta",
    price: "Tk 50",
    desc: "Bright, tangy and mashed with onion, chili and mustard oil.",
    img: tomatoBhortaImg,
  },
  {
    name: "Payesh",
    price: "Tk 70",
    desc: "Slow-cooked sweet milk rice with a soft, comforting finish.",
    img: payeshImg,
  },
];

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-warm-gradient">
        <div className="mx-auto max-w-7xl px-4 md:px-8 pt-14 md:pt-20 pb-16 md:pb-24 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-saffron/40 bg-saffron/15 px-3 py-1 text-xs font-medium text-spice mb-6">
              <Star className="h-3.5 w-3.5 fill-saffron text-saffron" />
              4.1 ★ from 950+ Google reviews
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance">
              The taste of <span className="text-primary italic">home,</span>
              <br />served the Bengali way.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Since 2014, Nanu's Food Factory has been serving the kind of Bengali cooking people
              crave when they want familiar spice, generous plates and a meal that feels like home.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.foodpanda.com.bd/restaurant/p1ab/nanus-food-factory"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-warm transition-all hover:scale-[1.02]"
              >
                Order on Foodpanda
              </a>
              <Link
                to="/menu"
                className="inline-flex items-center justify-center rounded-full border border-foreground/15 bg-background/60 px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-foreground/5"
              >
                Explore the menu
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Since</dt>
                <dd className="font-display text-2xl text-foreground mt-1">2014</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Per person</dt>
                <dd className="font-display text-2xl text-foreground mt-1">৳200–400</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Open till</dt>
                <dd className="font-display text-2xl text-foreground mt-1">11 PM</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 bg-spice-gradient blur-3xl opacity-15 rounded-full" />
            <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-warm ring-1 ring-foreground/5">
              <img
                src={heroImg}
                alt="A Nanu's Food Factory rice platter with fish, bhorta, salad and rice"
                width={1920}
                height={1920}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:flex items-center gap-3 rounded-2xl bg-card border border-border px-5 py-3.5 shadow-card-warm">
              <div className="flex -space-x-2">
                <span className="h-9 w-9 rounded-full bg-saffron/30 border-2 border-card" />
                <span className="h-9 w-9 rounded-full bg-spice/40 border-2 border-card" />
                <span className="h-9 w-9 rounded-full bg-primary/30 border-2 border-card" />
              </div>
              <div>
                <p className="font-display text-base text-foreground">10+ years</p>
                <p className="text-xs text-muted-foreground">of homely Bengali cooking</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          {[
            { icon: UtensilsCrossed, label: "Dine-in" },
            { icon: Truck, label: "Free home delivery in Bashundhara R/A" },
            { icon: ShieldCheck, label: "100% Halal" },
            { icon: Clock, label: "Open daily till 11 PM" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 text-foreground/80">
              <item.icon className="h-5 w-5 text-primary" />
              <span className="font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-3">
              Signature dishes
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground text-balance">
              Slow-cooked. Spiced just right.
            </h2>
          </div>
          <Link
            to="/menu"
            className="self-start text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            See full menu →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {signature.map((dish) => (
            <article
              key={dish.name}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border shadow-card-warm transition-all hover:-translate-y-1 hover:shadow-warm"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={dish.img}
                  alt={dish.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-primary">
                  {dish.tag}
                </span>
                <h3 className="font-display text-xl text-foreground mt-2">{dish.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{dish.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FROM THE MENU */}
      <section className="bg-secondary/30 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-3">
                From the menu
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground text-balance">
                Fresh favourites from the kitchen.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              From midday rice plates to comforting khichuri and sweet finishes, these are some of
              the dishes guests keep coming back for.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuHighlights.map((item) => (
              <article
                key={item.name}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-card-warm"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl text-foreground leading-tight">
                      {item.name}
                    </h3>
                    <span className="whitespace-nowrap font-display text-lg text-primary">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STORY SPLIT */}
      <section className="bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-warm">
            <img
              src={interiorImg}
              alt="Cosy interior of Nanu's Food Factory"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-3">
              Our story
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground text-balance">
              A decade of feeding Dhaka like family.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              What began as a cosy sit-down spot near Bashundhara has grown into one of the city's
              best-loved Bengali kitchens. The cooking still leans on patience, balance and the
              kind of warmth that makes regulars feel at home.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Whether you drop in for a full thali, stop by on a rainy afternoon for khichuri, or
              pick up dessert on the way home, the food is made with the same steady care it has
              always been known for.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-primary hover:underline underline-offset-4"
            >
              Read our story →
            </Link>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-3">
            What guests say
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground text-balance">
            Loved by 950+ diners on Google
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="rounded-2xl bg-card border border-border p-7 shadow-card-warm flex flex-col"
            >
              <Quote className="h-7 w-7 text-saffron mb-4" />
              <blockquote className="text-foreground/85 leading-relaxed flex-1">
                "{r.quote}"
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-border">
                <p className="font-semibold text-foreground text-sm">{r.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{r.meta}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < 4 ? "fill-saffron text-saffron" : "text-saffron"}`}
              />
            ))}
          </div>
          <span>
            <strong className="text-foreground">4.1</strong> · 950 Google reviews
          </span>
        </div>
      </section>

      {/* KHICHURI FEATURE */}
      <section className="bg-charcoal text-cream">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-saffron mb-3">
              Rainy-day favourite
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-balance">
              Achari khichuri with beef, served the comforting way.
            </h2>
            <p className="mt-6 text-lg text-cream/75 leading-relaxed">
              Fragrant khichuri, tender beef kosha, rich gravy and a golden omelette on top. It is
              the sort of plate that turns a simple meal into a proper comfort-food craving.
            </p>
            <a
              href="https://www.foodpanda.com.bd/restaurant/p1ab/nanus-food-factory"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-saffron px-7 py-3.5 text-base font-semibold text-charcoal hover:bg-saffron/90"
            >
              Order tonight
            </a>
          </div>
          <div className="order-1 lg:order-2 aspect-square rounded-3xl overflow-hidden shadow-warm">
            <img
              src={khichuriFeatureImg}
              alt="Achari khichuri topped with omelette and served with beef curry"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA / VISIT */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
        <div className="rounded-3xl bg-spice-gradient text-primary-foreground p-10 md:p-16 shadow-warm relative overflow-hidden">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-saffron/20 blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-balance">
                Hungry? We're just around the corner.
              </h2>
              <p className="mt-5 text-lg text-primary-foreground/85 leading-relaxed">
                Join us for a relaxed meal, swing by for a quick pickup, or have your favourites
                sent over. Free home delivery is available in Bashundhara R/A on call.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="tel:+8801754500400"
                  className="inline-flex items-center gap-2 rounded-full bg-cream text-charcoal px-7 py-3.5 text-base font-semibold hover:bg-cream/90"
                >
                  <Phone className="h-4 w-4" /> Free delivery: 01754-500400
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-cream/40 px-7 py-3.5 text-base font-semibold text-cream hover:bg-cream/10"
                >
                  Get directions
                </Link>
              </div>
            </div>
            <ul className="space-y-5 lg:pl-10 lg:border-l border-cream/15">
              <li className="flex gap-4">
                <MapPin className="h-5 w-5 mt-0.5 text-saffron shrink-0" />
                <div>
                  <p className="font-semibold text-cream">Address</p>
                  <p className="text-cream/75 text-sm mt-0.5">
                    532 Evercare Hospital Rd, Dhaka 1229
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="h-5 w-5 mt-0.5 text-saffron shrink-0" />
                <div>
                  <p className="font-semibold text-cream">Hours</p>
                  <p className="text-cream/75 text-sm mt-0.5">Open daily · Closes 11:00 PM</p>
                </div>
              </li>
              <li className="flex gap-4">
                <UtensilsCrossed className="h-5 w-5 mt-0.5 text-saffron shrink-0" />
                <div>
                  <p className="font-semibold text-cream">Service</p>
                  <p className="text-cream/75 text-sm mt-0.5">
                    Dine-in · Drive-through · Delivery · Reservations
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
