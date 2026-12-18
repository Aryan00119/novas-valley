import { OPPORTUNITY_CARDS } from "@/data/ncmpData";
import { ZONE_IMAGES } from "@/data/ncmpMedia";
import WordReveal from "./WordReveal";

function OpportunityIcon({ type }) {
  const cls = "h-6 w-6 text-[#0F172A]";
  switch (type) {
    case "pin":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 21s-6-5.7-6-11a6 6 0 1 1 12 0c0 5.3-6 11-6 11Z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    case "shield":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "ticket":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.5a1.5 1.5 0 0 0 0 3V15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.5a1.5 1.5 0 0 0 0-3V9Z" />
        </svg>
      );
    case "coins":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <ellipse cx="12" cy="7" rx="7" ry="3" />
          <path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7" />
          <path d="M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
  }
}

export default function NcmpOpportunity() {
  return (
    <section id="opportunity" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro Row */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6" data-aos="fade-up">
            <span className="inline-block rounded-full bg-[#FAF0D4] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#231705] uppercase">
              The Opportunity
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-5xl">
              <WordReveal text="One site. Twenty-one ways to partner." staggerMs={60} />
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              We have the land, the approvals and the plan. We are looking for
              operators, co-investors and brands to build and run the
              attractions with us.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="#master-plan"
                className="rounded-full bg-[#D4A24C] px-6 py-3 text-xs font-extrabold text-[#231705] shadow-sm transition hover:bg-[#B88428]"
              >
                Explore Master Plan →
              </a>
              <span className="text-xs font-bold text-slate-500">
                2027 Phased Opening
              </span>
            </div>
          </div>

          <div
            className="grid grid-cols-2 gap-4 lg:col-span-6"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 p-2">
              <img
                src={ZONE_IMAGES[14]}
                alt="Ropes course and zipline adventure"
                loading="lazy"
                className="h-56 w-full rounded-[22px] object-cover sm:h-64"
              />
            </div>
            <div className="relative mt-6 overflow-hidden rounded-[28px] border border-[#D4A24C] bg-[#FAF0D4]/50 p-2">
              <img
                src={ZONE_IMAGES[16]}
                alt="Event lawn and festivals"
                loading="lazy"
                className="h-56 w-full rounded-[22px] object-cover sm:h-64"
              />
            </div>
          </div>
        </div>

        {/* 5 Feature Bento Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {OPPORTUNITY_CARDS.map((card, idx) => (
            <article
              key={card.id}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="rounded-[28px] border border-slate-200 bg-slate-50/70 p-6 shadow-xs"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4A24C]">
                <OpportunityIcon type={card.icon} />
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-[#0F172A]">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
