
import { CodeXml,GitBranch, Activity, Eclipse } from 'lucide-react';
import { motion } from 'framer-motion';


const Skill = () => {
    const skills=[
        {icon:CodeXml,
        title:"HTML5",
        },
         {icon: Eclipse,
        title:"CSS3",
        },
         {icon:GitBranch,
        title:"TypeScript",
        },
         {icon:CodeXml,
        title:"React",
        },
         {icon:Activity,
        title:"Tailwind CSS",
        },
         {icon:GitBranch,
        title:"Git & GitHub",
        },
         {icon: Activity,
        title:"Motion",}
    ]

  return (
    <section id="skill" className="bg-blue-300 py-20">
        <div className='px-4 md:px-10 lg:px-20 py-16'>           
                <h1 className='font-bold text-white text-center text-xl md:text-2xl'>MY TECHNICAL SKILLS</h1>
            <p className='mt-5 text-xl md:text-3xl font-bold'>Front-End Technologies I Work With</p>
            <p className='mt-5'>I use modern web technologies to build responsive, accessible, and user-friendly digital experiences.</p>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10'>
                {skills.map((skills)=>{
                    const Icon= skills.icon;
                    return(
                        <motion.div 
                        key={skills.title}
                            initial={{opacity:0}}
                            animate={{opacity:1}}
                            viewport={{once:true}}
                            className="bg-white rounded-2xl p-5 hover:bg-amber-100"
                            whileHover={{
                                y:-10,
                               scale:1.01}}>
                                <Icon className='w-8 h-8'/>
                                <h2 className='mt-3 font-bold'>{skills.title}</h2>

                        </motion.div>
                    )
                        })}

            </div>
            
       

        </div>

    </section>
  )
}

export default Skill