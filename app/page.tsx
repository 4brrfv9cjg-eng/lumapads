"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScroll((window.scrollY / height) * 100);
    };

    window.addEventListener("scroll", updateScroll);
    updateScroll();

    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const categories = [
    {
      name: "Verwarmd",
      text: "Extra comfort voor koude handen tijdens werk, studie en gaming.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Verkoelend",
      text: "Een fris oppervlak voor lange sessies en warme dagen.",
      image:
        "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "RGB",
      text: "Subtiele verlichting voor moderne setups met een strakke uitstraling.",
      image:
        "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Bedrukt",
      text: "Persoonlijke designs en unieke custom prints voor jouw setup.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Vormen",
      text: "Ronde, ovale en ergonomische muismatten voor een zachtere look.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Sale",
      text: "Geselecteerde modellen met tijdelijke korting.",
      image:
        "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=1200&q=80",
      sale: true,
    },
  ];

  const products = [
    {
      name: "ThermoDesk Pro",
      type: "Verwarmd",
      price: "€44,95",
      oldPrice: "€59,95",
    },
    {
      name: "CoolFlow Mat",
      type: "Verkoelend",
      price: "€34,95",
    },
    {
      name: "AuraLine RGB",
      type: "RGB",
      price: "€39,95",
      oldPrice: "€49,95",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f6f3ee] text-[#1f1f1f]">
      {/* NAVBAR */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-black/5 bg-[#f6f3ee]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="text-lg font-semibold tracking-[-0.03em]">
            LumaPads
          </div>

          <nav className="hidden items-center gap-8 text-sm text-[#666] md:flex">
            <a href="#home" className="transition hover:text-black">
              Home
            </a>
            <a href="#categorieen" className="transition hover:text-black">
              Categorieën
            </a>
            <a href="#producten" className="transition hover:text-black">
              Producten
            </a>
            <a href="#korting" className="transition hover:text-black">
              Korting
            </a>
          </nav>

          <a
            href="#producten"
            className="rounded-full bg-[#8b7355] px-5 py-2 text-sm text-white transition hover:bg-[#776247]"
          >
            Shop
          </a>
        </div>

        <div className="h-[3px] bg-black/5">
          <div
            className="h-full bg-gradient-to-r from-[#d8c7b0] via-[#8b7355] to-[#1f1f1f] transition-all duration-150"
            style={{ width: `${scroll}%` }}
          />
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20 text-center"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,115,85,0.16),transparent_46%)]" />
        <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-[#e3d5c4]/40 blur-3xl" />

        <div className="relative z-10">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-[#8b7355]">
            LumaPads
          </p>

          <h1 className="text-6xl font-semibold tracking-[-0.06em] md:text-8xl lg:text-[9rem]">
            Desk comfort,
            <br />
            redesigned.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-[#666] md:text-xl">
            Premium muismatten met een rustige moderne uitstraling. Verwarmd,
            verkoelend, RGB, bedrukt, vormen en sale.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#producten"
              className="rounded-full bg-[#8b7355] px-8 py-4 text-white transition hover:bg-[#776247]"
            >
              Bekijk collectie
            </a>

            <a
              href="#categorieen"
              className="rounded-full border border-[#d6cec2] bg-white px-8 py-4 transition hover:bg-[#f1ece5]"
            >
              Ontdek categorieën
            </a>
          </div>
        </div>
      </section>

      {/* CATEGORIEËN */}
      <section id="categorieen" className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#8b7355]">
              Categorieën
            </p>

            <h2 className="mt-4 text-5xl font-semibold tracking-[-0.04em]">
              Kies jouw stijl.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {categories.map((category) => (
              <div
                key={category.name}
                className={`group overflow-hidden rounded-[2.5rem] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition hover:-translate-y-2 ${
                  category.sale ? "ring-2 ring-red-200" : ""
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={category.image}
                    className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                    alt={category.name}
                  />

                  {category.sale && (
                    <span className="absolute left-5 top-5 rounded-full bg-red-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white">
                      Sale
                    </span>
                  )}
                </div>

                <div className="p-7">
                  <h3 className="text-3xl font-semibold tracking-[-0.03em]">
                    {category.name}
                  </h3>

                  <p className="mt-3 leading-7 text-[#666]">
                    {category.text}
                  </p>

                  <button className="mt-6 rounded-full bg-[#f1ece5] px-5 py-2 text-sm font-medium transition hover:bg-[#e7dfd4]">
                    Bekijk
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTEN */}
      <section id="producten" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#8b7355]">
              Uitgelicht
            </p>

            <h2 className="mt-4 text-5xl font-semibold tracking-[-0.04em]">
              Populaire keuzes.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.name}
                className="rounded-[2.5rem] bg-[#f6f3ee] p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.04)]"
              >
                <p className="text-sm font-medium text-[#8b7355]">
                  {product.type}
                </p>

                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">
                  {product.name}
                </h3>

                <div className="mt-4 flex justify-center gap-2">
                  <p className="font-semibold">{product.price}</p>
                  {product.oldPrice && (
                    <p className="text-[#888] line-through">
                      {product.oldPrice}
                    </p>
                  )}
                </div>

                <button className="mt-7 rounded-full bg-[#1f1f1f] px-6 py-3 text-sm text-white transition hover:bg-[#333]">
                  Toevoegen
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KORTING */}
      <section id="korting" className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[3rem] bg-white p-10 text-center shadow-[0_30px_90px_rgba(0,0,0,0.07)] md:p-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#8b7355]">
            Nieuwsbrief
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-5xl font-semibold tracking-[-0.04em]">
            Ontvang direct 15% korting.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#666]">
            Meld je aan voor kortingen, nieuwe collecties en setup-inspiratie.
            Je ontvangt meteen je kortingscode.
          </p>

          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              placeholder="E-mailadres"
              className="min-w-0 flex-1 rounded-full border border-[#d6cec2] bg-[#f6f3ee] px-5 py-4 outline-none transition focus:border-[#8b7355]"
            />

            <button className="rounded-full bg-[#8b7355] px-7 py-4 font-medium text-white transition hover:bg-[#776247]">
              Claim korting
            </button>
          </div>

          <div className="mt-6 inline-flex rounded-full bg-[#f1ece5] px-5 py-2 text-sm font-medium">
            Code: WELCOME15
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-black/5 bg-white px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-[#666] md:flex-row">
          <p>© 2026 LumaPads. Designed for calmer setups.</p>

          <div className="flex gap-5">
            <a>Verzending</a>
            <a>Retourneren</a>
            <a>Contact</a>
            <a>Privacy</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
{/* update */}