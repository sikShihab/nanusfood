import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import heroImg from "@/assets/nanu-real/meal-tray.jpg";
import { SiteLayout } from "@/components/site-layout";
import { buildPageMeta } from "@/lib/metadata";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: buildPageMeta({
      title: "Menu",
      description:
        "Browse the Nanu's Food Factory menu for khichuri, bhorta, curry, Bangla food favourites, and Bengali meals in Bashundhara, Dhaka.",
      image: heroImg,
    }),
  }),
  component: MenuPage,
});

type MenuItem = {
  name: string;
  price: string;
  desc?: string;
  img?: string;
  tag?: string;
};

type MenuSection = {
  title: string;
  eyebrow: string;
  note?: string;
  items: MenuItem[];
};

const homepageSignatureNames = new Set(["Chicken Alu Curry", "Payesh", "Tomato Bhorta"]);

const foodPhotos = {
  plainRice: "https://images.deliveryhero.io/image/fd-bd/products/3634964.jpg?width=400",
  dailyDeal2: "https://images.deliveryhero.io/image/fd-bd/products/3635000.jpg?width=400",
  dailyDeal1: "https://images.deliveryhero.io/image/fd-bd/products/3634999.jpg?width=400",
  tomatoBhorta: "https://images.deliveryhero.io/image/fd-bd/products/3634979.jpg?width=400",
  begunBhorta: "https://images.deliveryhero.io/image/fd-bd/products/3634974.jpg?width=400",
  chickenAluCurry: "https://images.deliveryhero.io/image/fd-bd/Products/3634949.jpg?width=400",
  achariKhichuriChicken:
    "https://images.deliveryhero.io/image/fd-bd/products/3635004.jpg?width=400",
  achariKhichuriBeefKosha:
    "https://images.deliveryhero.io/image/fd-bd/Products/3634997.jpg?width=400",
  eggBhorta: "https://images.deliveryhero.io/image/fd-bd/products/3634969.jpg?width=400",
  badamBhorta: "https://images.deliveryhero.io/image/fd-bd/Products/3634971.jpg?width=400",
  kochuBhorta: "https://images.deliveryhero.io/image/fd-bd/Products/3634976.jpg?width=400",
  kachaKolaBhorta: "https://images.deliveryhero.io/image/fd-bd/Products/3634977.jpg?width=400",
  bhendiBhorta: "https://images.deliveryhero.io/image/fd-bd/products/3634982.jpg?width=400",
  achariBegun: "https://images.deliveryhero.io/image/fd-bd/products/3634961.jpg?width=400",
  mixedVegetable: "https://images.deliveryhero.io/image/fd-bd/Products/4493342.jpg?width=400",
  plainDal: "https://images.deliveryhero.io/image/fd-bd/products/3634952.jpg?width=400",
  payesh: "https://images.deliveryhero.io/image/fd-bd/products/3634987.jpg?width=400",
} as const;

const sections: MenuSection[] = [
  {
    title: "Popular",
    eyebrow: "Most ordered right now",
    items: [
      {
        name: "Plain Rice",
        price: "Tk 70",
        desc: "Freshly steamed rice, simple and comforting the way it should be.",
        img: foodPhotos.plainRice,
      },
      {
        name: "Daily Deal 2",
        price: "Tk 280",
        desc: "A full rice plate with beef kosha, potato, dal, bhorta, omelette and salad.",
        img: foodPhotos.dailyDeal2,
      },
      {
        name: "Daily Deal 1",
        price: "Tk 260",
        desc: "An everyday favourite with rice, chicken alu curry, dal, bhorta, omelette and salad.",
        img: foodPhotos.dailyDeal1,
      },
      {
        name: "Tomato Bhorta",
        price: "Tk 50",
        desc: "Tangy tomato bhorta mashed with onion, chili and mustard oil.",
        img: foodPhotos.tomatoBhorta,
      },
      {
        name: "Begun Bhorta",
        price: "Tk 50",
        desc: "Soft, smoky begun bhorta with onion, chili and mustard oil.",
        img: foodPhotos.begunBhorta,
      },
      {
        name: "Chicken Alu Curry",
        price: "Tk 260",
        desc: "Chicken and potato in a familiar home-style gravy with gentle spice.",
        img: foodPhotos.chickenAluCurry,
      },
    ],
  },
  {
    title: "Foodpanda Special",
    eyebrow: "Featured online",
    items: [
      {
        name: "Achari Khichuri with Chicken Alu Curry & Egg Omelette",
        price: "Tk 320",
        desc: "A fragrant achari khichuri plate with chicken alu curry and omelette.",
        img: foodPhotos.achariKhichuriChicken,
      },
    ],
  },
  {
    title: "Bhorta & Bhaji",
    eyebrow: "Mashed and home-style sides",
    items: [
      {
        name: "Dal Bhorta",
        price: "Tk 40",
        desc: "Comforting dal bhorta mashed with onion, chili and mustard oil.",
      },
      {
        name: "Egg Bhorta",
        price: "Tk 50",
        desc: "Egg bhorta with onion, chili and mustard oil in every bite.",
        img: foodPhotos.eggBhorta,
      },
      {
        name: "Badam Bhorta",
        price: "Tk 60",
        desc: "Nutty badam bhorta with a gentle heat and mustard-oil finish.",
        img: foodPhotos.badamBhorta,
      },
      {
        name: "Begun Bhorta",
        price: "Tk 50",
        desc: "Smoky begun bhorta, soft and full of that familiar village-style flavour.",
        img: foodPhotos.begunBhorta,
        tag: "Popular",
      },
      {
        name: "Kochu Bhorta",
        price: "Tk 40",
        desc: "Kochu bhorta mixed with onion, chili and mustard oil.",
        img: foodPhotos.kochuBhorta,
      },
      {
        name: "Kacha Kola Bhorta",
        price: "Tk 40",
        desc: "Green banana bhorta with a simple, satisfying mustard-oil kick.",
        img: foodPhotos.kachaKolaBhorta,
      },
      {
        name: "Tomato Bhorta",
        price: "Tk 50",
        desc: "Bright, juicy tomato bhorta finished with onion, chili and mustard oil.",
        img: foodPhotos.tomatoBhorta,
        tag: "Popular",
      },
      {
        name: "Alu Bhorta",
        price: "Tk 40",
        desc: "Soft alu bhorta, mashed the classic way with onion, chili and mustard oil.",
      },
      {
        name: "Bhendi Bhorta",
        price: "Tk 40",
        desc: "Bhendi bhorta with onion, chili and a light mustard-oil finish.",
        img: foodPhotos.bhendiBhorta,
      },
    ],
  },
  {
    title: "Vegetable",
    eyebrow: "Everyday favourites",
    items: [
      {
        name: "Achari Begun",
        price: "Tk 70",
        desc: "Brinjal cooked with spice and achari masala for a tangy, savoury side.",
        img: foodPhotos.achariBegun,
      },
      {
        name: "Mixed Vegetable",
        price: "Tk 60",
        desc: "Seasonal vegetables cooked gently with chili and everyday spices.",
        img: foodPhotos.mixedVegetable,
      },
    ],
  },
  {
    title: "Curry",
    eyebrow: "Rich gravies",
    items: [
      {
        name: "Chicken Alu Curry",
        price: "Tk 260",
        desc: "Chicken and potato in a comforting curry that feels straight from the family table.",
        img: foodPhotos.chickenAluCurry,
        tag: "Popular",
      },
      {
        name: "Plain Dal",
        price: "Tk 40",
        desc: "Light, familiar dal made with onion, chili and everyday tempering.",
        img: foodPhotos.plainDal,
      },
    ],
  },
  {
    title: "Rice",
    eyebrow: "Staples and khichuri",
    items: [
      {
        name: "Plain Rice",
        price: "Tk 70",
        desc: "Freshly steamed rice that pairs with everything on the table.",
        img: foodPhotos.plainRice,
        tag: "Popular",
      },
      {
        name: "Achari Khichuri with Chicken - Half",
        price: "Tk 190",
        desc: "A smaller achari khichuri plate served with chicken curry and omelette.",
        img: foodPhotos.achariKhichuriChicken,
      },
      {
        name: "Achari Khichuri with Beef Kosha - Half",
        price: "Tk 250",
        desc: "A smaller achari khichuri plate served with beef kosha and omelette.",
        img: foodPhotos.achariKhichuriBeefKosha,
      },
    ],
  },
  {
    title: "Set Menu",
    eyebrow: "Meals and combos",
    items: [
      {
        name: "Achari Khichuri with Beef Kosha & Egg Omelette",
        price: "Tk 330",
        desc: "Spiced rice dish with tender beef curry & a fluffy egg omelette",
        img: foodPhotos.achariKhichuriBeefKosha,
      },
      {
        name: "Daily Deal 1",
        price: "Tk 260",
        desc: "A complete meal with rice, chicken alu curry, dal, bhorta, omelette and salad.",
        img: foodPhotos.dailyDeal1,
        tag: "Popular",
      },
      {
        name: "Daily Deal 2",
        price: "Tk 280",
        desc: "A filling plate with rice, beef kosha, dal, bhorta, omelette and salad.",
        img: foodPhotos.dailyDeal2,
        tag: "Popular",
      },
      {
        name: "Student Meal",
        price: "Tk 190",
        desc: "A budget-friendly plate with rice, egg alu curry, three bhortas, dal and salad.",
      },
    ],
  },
  {
    title: "Dessert",
    eyebrow: "Sweet finish",
    items: [
      {
        name: "Payesh",
        price: "Tk 70",
        desc: "Slow-simmered payesh with milk, rice and a soft touch of cardamom.",
        img: foodPhotos.payesh,
      },
    ],
  },
]
  .map((section) => ({
    ...section,
    items: section.items.filter((item) => !homepageSignatureNames.has(item.name)),
  }))
  .filter((section) => section.items.length > 0);

function MenuPage() {
  return (
    <SiteLayout>
      <section className="bg-warm-gradient">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 text-center md:px-8 md:pb-16 md:pt-24">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Our menu
          </p>
          <h1 className="font-display text-5xl font-semibold text-foreground text-balance md:text-6xl">
            Homely favourites,
            <br className="hidden sm:block" /> from bhorta to khichuri.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg text-muted-foreground">
            From rice plates and bhorta to curry, khichuri and dessert, this is the food people come
            back for. Free home delivery is available in Bashundhara R/A on call at 01754-500400.
          </p>
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            If you're searching for khichuri in Bashundhara or Bangla food in Bashundhara, this menu
            is the best place to start.
          </p>
          <a
            href="tel:+8801754500400"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-warm transition-transform hover:scale-[1.02]"
          >
            <Phone className="h-4 w-4" />
            Call for delivery
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 md:px-8 md:py-20">
        {sections.map((section) => (
          <section key={section.title}>
            <div className="mb-8 flex flex-col gap-3 border-b border-border pb-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                  {section.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-foreground md:text-4xl">
                  {section.title}
                </h2>
              </div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                {section.items.length} items
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {section.items.map((item) => (
                <article
                  key={`${section.title}-${item.name}`}
                  className={`rounded-2xl border border-border bg-card shadow-card-warm ${
                    item.img ? "overflow-hidden p-0" : "p-5"
                  }`}
                >
                  <div
                    className={
                      item.img
                        ? "flex flex-col sm:flex-row"
                        : "flex items-start justify-between gap-4"
                    }
                  >
                    {item.img && (
                      <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-muted sm:w-44">
                        <img
                          src={item.img}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    <div
                      className={
                        item.img ? "flex flex-1 items-start justify-between gap-4 p-5" : ""
                      }
                    >
                      <div className="min-w-0">
                        {item.tag && (
                          <span className="mb-3 inline-flex rounded-full bg-saffron/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary">
                            {item.tag}
                          </span>
                        )}
                        <h3 className="font-display text-xl leading-tight text-foreground">
                          {item.name}
                        </h3>
                        {item.desc && (
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {item.desc}
                          </p>
                        )}
                      </div>
                      <span className="whitespace-nowrap font-display text-lg font-semibold text-primary">
                        {item.price}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {section.note && <p className="mt-4 text-sm text-muted-foreground">{section.note}</p>}
          </section>
        ))}
      </div>
    </SiteLayout>
  );
}
