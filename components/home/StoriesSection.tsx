import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrambleText from "../ui/ScrambleText";



interface StoryItem {
  id: string;
  image: string;
  imageAlt: string;
  summary: string;
  logo: string;
  logoAlt: string;
  href: string;
}

const STORIES: StoryItem[] = [
  {
    id: "prosper",
    image: "/Prosper_featured_desktop_6fa6a9228f.jpg",
    imageAlt: "Prosper founder podcast interview",
    summary:
      "Prosper eliminates payment complexity with Griffin's embedded bank accounts",
    logo: "/prosper.svg", 
    logoAlt: "Prosper logo",
    href: "#stories/prosper",
  },
  {
    id: "yonder",
    image: "/Yonder_featured_desktop_2559d79bd4.jpg",
    imageAlt: "Customers using Yonder at a restaurant",
    summary:
      "Yonder boosts spending limits and expands beyond credit cards with Griffin's embedded bank accounts",
    logo: "/yonder.svg",
    logoAlt: "Yonder logo",
    href: "#stories/yonder",
  },
  {
    id: "lettspay",
    image: "/Letts_Pay_featured_desktop_98a9222f9a.jpg",
    imageAlt: "LettsPay leadership interview",
    summary:
      "LettsPay solves regulatory hurdles with Griffin's client money accounts",
    logo: "/lettspay.svg",
    logoAlt: "LettsPay logo",
    href: "#stories/lettspay",
  },
];

const StoriesSection = () => {
  return (
    <section className="w-full border-t border-white/20 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <h2 className="text-primary font-cambon text-[32px] md:text-[40px]">
            Powering the future of finance
          </h2>

          <Link
            href="#stories"
            className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 font-mono text-xs text-primary hover:border-white/50"
          >
            <ScrambleText text="View All Stories"/>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex gap-6 overflow-x-auto md:grid md:grid-cols-3 md:gap-8">
          {STORIES.map((story) => (
            <Link
              key={story.summary}
              href={story.href}
              className="group min-w-[280px] sm:min-w-[320px] md:min-w-0 flex flex-col justify-between hover:bg-white/20 p-3"
            >
              <div>
                <img
                  src={story.image}
                  alt=""
                  className="w-full h-56 object-cover"
                />
                <p className="text-primary/80 text-base mt-5 leading-relaxed group-hover:text-primary">
                  {story.summary}
                </p>
              </div>

              <img
                src={story.logo}
                alt=""
                className="h-5 w-auto object-contain object-left mt-6"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoriesSection;