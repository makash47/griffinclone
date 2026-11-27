import React from 'react'
import { productsMenu } from './data'

const ProductsMenu = () => {
    return (
        <>
            <div className='absolute top-full left-0 z-50 bg-black/70 border border-white/30 p-3 rounded-lg w-[300px] transition-all duration-300 ease-out'>
                {
                    productsMenu.map((item) => (
                        <div key={item.category} className='space-y-4 mt-2'>
                            <div className='flex gap-3 items-center justify-center'>
                                <span className='uppercase text-[9px] text-gray-200'>{item.category}</span>
                                <div className='border-t border-neutral-700 flex-1'></div>

                            </div>

                            {
                                item.items.map((product) => {
                                    const Icon = product.icon;
                                    return <div key={product.title} className='flex gap-4 hover:bg-white/20 p-2 rounded-lg'>
                                        <div className='w-10 h-10 flex items-center justify-center rounded-lg border border-white/20'>
                                            {<Icon className='text-white/70' height={16} />}

                                        </div>

                                        <div className='flex flex-col items-start justify-center'>
                                            <h1 className='font-sans text-[13px] text-primary'>{product.title}</h1>
                                            <p className='font-sans text-[10px] text-primary'>{product.description}</p>
                                        </div>
                                    </div>
                                })
                            }
                        </div>
                    ))
                }
            </div>
        </>
    )
}

export default ProductsMenu