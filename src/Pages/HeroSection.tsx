import { useEffect, useState } from 'react'
// import Hero from "@/assets/Hero.png";
import hero_image from "@/assets/hero_image.png";
import {motion} from "framer-motion"
import { Button } from '../components/ui/button';
import {Link} from "react-router-dom";

import { Download } from "lucide-react";

const role=[
        "Web Developer",
        "Frontend Developer",
        "Backend Developer",
];

const HeroSection = () => {
    const [currentRole,setCurrentRole]=useState(0);

    useEffect (()=>{
            const timer= setInterval(()=>{
                setCurrentRole((prev)=>(prev+1) % role.length);
            }, 2000);
            return ()=> clearInterval(timer)
    }, []);
  return (
    <section id="home"className='py-20 px-4 md:px-10 lg:px-20 bg-linear-to-r from-[#fffbf0] to-white'>
        <div className=" ">
                <div className='flex items-center flex-col md:flex-row gap-10'>
                    {/* LEFT SIDE */}
                        <div className='w-full md:1/2'>
                        <h2 className='mt-15 text-xl md:text-2xl lg:text-4xl font-extrabold text-blue-600'>HELLO I'AM JOHN TEMITOPE AKINYEMI</h2>
                        <h4 className='mt-4 text-sm md:text-2xl font-bold '>Building Modern Websites That Bring Ideas to Life.</h4>
                        <p className="mt-5">I'm a dedicated Web Developer focused on building modern, responsive, and visually engaging websites that deliver seamless user experiences. </p>
                        <p className='mt-5 mb-5'>I transform ideas into functional digital solutions, prioritizing performance, usability, and intuitive design to help businesses strengthen their online presence and achieve their goals.
                            </p>

                            {/* TYPING ANIMATION */}
                            <div className='border-t'>
                                <motion.div
                                    initial={{opacity:0, y:20}}
                                    animate={{opacity:1, y:0}}
                                    transition={{ duration:0.2, delay:0.5}}
                                    className="py-3 text-xl font-extrabold text-center">
                                        <span>
                                            {role[currentRole]}
                                        </span>

                                </motion.div>
                            </div>
                                    {/* upload part */}
                            <div className='flex md:flex-row gap-8 mt-5 items-center'>
                                <div>
                            <a
                                href="johnkay_Web_Developer_CV"
                                download="Johnkay-CV.pdf"
                                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 transition-colors"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Download size={18} />
                                DOWNLOAD CV
                            </a>
                            </div>


                                <div>
                                    <Link to="#contact">
                                    
                                    <Button variant="ghost" className="bg-blue-500 text-white p-5 rounded-xl text-xl font-extrabold">
                                        HIRE ME
                                    </Button>
                                    </Link>
                                </div>

                            </div>
                       
                        </div>
                    {/* RIGHT SIDE */}
                    <div className='w-full md:1/2'> 
                   <div className='mt-10 '>
                     <img src={hero_image} alt="hero" className="rounded-full border-blue-500 mt-10 w-full"/>
                   </div>
                    </div>
                
                </div>
        </div>
        </section>
  )
}

export default HeroSection;