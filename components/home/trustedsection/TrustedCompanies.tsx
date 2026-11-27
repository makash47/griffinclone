import { LogoCell } from "./LogoCell";
import { BOTTOM_ROW_COMPANIES, TOP_ROW_COMPANIES } from "./trusted-data";

export function TrustedCompanies() {
  return (
    <section className="w-full border-y border-white/20">
      <div className="mx-auto max-w-7xl border-x border-white/20 text-secondary">
       
        <div className="grid grid-cols-2 border-b border-dashed border-white/20 lg:grid-cols-6">
          <LogoCell company={TOP_ROW_COMPANIES[0]} />
          <LogoCell company={TOP_ROW_COMPANIES[1]} />

          <div className="order-first col-span-2 flex h-16 items-center justify-center border-b border-dashed border-white/20 text-xs tracking-wider uppercase lg:order-none lg:h-20 lg:border-r lg:border-b-0">
            Trusted By&nbsp;
            <span className="font-bold text-primary">80+ companies</span>
          </div>

          <LogoCell company={TOP_ROW_COMPANIES[2]} />
          <LogoCell company={TOP_ROW_COMPANIES[3]} />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-6">
          {BOTTOM_ROW_COMPANIES.map((company) => (
            <LogoCell key={company.id} company={company} />
          ))}
        </div>
      </div>
    </section>
  );
}