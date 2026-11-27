"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { developersMenu, productsMenu, solutionsMenu } from "./dropdowns/data";

const MobileHeader = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-100 w-full bg-black">
      <div className="flex h-16 items-center justify-between px-4">
        <Image
          src="/logo.svg"
          alt="logo"
          priority
          width={123}
          height={32}
        />

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="p-2 text-white cursor-pointer">
            {/* <button
              type="button"
              className="p-2 text-white cursor-pointer"
            > */}
              {open ? <X size={28} /> : <Menu size={28} />}
            {/* </button> */}
          </SheetTrigger>

          <SheetContent
            side="top"
            className="mt-16 h-[calc(100vh-64px)] w-full border-none bg-black p-0 text-white flex flex-col justify-between"
          >
            <SheetTitle className="sr-only">Mobile Menu</SheetTitle>

            <div className="max-h-[calc(100dvh-210px)] overflow-y-auto px-6 border-t border-b border-white/30 font-cambon">
              <Accordion type="multiple" className="w-full">
                <AccordionItem
                  value="products"
                  className="border-b border-white/30"
                >
                  <AccordionTrigger>PRODUCTS</AccordionTrigger>
                  <AccordionContent>
                    {productsMenu.map((item) => (
                      <div key={item.category} className="space-y-4 mt-2">
                        <div className="flex gap-3 items-center justify-center">
                          <span className="uppercase text-[9px] text-gray-200">
                            {item.category}
                          </span>
                          <div className="border-t border-neutral-700 flex-1" />
                        </div>

                        {item.items.map((product) => {
                          const Icon = product.icon;
                          return (
                            <div
                              key={product.title}
                              onClick={() => setOpen(false)}
                              className="flex gap-4 hover:bg-white/20 p-2 rounded-lg cursor-pointer"
                            >
                              <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg border border-white/20">
                                <Icon className="text-white/70" height={16} />
                              </div>

                              <div className="flex flex-col items-start justify-center">
                                <h1 className="font-sans text-[13px] text-white">
                                  {product.title}
                                </h1>
                                <p className="font-sans text-[10px] text-gray-400">
                                  {product.description}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem
                  value="solutions"
                  className="border-b border-white/30"
                >
                  <AccordionTrigger>SOLUTIONS</AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-2">
                       {
                                  solutionsMenu.map((solution)=>{
                                      const Icon = solution.icon
                                      return <div key={solution.title} className="flex gap-4 hover:bg-white/20 p-2 rounded-lg">
                                          <div className='w-10 h-10 flex items-center justify-center rounded-lg border border-white/20'>
                                              <Icon className='text-white/70' height={16}/>
                                          </div>
                      
                                          <div className='flex flex-col items-start justify-center'>
                                              <h1 className='font-sans text-[13px] text-primary'>{solution.title}</h1>
                                              <p className='font-sans text-[10px] text-primary'>{solution.description}</p>
                                          </div>
                      
                                      </div>
                                  })
                              }
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <div className="border-b border-white/30 py-5 text-sm">
                  PRICING
                </div>

                <AccordionItem
                  value="developers"
                  className="border-b border-white/30"
                >
                  <AccordionTrigger>DEVELOPERS</AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-1">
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
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem
                  value="company"
                  className="border-b border-white/30"
                >
                  <AccordionTrigger>COMPANY</AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-4">
                      <p>About</p>
                      <p>Careers</p>
                      <p>Blog</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem
                  value="resources"
                  className="border-b border-white/30"
                >
                  <AccordionTrigger>RESOURCES</AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-4">
                      <p>Guides</p>
                      <p>Articles</p>
                      <p>Community</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Bottom Buttons */}
            <div className="flex flex-col gap-3 px-6 py-6 bg-black">
              <button className="rounded-full py-2.5 text-sm">
                LOG IN
              </button>
              <button className="rounded-full bg-white py-3 text-black text-sm">
                CONTACT SALES
              </button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default MobileHeader;