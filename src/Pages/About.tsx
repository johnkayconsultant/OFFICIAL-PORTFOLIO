// import React from 'react'
// import { CheckCheck, MonitorSmartphone,Lightbulb,ChartSpline } from 'lucide-react';
// import JOHNKAY from "@/assets/JOHNKAY.png";
// import Hero from "@/assets/Hero.png";
// import { Gallery } from "motion-plus";


// const About = () => {
//   return (
//     <section id="about" className=' bg-gray-50 scroll-mt-24'>
//         <div className="py-10 px-5 md:px-10 lg:px-20">
//                 <div className='text-center'>
//                     <span className=' text-blue-500 font-bold text-xl p-2 bg-white rounded-2xl'>
//                     ABOUT ME
//                 </span>

//                 <div className='max-w-7xl'>
//                     <h1 className='mt-5 text-2xl md:text-4xl lg:text-6xl font-extrabold'>Turning Ideas Into Digital Experiences</h1>
//                     <p className='mt-5'>I'm a passionate Web Developer who enjoys transforming ideas into responsive, user-friendly, and visually appealing websites. I focus on building digital experiences that look great, work smoothly, and help businesses establish a strong online presence.
//                     I work with technologies like <span className='font-bold'>HTML, CSS, JavaScript, React, TypeScript, and Tailwind CSS</span> to create modern web interfaces. I'm continuously learning, improving my skills, and exploring better ways to build websites that deliver meaningful user experiences.
//                     Beyond writing code, I value creativity, problem-solving, attention to detail, and continuous growth. My goal is to help individuals and businesses bring their ideas to life through functional, accessible, and engaging websites.</p>
//                 </div> 
//                 </div>

//                         <div className='grid grid-col md:grid-cols-2 lg:grid-cols-4 gap-5  mt-10 items-center'>
//                                                 {/* box 1 */}
//                             <div className="p-5 bg-blue-500 rounded-2xl text-white font-bold hover:bg-amber-300">
//                                   <CheckCheck className='h-6 w-6'/>
//                                 <h4 className="mt-2">CLEAN CODE</h4>
//                                 <p className='mt-2'>Organized and maintainable code.</p>
//                             </div>
//                                                  {/* box 2 */}
//                             <div>
//                                 <div className="p-5 bg-blue-500 rounded-2xl text-white font-bold hover:bg-amber-300">
//                                   <MonitorSmartphone className="h-6 w-6" />
//                                 <h4 className="mt-2">RESPONSIVE DESIGN</h4>
//                                 <p className='mt-2'>Websites for mobile and desktop.</p>
//                             </div>
//                             </div>
//                                              {/* box 3 */}
//                             <div>
//                                 <div className="p-5 bg-blue-500 rounded-2xl text-white font-bold hover:bg-amber-300">
//                                   <Lightbulb className='h-6 w-6'/>
//                                 <h4 className="mt-2">PROBLEM SOLVING</h4>
//                                 <p className='mt-2'>Turning ideas into solutions.</p>
//                             </div>
//                             </div>
//                                                  {/* box 4 */}
//                             <div>
//                                 <div className="p-5 bg-blue-500 rounded-2xl text-white font-bold hover:bg-amber-300">
//                                   <ChartSpline className='h-6 w-6'/>
//                                 <h4 className="mt-2">CONTINUOUS LEARNING</h4>
//                                 <p className='mt-2'>Growing with every project.</p>
//                             </div>
//                             </div>
//                         </div>

//                                 {/* FRAMER-MOTION-GALLERY IMAGE */}
//                                 <div className="mt-10 grid grid-col md:grid-cols-2 gap-5">
//                                   <Gallery>
//                                     <Gallery.Image src={JOHNKAY} alt="heado" className="w-full h-96"/>
//                                     <Gallery.Image src={Hero} alt="hero" className="w-full h-96"/>
//                                   </Gallery>

//                                 </div>
//         </div>

//     </section>
//   )
// }

// export default About







import {
  CheckCheck,
  MonitorSmartphone,
  Lightbulb,
  ChartSpline,
} from "lucide-react";

import { motion } from "motion/react";

import JOHNKAY from "@/assets/JOHNKAY.png";
import Hero from "@/assets/Hero.png";

const features = [
  {
    icon: CheckCheck,
    title: "CLEAN CODE",
    description: "Organized and maintainable code.",
  },
  {
    icon: MonitorSmartphone,
    title: "RESPONSIVE DESIGN",
    description: "Websites for mobile and desktop.",
  },
  {
    icon: Lightbulb,
    title: "PROBLEM SOLVING",
    description: "Turning ideas into solutions.",
  },
  {
    icon: ChartSpline,
    title: "CONTINUOUS LEARNING",
    description: "Growing with every project.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-gray-50"
    >
      <div className="px-5 py-16 md:px-10 lg:px-20">

        {/* About heading */}
        <motion.div
          className="mx-auto max-w-5xl text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="rounded-2xl bg-white p-2 text-xl font-bold text-blue-500">
            ABOUT ME
          </span>

          <h1 className="mt-6 text-3xl font-extrabold md:text-4xl lg:text-6xl">
            Turning Ideas Into Digital Experiences
          </h1>

          <p className="mt-5 leading-8 text-gray-600">
            I'm a passionate Web Developer who enjoys transforming
            ideas into responsive, user-friendly, and visually appealing
            websites. I focus on building digital experiences that look
            great, work smoothly, and help businesses establish a strong
            online presence.

            {" "}I work with technologies like{" "}
            <span className="font-bold text-gray-900">
              HTML, CSS, JavaScript, React, TypeScript, and Tailwind CSS
            </span>{" "}
            to create modern web interfaces. I'm continuously learning,
            improving my skills, and exploring better ways to build
            websites that deliver meaningful user experiences.

            {" "}Beyond writing code, I value creativity, problem-solving,
            attention to detail, and continuous growth. My goal is to
            help individuals and businesses bring their ideas to life
            through functional, accessible, and engaging websites.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="rounded-2xl bg-blue-500 p-6 text-white shadow-md transition-colors hover:bg-blue-600"
              >
                <Icon className="h-7 w-7" />

                <h4 className="mt-4 font-bold">
                  {feature.title}
                </h4>

                <p className="mt-2 font-normal">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Animated image gallery */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{
              rotateY: 5,
              rotateX: 3,
              scale: 1.02,
            }}
            style={{ transformPerspective: 1000 }}
            className="overflow-hidden rounded-xl shadow-xl"
          >
            <img
              src={JOHNKAY}
              alt="Johnkay web developer portrait"
              className="h-[350px] w-full object-cover md:h-[450px]"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{
              rotateY: -5,
              rotateX: 3,
              scale: 1.02,
            }}
            style={{ transformPerspective: 1000 }}
            className="overflow-hidden rounded-2xl shadow-xl"
          >
            <img
              src={Hero}
              alt="Web development portfolio showcase"
              className="h-[350px] w-full object-cover md:h-[450px]"
              loading="lazy"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
