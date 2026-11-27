import { ArrowRight } from "lucide-react"


const BadgeText = () => {
  return (
    <div className="text-right text-primary max-w-7xl mx-auto pr-6 flex justify-end gap-3 items-center">

        <span className="relative flex h-3 w-3 items-center justify-center">
            <span className="absolute h-full w-full animate-ping bg-white/30 opacity-75 rounded-full"></span>
            <span className="h-2 w-2 relative rounded-full bg-white/50">

            </span>

        </span>


        <span className="font-sans text-[15px] uppercase">The bank the world needs next</span> <ArrowRight className="text-secondary" width={10}/>
        </div>
  )
}

export default BadgeText



