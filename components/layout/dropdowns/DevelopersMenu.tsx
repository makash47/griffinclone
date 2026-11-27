import { developersMenu } from "./data"

const DevelopersMenu = () => {
    return (
        <div className="absolute top-full left-0 z-50 bg-black/70 border border-white/30 p-3 rounded-lg w-[300px] transition-all duration-300 ease-out">
            {
                developersMenu.map((developer) => {
                    const Icon = developer.icon
                    return <div key={developer.title} className='flex gap-4 hover:bg-white/20 p-2 rounded-lg'>
                        <div className='w-10 h-10 flex items-center justify-center rounded-lg border border-white/20'>
                            {<Icon className='text-white/70' height={16} />}

                        </div>

                        <div className='flex flex-col items-start justify-center'>
                            <h1 className='font-sans text-[13px] text-primary'>{developer.title}</h1>
                            <p className='font-sans text-[10px] text-primary'>{developer.description}</p>
                        </div>
                    </div>
                })

            }
        </div>
    )
}

export default DevelopersMenu