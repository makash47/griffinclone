import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";

const features = [
  {
    title: "Purpose-built API",
    description: "Using clean JSON over REST",
  },
  {
    title: "Clear documentation",
    description: "Comprehensive API reference and guides",
  },
  {
    title: "Immutable architecture",
    description: "Core banking system based on a durable event log",
  },
  {
    title: "Cloud native",
    description: "Built on scalable, resilient infrastructure",
  },
  {
    title: "Free sandbox",
    description: "Start testing right away—no fees, no sales pitch, no NDAs",
  },
];

const StartCodingSection = () => {
  return (
    <section className="w-full border-y border-white/20">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Column */}
        <div className="flex flex-col justify-center px-6 py-20 md:px-16">
          <h2 className="font-cambon text-4xl text-primary">
            Start coding today
          </h2>

          <div className="mt-10 space-y-6">
            {features.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-300 text-black">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <div>
                  <h3 className="text-base font-medium text-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm text-primary/60">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href="#try-free"
              className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-mono text-xs text-black hover:opacity-90"
            >
              TRY FOR FREE
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="#docs"
              className="rounded-full border border-white/20 px-6 py-3 font-mono text-xs text-primary hover:border-white/50"
            >
              VIEW OUR DOCS
            </Link>
          </div>
        </div>

        {/* Right Column */}
        <div
          className="flex items-center justify-center bg-cover bg-center p-6 md:p-12"
          style={{
            backgroundImage:
              "url('/payment_platforms.webp')",
          }}
        >
          <div className="w-full max-w-md space-y-2.5">
            {/* Card 1: Create Payee */}
            <div className="rounded-lg border border-white/15 bg-neutral-950/95 p-5">
              <p className="border-b border-dashed border-white/15 pb-3 font-mono text-xs text-primary/50">
                // CREATE PAYEE
              </p>

              <p className="mt-3 text-xs text-primary/60">Recipient name:</p>
              <div className="mt-1 flex items-center gap-2.5">
                <span className="text-2xl text-primary">Leeroy Jenkins</span>
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-300 text-black">
                  <Check className="h-3 w-3" />
                </span>
              </div>
            </div>

            {/* Card 2: Request (Static Open) */}
            <div className="rounded-lg border border-white/15 bg-neutral-950/95 p-5">
              <div className="flex items-center justify-between font-mono text-xs text-primary/60">
                <span>// REQUEST</span>
                <Plus className="h-3.5 w-3.5" />
              </div>

              <pre className="mt-4 overflow-x-auto border-t border-dashed border-white/15 pt-4 font-mono text-xs leading-relaxed text-primary/80">
                <code>
                  <span className="text-emerald-300">curl</span>{" "}
                  <span className="text-amber-200">
                    &quot;https://api.griffin.com/v0/legal-persons/$&#123;...&#125;&quot;
                  </span>{" "}
                  \{"\n"}
                  {"  "}-X <span className="text-amber-200">&apos;POST&apos;</span> \{"\n"}
                  {"  "}-H{" "}
                  <span className="text-amber-200">
                    &apos;Content-Type: application/json&apos;
                  </span>{" "}
                  \{"\n"}
                  {"  "}-H{" "}
                  <span className="text-amber-200">
                    &quot;Authorization: GriffinAPIKey $GRIFFIN_API_KEY&quot;
                  </span>{" "}
                  \{"\n"}
                  {"  "}--data &apos;&#123;{"\n"}
                  {"    "}&quot;account-holder&quot;:{" "}
                  <span className="text-emerald-300">&quot;Leeroy Jenkins&quot;</span>,{"\n"}
                  {"    "}&quot;account-number&quot;:{" "}
                  <span className="text-emerald-300">&quot;35890906&quot;</span>,{"\n"}
                  {"    "}&quot;bank-id&quot;:{" "}
                  <span className="text-emerald-300">&quot;000000&quot;</span>
                  {"\n"}
                  {"  "}&#125;&apos;
                </code>
              </pre>
            </div>

            {/* Card 3: Response (Static Collapsed) */}
            <div className="rounded-lg border border-white/15 bg-neutral-950/95 p-5">
              <div className="flex items-center justify-between font-mono text-xs text-primary/60">
                <span>// RESPONSE</span>
                <Plus className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StartCodingSection;