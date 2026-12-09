"use client";

import Image from "next/image";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { ConfiguratorProduct, ProductCategory, configuratorProducts } from "@/content/configurator";

const STORAGE_KEY = "sylva-auris-terrarium-v1";
const COUNT_EVENT = "sylva-terrarium-count";
type SubmissionState = "idle" | "sending" | "success" | "error";
interface SavedConfiguration { selectedIds: string[]; requests: string }
interface ConfiguratorStage extends ConfiguratorProduct { textSide: "left" | "right"; imageFocus: "left" | "right" }
type ActiveSection = ProductCategory | "terrarium";


const stageOrder = [
  // GLASS
  "bowl",
  "jar",
  "dome",

  // GRAVEL LAYER
  "crushed-lava",
  "leca",
  "pumice",
  "gravel",

  // DRIFTWOOD
  "manzanita",
  "mopani",
  "malaysian",
  "red-moor",
  "spider",
  "bonsai",

  // ROCKS
  "seiryu",
  "ohko",
  "river",
  "lava",
  "frodo",

  // DETAILING
  "leaf",
  "bark",
  "twigs",

] as const;



const stagePresentation: Record<
  (typeof stageOrder)[number],
  Pick<ConfiguratorStage, "textSide" | "imageFocus">
> = {
  bowl: { textSide: "right", imageFocus: "left" },
  jar: { textSide: "left", imageFocus: "right" },
  dome: { textSide: "right", imageFocus: "left" },

  leca: { textSide: "right", imageFocus: "left" },
  "crushed-lava": { textSide: "left", imageFocus: "right" },
  gravel: { textSide: "right", imageFocus: "left" },
  pumice: { textSide: "left", imageFocus: "right" },

  manzanita: { textSide: "left", imageFocus: "right" },
  mopani: { textSide: "right", imageFocus: "left" },
  malaysian: { textSide: "left", imageFocus: "right" },
  "red-moor": { textSide: "right", imageFocus: "left" },
  spider: { textSide: "left", imageFocus: "right" },
  bonsai: { textSide: "right", imageFocus: "left" },

  seiryu: { textSide: "left", imageFocus: "right" },
  ohko: { textSide: "right", imageFocus: "left" },
  river: { textSide: "left", imageFocus: "right" },
  lava: { textSide: "right", imageFocus: "left" },
  frodo: { textSide: "left", imageFocus: "right" },

  twigs: { textSide: "right", imageFocus: "left" },
  leaf: { textSide: "right", imageFocus: "left" },
  bark: { textSide: "left", imageFocus: "right" },
};


const stages: ConfiguratorStage[] = stageOrder.map((id) => {
  const product = configuratorProducts.find((item) => item.id === id);
  if (!product) throw new Error(`Configurator stage "${id}" is missing product data.`);
  return { ...product, ...stagePresentation[id] };
});

const categoryLabels: Record<ProductCategory, string> = {
  glass: "Glass",
  gravel: "Gravel",
  driftwood: "Driftwood",
  rocks: "Rocks",
  detailing: "Detailing",
};
function readConfiguration(): SavedConfiguration {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { selectedIds: [], requests: "" };
    const parsed = JSON.parse(saved) as Partial<SavedConfiguration>;
    return {
      selectedIds: Array.isArray(parsed.selectedIds) ? parsed.selectedIds.filter((id): id is string => typeof id === "string" && configuratorProducts.some((product) => product.id === id)) : [],
      requests: typeof parsed.requests === "string" ? parsed.requests.slice(0, 3000) : "",
    };
  } catch { return { selectedIds: [], requests: "" }; }
}

export function ConfiguratorPage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [requests, setRequests] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ActiveSection>("glass");
  const [submission, setSubmission] = useState<SubmissionState>("idle");
  const [error, setError] = useState("");
  const [website, setWebsite] = useState("");

  useEffect(() => {
    const saved = readConfiguration();
    // Browser storage is unavailable during server rendering; restore it after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedIds(saved.selectedIds);
    setRequests(saved.requests);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ selectedIds, requests }));
    window.dispatchEvent(new CustomEvent(COUNT_EVENT, { detail: selectedIds.length }));
  }, [selectedIds, requests, hydrated]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("sylva-terrarium-category", { detail: activeCategory }));
  }, [activeCategory]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-category]"));
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      const category = current?.target instanceof HTMLElement ? current.target.dataset.category : undefined;
      if (
        category === "glass" ||
        category === "gravel" ||
        category === "driftwood" ||
        category === "rocks" ||
        category === "detailing" ||
        category === "terrarium"
      ) {
        setActiveCategory(category);
      }
    }, { rootMargin: "-44% 0px -44% 0px", threshold: [0, 0.25, 0.5] });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const selectedProducts = useMemo(() => configuratorProducts.filter((product) => selectedIds.includes(product.id)), [selectedIds]);

  function toggleProduct(product: ConfiguratorProduct) {
    setSubmission("idle");
    setSelectedIds((current) => {
      if (current.includes(product.id)) return current.filter((id) => id !== product.id);
      if (product.category === "glass") return [...current.filter((id) => !configuratorProducts.some((item) => item.id === id && item.category === "glass")), product.id];
      return [...current, product.id];
    });
  }

  function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedProducts.length) return;

    const categoryItems = (category: string) =>
      selectedProducts
        .filter((product) => product.category === category)
        .map((product) => `- ${product.name}`)
        .join("\n") || "None selected";

    const subject = "Terrarium Customisation Enquiry | Sylva Auris";

    const body = `
Hello Sylva Auris,

I would like to enquire about the following terrarium composition.

SELECTED ITEMS

Glass:
${categoryItems("glass")}

Gravel:
${categoryItems("gravel")}

Driftwood:
${categoryItems("driftwood")}

Rocks:
${categoryItems("rocks")}

Detailing:
${categoryItems("detailing")}

ADDITIONAL REQUESTS:
${requests.trim() || "None"}

Thank you.
`;

    const mailto = `mailto:contact@sylvaauris.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  return (
    <div className="w-full bg-pitch-black">
      <section id="configurator-hero" className="config-hero">
        <Image src="/images/Hero.png" alt="A sculptural root form within a dark forest setting" fill priority sizes="100vw" className="config-stage-image config-hero-image" />
        <div className="config-hero-shade" />
        <div className="config-hero-copy">
          <p className="config-eyebrow">The Sylva Auris Atelier</p>
          <h1 className="config-display-title">Create Your<br />Own Forest.</h1>
          <p className="config-lede">Build a terrarium around your vision. Select the elements that bring your miniature landscape to life.</p>
          <a href="#glass" className="config-start-link">Begin the composition <span aria-hidden="true">↓</span></a>
        </div>
      </section>


      <div className="config-journey">
        {stages.map((product, index) => (
          <section
            key={product.id}
            id={
              index === 0 || stages[index - 1]?.category !== product.category
                ? product.category
                : product.id
            }
            data-category={product.category}
            className={`config-stage config-stage-${product.textSide} config-focus-${product.imageFocus} scroll-mt-28`}
          >
            <picture className="config-stage-visual">
              <source
                media="(max-width: 767px)"
                srcSet={product.cartImage}
              />
              <Image
                src={product.image}
                alt={`${product.name}, ${product.category === "glass" ? "glass vessel" : product.category}`}
                fill
                sizes="100vw"
                className="config-stage-image"
              />
            </picture>

            <div className="config-stage-shade" />

            <div className="config-stage-copy" key={`copy-${product.id}`}>
              <p className="config-eyebrow">
                {categoryLabels[product.category]}{" "}
                <span aria-hidden="true">/</span>{" "}
                {String(index + 1).padStart(2, "0")} — {stages.length}
              </p>

              <h2 className="config-stage-title">{product.name}</h2>

              <p className="config-stage-description">
                {product.description}
              </p>

              <button
                type="button"
                onClick={() => toggleProduct(product)}
                aria-pressed={selectedIds.includes(product.id)}
                className={`config-stage-action ${selectedIds.includes(product.id) ? "is-selected" : ""}`}
              >
                {selectedIds.includes(product.id) ? (
                  <><span aria-hidden="true">−</span> Remove</>
                ) : (
                  <><span aria-hidden="true">+</span> Add</>
                )}
              </button>
            </div>
          </section>
        ))}
      </div>


      <section id="selected-terrarium" data-category="terrarium" className="config-selected scroll-mt-20">
        <div className="config-selected-inner">
          <div className="max-w-2xl">
            <p className="config-eyebrow">Your composition</p>
            <h2 className="config-cart-title">Your Terrarium</h2>
          </div>
          {selectedProducts.length ? <ul className="config-cart-list">
            {selectedProducts.map((product) => <li key={product.id} className="config-cart-item">
              <div className="config-cart-thumb"><Image src={product.cartImage} alt="" fill sizes="80px" /></div>
              <div className="min-w-0 flex-1"><p className="config-cart-name">{product.name}</p><p className="config-cart-category">{categoryLabels[product.category]}</p></div>
              <button type="button" onClick={() => toggleProduct(product)} className="config-remove">Remove</button>
            </li>)}
          </ul> : <div className="config-cart-empty"><p className="config-empty-title">Your composition begins here.</p><p>Select a vessel, driftwood or stone to begin.</p></div>}

          <div className="config-requests">
            <label htmlFor="custom-requests" className="config-request-label">Additional requests</label>
            <textarea id="custom-requests" value={requests} onChange={(event) => setRequests(event.target.value.slice(0, 3000))} maxLength={3000} rows={4} placeholder="Specific plants, mosses, layout preferences or anything else you'd like us to consider..." className="config-textarea" />
          </div>

          <div className="config-submit">
            <form onSubmit={submitEnquiry}>
              <label className="config-honeypot" aria-hidden="true">Leave this field empty<input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></label>
              <button
                type="submit"
                disabled={!selectedProducts.length}
                className="config-submit-button"
              >
                Send Enquiry
              </button>
              {submission === "success" && <div role="status" className="mt-6"><p className="font-serif text-2xl text-ivory">Your enquiry has been received.</p><p className="mt-2 text-sm text-muted-grey">Our team will review your selections and get in touch.</p></div>}
              {submission === "error" && <p role="alert" className="mt-5 text-sm text-[#d7a69c]">{error}</p>}
            </form>
          </div>
        </div>
      </section>


      <section className="bg-black px-5 py-20 sm:py-28" aria-labelledby="config-process-title">
        <div className="text-center">
          <div className="mx-auto max-w-3xl">

            <p className="text-xs uppercase tracking-[0.3em] text-[#B99868]">
              From design to collection
            </p>

            <h2
              id="config-process-title"
              className="mt-4 font-serif text-4xl font-normal text-[#EAE4D8] sm:text-5xl"
            >
              How It Works
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-7 text-[#A8A89C]">
              Every composition is reviewed and prepared individually.
              Here's what to expect after submitting your design.
            </p>

            <ol className="mt-12">
              {[
                {
                  number: "01",
                  title: "Submit Your Composition",
                  description:
                    "Choose your preferred materials, build your composition and include any additional requests before submitting your design enquiry.",
                },
                {
                  number: "02",
                  title: "Design Review & Quotation",
                  description:
                    "We will review your design and contact you with material availability, estimated price and preparation time.",
                },
                {
                  number: "03",
                  title: "Confirm Your Order",
                  description:
                    "Review the proposed details and confirm if you wish to proceed.",
                },
                // {
                //   number: "04",
                //   title: "Advance Payment",
                //   description:
                //     "Complete the required advance payment within 24 hours of receiving the QR code. Reply to the same email with your payment receipt for verification.",
                // },
                // {
                //   number: "05",
                //   title: "Order Confirmation & Preparation",
                //   description:
                //     "Once your payment is verified, you'll receive an order confirmation. Our team will begin preparing your terrarium and keep you updated on its progress.",
                // },
                {
                  number: "04",
                  title: "Pickup at Sylva Auris",
                  description:
                    "You'll be notified when your terrarium is ready for collection. All orders must be picked up in person from Sylva Auris at Soans Farm, Moodbidri.",
                },
              ].map((step) => (
                <li
                  key={step.number}
                  className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-2 border-b border-[#B99868]/20 py-7 sm:grid-cols-[2rem_minmax(0,1fr)] sm:gap-3"
                >
                  <span className="pt-0.5 font-serif text-lg text-[#B99868]">
                    
                  </span>

                  <div>
                    <h3 className="pt-0.5 font-serif text-lg text-[#B99868]">
                      {step.number}
                    </h3>
                    <h3 className="font-serif text-xl font-normal text-[#EAE4D8] sm:text-2xl">
                      {step.title}
                    </h3>

                    <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-7 text-[#A8A89C]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-8 border-l border-[#B99868] pl-4 text-sm leading-7 text-[#B99868]">
              Please note: We currently offer in-person collection only.
              Online delivery and shipping are not available.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
