"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import ProductsMenu from "./dropdowns/ProductsMenu";
import SolutionsMenu from "./dropdowns/SolutionsMenu";
import DevelopersMenu from "./dropdowns/DevelopersMenu";
import CompanyMenu from "./dropdowns/CompanyMenu";
import ResourcesMenu from "./dropdowns/ResourcesMenu";
import ScrambleText from "../ui/ScrambleText";


const DesktopHeader = () => {
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<string|null>(null);


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])


  return (
    <header className="fixed top-0 left-0 z-50 w-full transition-all duration-300">
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-500 
        ${scrolled ? "max-w-3xl mt-4 rounded-full bg-black/30 backdrop-blur-md shadow-lg px-4 py-2" : "max-w-7xl h-16 px-6"}`}>

        {/* Logo */}
        <div
          className={`transition-all duration-500 overflow-hidden
      ${scrolled ? "w-0 opacity-0" : "w-[123px] opacity-100"}`}>
          <Image
            src="/logo.svg"
            alt="logo"
            width={123}
            height={32}
          />

        </div>

        {/* Navigation */}

        <nav
          className="flex items-center gap-1 font-sans text-[12px] tracking-wide text-white">
          <div className="relative py-2"
            onMouseEnter={() => setOpenMenu("products")}
            onMouseLeave={() => setOpenMenu(null)}>

            <Link href="/products" className="hover:bg-white/20 px-3 py-1.5 rounded-full">
              PRODUCTS
            </Link>
            {
              openMenu === "products" && (
                <ProductsMenu />
              )
            }
          </div>

          <div className="relative py-2" 
          onMouseEnter={()=>setOpenMenu("solutions")}
          onMouseLeave={()=>setOpenMenu(null)}>
             <Link href="/solutions" className="hover:bg-white/20 px-3 py-1.5 rounded-full">SOLUTIONS</Link>

             {
              openMenu==="solutions"&&(
                <SolutionsMenu/>
              )
             }
          </div>
         
         <div className="hover:bg-white/20 px-3 py-1.5 rounded-full">
          <Link href="/pricing">PRICING</Link>

         </div>
          
          <div className="relative py-2" 
          onMouseEnter={()=>setOpenMenu("developers")}
          onMouseLeave={()=>setOpenMenu(null)}>
             <Link href="/developers" className="hover:bg-white/20 px-3 py-1.5 rounded-full">DEVELOPERS</Link>

             {
              openMenu==="developers"&&(
                <DevelopersMenu/>
              )
             }
          </div>
           <div className="relative py-2" 
          onMouseEnter={()=>setOpenMenu("company")}
          onMouseLeave={()=>setOpenMenu(null)}>
             <Link href="/developers" className="hover:bg-white/20 px-3 py-1.5 rounded-full">COMPANY</Link>

             {
              openMenu==="company"&&(
                <CompanyMenu/>
              )
             }
          </div>
          
          <div className="relative py-2" 
          onMouseEnter={()=>setOpenMenu("resources")}
          onMouseLeave={()=>setOpenMenu(null)}>
             <Link href="/developers" className="hover:bg-white/20 px-3 py-1.5 rounded-full">RESOURCES</Link>
             {
              openMenu==="resources"&&(
                <ResourcesMenu/>
              )
             }
          </div>
        </nav>

        {/* Buttons */}
        <div
          className="flex items-center gap-5">

          <button
            className={`rounded-full px-5 py-2 text-[12px] text-white transition hover:bg-white/10 ${scrolled ? "hidden" : "block"}`}>
            <ScrambleText text="LOG IN" />
          </button>
          <button
            className="rounded-full bg-white px-5 py-2 text-[12px] text-black transition hover:bg-gray-200 duration-500">
            <ScrambleText text="CONTACT SALES" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default DesktopHeader;
