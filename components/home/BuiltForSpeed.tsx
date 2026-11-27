import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrambleText from "../ui/ScrambleText";

const cards = [
  {
    title: "Pricing",
    description: "Pay for what you use, scale as you grow. No hidden fees.",
    href: "#pricing",
  },
  {
    title: "Sandbox",
    description:
      "Experiment with real banking infrastructure. No strings attached.",
    href: "#sandbox",
  },
  {
    title: "Documentation",
    description: "Build with clear API references. Find what you need.",
    href: "#documentation",
  },
  {
    title: "Onboarding",
    description: "Learn what's required to go live. Get ready faster.",
    href: "#onboarding",
  },
];

const BuiltForSpeed = () => {
  return (
    <section className="w-full py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-cambon text-4xl text-primary">Built for speed</h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-primary/70">
          We&apos;re here to get you going quickly. Start building today with no
          sales calls, time limits or NDAs.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group flex min-h-[190px] flex-col justify-between rounded-lg border border-white/15 bg-white/[0.02] p-6 transition-colors hover:border-white/40 hover:bg-white/[0.05]"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-normal text-primary">
                  {card.title}
                </h3>
                <ArrowRight className="h-4 w-4 text-primary/70 group-hover:text-primary" />
              </div>

              <p className="text-sm leading-relaxed text-primary/55 group-hover:text-primary/75">
                {card.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center flex-col mt-20">
        <p className="max-w-md text-center text-primary font-cambon text-[40px] leading-[0.9]">Build, launch and scale your financial products on one powerful platform.</p>
        <Link href="#" className="flex items-center gap-3 mt-6 px-5 py-2 bg-primary border-white/20 rounded-full">
        <ScrambleText text="Contact Sales" className="text-sm"/>
        <ArrowRight className="h-4 w-4"/>
        </Link>
      </div>
    </section>
  );
};

export default BuiltForSpeed;