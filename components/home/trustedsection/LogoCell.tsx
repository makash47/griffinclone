
import Link from "next/link";
import { CompanyItem } from "./trusted-data";
import Image from "next/image";
import { Quote } from "lucide-react";

export function LogoCell({ company }: { company: CompanyItem }) {
  return (
    <Link
      href={company.href}
      className="group relative flex h-20 min-w-0 items-center justify-center border-r border-b border-dashed border-white/20 px-3 transition-colors duration-300 hover:bg-white/[0.02] lg:border-b-0"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(234,229,220,0.14)_0%,transparent_70%)]" />

      <div className="relative h-6 w-24 sm:h-7 sm:w-32 transition-all duration-300 group-hover:-translate-y-2 group-hover:opacity-0">
        <Image
          src={company.logoSrc}
          alt={company.name}
          fill
          className="object-contain opacity-70"
        />
      </div>

      <div className="absolute flex translate-y-2 items-center justify-center rounded-full border border-white/20 px-3 py-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-white/10">
        <span className="whitespace-nowrap text-xs sm:text-sm text-primary">
          {company.hoverLabel}
        </span>
      </div>

      <div className="pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 z-50 hidden w-80 -translate-x-1/2 flex-col gap-4 rounded-xl border border-white/15 bg-[#141413] p-5 opacity-0 shadow-2xl transition-all duration-300 group-hover:opacity-100 sm:flex">
        <Quote size={28} className="text-primary" />
        <p className="font-sans text-[16px] leading-relaxed text-primary">
          {company.ceoQuote}
        </p>

        <div className="flex items-center justify-between gap-4 pt-3">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-primary">
              {company.ceoName}
            </span>
            <h3 className="text-xs text-secondary">{company.ceoRole}</h3>
            <h4 className="text-xs text-secondary">{company.name}</h4>
          </div>
          <Image
            src="/Nick_Perrett_fd9791a609.png"
            alt={company.ceoName}
            width={60}
            height={60}
            className="h-14 w-14 shrink-0 rounded-md object-cover"
          />
        </div>
      </div>
    </Link>
  );
}