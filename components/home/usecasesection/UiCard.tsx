"use client";
import { uicardsdata } from "./use-case-data";
type Props = {
    id: string;
}

const UICard = ({ id }: Props) => {
    const card = uicardsdata.find((item) => item.id === id);
    if (!card) return null;
    return (
        <div className="relative w-full overflow-hidden text-white">
            <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-sm tracking-wide">
                        {card.company}
                    </p>
                    <p className="mt-1 font-mono text-xs text-white/40">
                        {card.customer}
                    </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-white/60">
          <span className="text-green-400 text-[16px]">
                        {card.badge}
                    </span>
                </div>

            </div>
            <div className="relative mt-6 overflow-hidden">

                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle,_rgba(255,255,255,0.35)_1px,_transparent_1px)] bg-[length:16px_16px]" />
                <div className="relative z-10">
                    <p className="font-mono text-xs text-white/40">
                        {card.balance.label}
                    </p>
                    <p className="mt-5 text-right font-mono text-4xl tracking-tight">
                        {card.balance.amount}
                    </p>
                </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
                {
                    card.details.map((item) => (
                        <div key={item.label} className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-2.5 flex items-center justify-between">
                            <p className="font-mono text-xs text-white/40">
                                {item.label}
                            </p>
                            <p className="font-mono text-sm">
                                {item.value}
                            </p>
                        </div>
                    ))
                }

            </div>
            <div className="relative mt-5 overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,_rgba(255,255,255,0.35)_1px,_transparent_1px)] bg-[length:16px_16px]" />
                <div className="relative z-10">
                    <p className="font-mono text-xs text-white/40">
                        Recent activity
                    </p>
                    <div className="mt-4 space-y-3">

                        {
                            card.activities.map((item,index) => (
                                <div key={item.name+index} className="flex justify-between font-mono text-xs">
                                    <div>
                                        <p>
                                            {item.name}
                                        </p>
                                        <p className="text-white/40">
                                            {item.type}
                                        </p>
                                    </div>
                                    <p className={item.positive ? "text-green-400" : ""}>
                                        {item.amount}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )

}


export default UICard;