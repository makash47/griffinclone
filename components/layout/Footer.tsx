import Link from "next/link";

const footerLinks = {
  products: [
    { label: "Pricing", href: "#pricing" },
    { label: "Business bank accounts", href: "#business-bank-accounts" },
    { label: "Client money", href: "#client-money" },
    { label: "Safeguarding", href: "#safeguarding" },
    { label: "Savings accounts", href: "#savings-accounts" },
    { label: "Embedded bank accounts", href: "#embedded-bank-accounts" },
    { label: "Verify", href: "#verify" },
    { label: "Payments", href: "#payments" },
  ],
  company: [
    { label: "About", href: "#about" },
    { label: "Culture", href: "#culture" },
    { label: "Careers", href: "#careers" },
    { label: "Griffin Uncut", href: "#griffin-uncut" },
    { label: "Blog", href: "#blog" },
    { label: "Annual reports", href: "#annual-reports" },
    { label: "Company facts", href: "#company-facts" },
    { label: "Contact us", href: "#contact-us" },
  ],
  policies: [
    { label: "Privacy", href: "#privacy" },
    { label: "Cookies", href: "#cookies" },
    { label: "Sandbox", href: "#sandbox" },
    { label: "Deposit protection", href: "#deposit-protection" },
    { label: "Eligibility", href: "#eligibility" },
    { label: "Complaints", href: "#complaints" },
    { label: "Sustainability", href: "#sustainability" },
    { label: "Anti-bribery and corruption", href: "#anti-bribery" },
  ],
  developers: [
    { label: "Sandbox", href: "#sandbox" },
    { label: "Documentation", href: "#documentation" },
    { label: "Release notes", href: "#release-notes" },
    { label: "Status", href: "#status" },
    { label: "Slack community", href: "#slack" },
  ],
};

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/15 bg-[#0A0A0A] text-primary">
      
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Brand, Regulatory Copy & B Corp Badge */}
          <div className="lg:col-span-4">
            {/* Griffin Logo */}
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/logo.svg"
                alt="Griffin"
                className="h-7 w-auto object-contain"
              />
              
            </Link>

            <div className="mt-6 max-w-xs space-y-4 text-xs leading-relaxed text-primary/55">
              <p>
                Griffin Bank Ltd (&quot;Griffin&quot;) is a company registered
                in England and Wales (No. 10842931).
              </p>
              <p>
                Griffin is authorised by the Prudential Regulation Authority and
                regulated by the Financial Conduct Authority and Prudential
                Regulation Authority. Our firm reference number is 970920.
              </p>
              <p>VAT Reg No: GB 366 0575 83</p>
            </div>

            {/* Certified B Corporation Badge */}
            <div className="mt-8 inline-flex flex-col items-center text-primary">
              <span className="text-[10px] font-semibold tracking-wider">
                Certified
              </span>
              <div className="my-1 flex h-11 w-11 items-center justify-center rounded-full border-2 border-primary text-2xl font-bold">
                B
              </div>
              <span className="w-11 border-t border-primary pt-0.5 text-center text-[8px] font-semibold tracking-wide">
                Corporation
              </span>
            </div>
          </div>

          {/* Right 4 Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {/* PRODUCTS */}
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-widest text-primary">
                PRODUCTS
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-primary/65">
                {footerLinks.products.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COMPANY */}
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-widest text-primary">
                COMPANY
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-primary/65">
                {footerLinks.company.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* POLICIES */}
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-widest text-primary">
                POLICIES
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-primary/65">
                {footerLinks.policies.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* DEVELOPERS & SOCIAL */}
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-widest text-primary">
                DEVELOPERS
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-primary/65">
                {footerLinks.developers.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* SOCIAL */}
              <h3 className="mt-10 font-mono text-xs font-semibold tracking-widest text-primary">
                SOCIAL
              </h3>
              <div className="mt-4 flex items-center gap-3">
                {/* LinkedIn */}
                <Link
                  href="#linkedin"
                  aria-label="LinkedIn"
                  className="flex h-7 w-7 items-center justify-center rounded border border-white/30 text-xs font-bold text-primary/80 transition-colors hover:border-white hover:text-primary"
                >
                  in
                </Link>

                {/* YouTube */}
                <Link
                  href="#youtube"
                  aria-label="YouTube"
                  className="flex h-7 w-8 items-center justify-center rounded-md border border-white/30 text-primary/80 transition-colors hover:border-white hover:text-primary"
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </Link>

                {/* X (Twitter) */}
                <Link
                  href="#x"
                  aria-label="X"
                  className="flex h-7 w-7 items-center justify-center text-primary/80 transition-colors hover:text-primary"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Address Bar */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-6 text-xs text-primary/55 sm:flex-row sm:items-center">
          <p>© 2026 Griffin Bank Ltd</p>
          <p>
            We&apos;re located at 781-2, Salisbury House, 29 Finsbury Circus,
            London, United Kingdom EC2M 5QQ.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;