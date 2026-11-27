import { MoveRight } from "lucide-react"
import ScrambleText from "../ui/ScrambleText"


const Hero = () => {
  return (
    <>
    <div className="pt-16 text-primary grid grid-cols-1 lg:grid-cols-2 max-w-7xl mx-auto px-6">
      <div className="pt-10 lg:pt-25 pb-10">
        <h1 className="font-cambon text-[50px] lg:text-[72px] text-primary leading-none">
          The bank<br/>you can build on
        </h1>

        <p className="font-sans text-[20px] py-5">
          Embed bank accounts, payments,and all kinds of financial products quickly via our simple API. <span className="text-secondary">Build on regulated infrastructure that's safe, compliant and secure.</span>
        </p>

        <div className="flex gap-5 flex-wrap items-center justify-center md:justify-start">
          <button className="flex gap-2 items-center bg-primary uppercase rounded-full px-5 py-2 text-black/80 font-sans text-sm">
            <ScrambleText text="TRY FOR FREE"/> <MoveRight />
          </button>
          <button className="border border-white/30 rounded-full text-sm px-5 py-2 uppercase">
            <ScrambleText text="CONTACT SALES"/>
          </button>
        </div>

      </div>
      <div>

      </div>

    </div>
    </>
  )
}

export default Hero