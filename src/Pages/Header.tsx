import React, { useEffect } from 'react'
import {motion} from "framer-motion";
import { useState } from 'react';
import website_logo from "@/assets/website_logo.png";
import {Link, useLocation} from "react-router-dom";
import { Button } from '../components/ui/button';
import {Menu, X} from "lucide-react"

const Header = () => {
    const [isMenuOpen, setIsMenuOpen]= useState(false);
    const location = useLocation();

     // Scroll to the top whenever the active navigation route changes
    useEffect (()=>{
            window.scrollTo({
            top:0,
            left:0,
            behavior:"smooth"});       
    }, [location.pathname]);
    const navItems=[
        {label:"Home", href:"/home"},
        {label:"Services", href:"/services"},
        {label:"About", href:"/about"},
        {label:"Contact", href:"/contact"},
    ]
  return (
   <section id="home">
    <motion.nav 
        initial={{y:-100}}
        animate={{y:0}}
        transition={{delay:0.1}}
        className="fixed top-0 left-0 right-0 z-50 bg-amber-100 border-b py-2">
            
                <div  className='flex items-center  bg-amber-100 justify-between gap-5 h-15 md:17 px-4 md:px-10 lg:px-20'>
                        {/* LOGO */}
                       <div className='flex flex-row gap-2 '>
                        <div>
                             <img src={website_logo} alt="weblogo" className='w-15 h-10 mt-2'/>
                        </div>
                         <div className="mt-3 font-extrabold text-sm" >
                            <span>JOHNKAY WEB DEVELOPER</span>
                         </div>

                       </div>

                       {/* DESKTOP NAVIGATION */}
                       <nav className=' md:flex items-center justify-between hidden gap-6'>
                        {navItems.map((link)=>(
                            <Link
                            key={link.label}
                            to={link.href}
                            className="text-shadow-black font-extrabold hover:text-blue-500">
                                {link.label}
                            </Link>
                        ))}
                       </nav>

                            {/* CTA BUTTON */}
                           <div className='hidden md:flex'>
                             <Link to="/Contact">
                            <Button variant="ghost" size="lg" className="rounded-xl bg-amber-500 p-2 font-bold">
                                HIRE ME
                            </Button>
                            </Link>
                           </div> 
                            {/* MOBILE TOGGLE */}
                            <Button 
                            className="md:hidden"
                            onClick={()=>setIsMenuOpen(!isMenuOpen)}>
                                {isMenuOpen?<X size={30}/>: <Menu size={30}/>}
                            </Button>        
                                  </div>
                        
                            {/* MOBILE NAVIGATION */}
                            {isMenuOpen&&(
                                <nav className="md:hidden py-4 bg-blue-300 border-amber-200">
                                    <div className='flex flex-col gap-4'>
                                        {navItems.map((link)=>(
                                    <Link
                                        key={link.label}
                                        to={link.href}
                                        className="px-4 text-white font-extrabold text-shadow-black w-full rounded  hover:bg-black "
                                        onClick={()=>setIsMenuOpen(false)}>
                                        {link.label}
                                    
                                    </Link>
                                ))}

                                        {/* CTA BUTTON */}
                                <Link
                                        to="/Contact"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <Button className="w-full rounded-xl bg-amber-500 font-bold">
                                        HIRE ME
                                        </Button>
                                    </Link>
                                </div>

                                </nav>
                            )}
            


    </motion.nav>
    

   </section>
  )
}

export default Header