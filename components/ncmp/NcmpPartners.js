import { OUR_PARTNERS } from "@/data/ncmpData";
import WordReveal from "./WordReveal";

export default function NcmpPartners() {
  return (
    <section id="partners" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center" data-aos="fade-up">
          <span className="inline-block rounded-full bg-[#FAF0D4] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#231705] uppercase">
            Strategic Leadership
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-5xl">
            <WordReveal text="Our Partners" staggerMs={60} />
          </h2>
        </div>

        <div
          className={`mt-10 grid gap-6 ${
            OUR_PARTNERS.length === 1 ? "mx-auto max-w-3xl" : "md:grid-cols-2"
          }`}
        >
          {OUR_PARTNERS.map((partner, idx) => (
            <article
              key={partner.name}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="flex overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 shadow-sm"
            >
              <div className="grid w-full sm:grid-cols-12">
                <div className="relative h-72 bg-black sm:col-span-5 sm:h-full sm:min-h-[300px]">
                  <img
                    src={partner.image}
                    alt={partner.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-7">
                  <h3 className="text-2xl font-black text-[#0F172A]">
                    {partner.name}
                  </h3>
                  <p className="mt-1 text-xs font-extrabold tracking-wide text-[#9E6E1A] uppercase">
                    {partner.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {partner.bio}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
