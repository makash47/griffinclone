import { companyMenu } from "./data"

const CompanyMenu = () => {
  return (
    <div className="absolute top-full left-0 z-50 bg-black/70 border border-white/30 p-3 rounded-lg w-[200px] transition-all duration-300 ease-out">
        {
            companyMenu.map((company)=>(
                <div key={company.title} className='flex gap-4 hover:bg-white/20 p-2 rounded-lg'>
                    <h1 className='font-sans text-[13px] text-primary'>{company.title}</h1>
                </div>
            ))
        }
    </div>
  )
}

export default CompanyMenu