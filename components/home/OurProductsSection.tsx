import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  Building2,
  Eye,
  Scan,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

const leftSection = [
  {
    category: "Platform banking",
    items: [
      {
        title: "Embedded bank accounts",
        description: "Bank accounts to power any product",
        href: "#embedded-bank-accounts",
        icon: Scan,
      },
      {
        title: "Savings accounts",
        description: "Interest-bearing accounts for your customers",
        href: "#savings-accounts",
        icon: TrendingUp,
      },
      {
        title: "Safeguarding accounts",
        description: "Ringfenced accounts for EMIs and PIs",
        href: "#safeguarding-accounts",
        icon: ShieldCheck,
      },
      {
        title: "Client money accounts",
        description: "CASS and CMP compliant accounts",
        href: "#client-money-accounts",
        icon: Users,
      },
    ],
  },
];

const rightSection = [
  {
    category: "Business banking",
    items: [
      {
        title: "Business bank accounts",
        description: "Your own operational account, access via API or our app",
        href: "#business-bank-accounts",
        icon: Building2,
      },
    ],
  },
  {
    category: "Onboarding",
    items: [
      {
        title: "Verify",
        description: "Automated customer onboarding and KYC",
        href: "#verify",
        icon: Eye,
      },
    ],
  },
  {
    category: "Payments",
    items: [
      {
        title: "Payments",
        description: "API-enabled payment options",
        href: "#payments",
        icon: ArrowLeftRight,
      },
    ],
  },
];

const OurProductsSection = () => {
  return (
    <section className="w-full border-y border-white/20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-primary font-cambon mb-12 text-[40px]">
          Our products
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-12">
          <div>
            {leftSection.map((cat) => (
              <div key={cat.category}>
                <h3 className="text-primary text-2xl mb-4">{cat.category}</h3>

                <div>
                  {cat.items.map((item, idx) => {
                    const Icon = item.icon;
                    const isLast = idx === cat.items.length - 1;

                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        className={`group flex items-center justify-between gap-4 px-3 -mx-3 py-5 transition-all duration-200 hover:bg-white/[0.05] ${
                          !isLast
                            ? "border-b border-dashed border-white/15 hover:border-transparent"
                            : ""
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-white/[0.02] text-primary/80 transition-colors group-hover:border-white/30 group-hover:bg-white/[0.06] group-hover:text-primary">
                            <Icon className="h-5 w-5 stroke-[1.6]" />
                          </div>

                          <div>
                            <h4 className="text-primary font-medium text-base">
                              {item.title}
                            </h4>
                            <p className="text-primary/55 text-sm mt-0.5 transition-colors group-hover:text-primary/75">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <ArrowRight className="h-4 w-4 shrink-0 text-primary opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col">
            {rightSection.map((cat, catIdx) => {
              const isLastCat = catIdx === rightSection.length - 1;

              return (
                <div
                  key={cat.category}
                  className={`${catIdx !== 0 ? "pt-7" : ""} ${
                    !isLastCat ? "border-b border-white/15 pb-3" : ""
                  }`}
                >
                  <h3 className="text-primary text-2xl mb-2">{cat.category}</h3>

                  <div>
                    {cat.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="group flex items-center justify-between gap-4  px-3 -mx-3 py-4 transition-all duration-200 hover:bg-white/[0.05]"
                        >
                          <div className="flex items-center gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.02] text-primary/80 transition-colors group-hover:border-white/30 group-hover:bg-white/[0.06] group-hover:text-primary">
                              <Icon className="h-5 w-5 stroke-[1.6]" />
                            </div>

                            <div>
                              <h4 className="text-primary font-medium text-base">
                                {item.title}
                              </h4>
                              <p className="text-primary/55 text-sm mt-0.5 transition-colors group-hover:text-primary/75">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <ArrowRight className="h-4 w-4 shrink-0 text-primary opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurProductsSection;