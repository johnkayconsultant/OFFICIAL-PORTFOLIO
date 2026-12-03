import { CodeXml, GitBranch, Activity, Eclipse } from 'lucide-react';
import { motion } from 'framer-motion';

const Skill = () => {

    const skills = [
        { icon: CodeXml, title: "HTML5" },
        { icon: Eclipse, title: "CSS3" },
        { icon: GitBranch, title: "TypeScript" },
        { icon: CodeXml, title: "React" },
        { icon: Activity, title: "Tailwind CSS" },
        { icon: GitBranch, title: "Git & GitHub" },
        { icon: Activity, title: "Motion" }
    ];

    const backend = [
        { icon: CodeXml, title: "Node.js" },
        { icon: CodeXml, title: "TypeScript" },
        { icon: Activity, title: "Express.js" },
        { icon: CodeXml, title: "MongoDB" }
    ];

    return (
        <section id="skill" className="bg-blue-300 py-20">

            <div className="px-4 md:px-10 lg:px-20 py-16">

                <h1 className="font-bold text-white text-center text-xl md:text-2xl">
                    MY TECHNICAL SKILLS
                </h1>

                <p className="mt-5 text-xl md:text-3xl font-bold">
                    Front-End Technologies I Work With
                </p>

                <p className="mt-5">
                    I use modern web technologies to build responsive,
                    accessible, and user-friendly digital experiences.
                </p>

                {/* Frontend Skills */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

                    {skills.map((skill) => {
                        const Icon = skill.icon;

                        return (
                            <motion.div
                                key={skill.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl p-5 hover:bg-amber-100"
                                whileHover={{
                                    y: -10,
                                    scale: 1.01
                                }}
                            >
                                <Icon className="w-8 h-8" />

                                <h2 className="mt-3 font-bold">
                                    {skill.title}
                                </h2>

                            </motion.div>
                        );
                    })}

                </div>

                {/* Backend Skills */}

                <div className="mt-10">

                    <p className="font-bold text-xl md:text-2xl">
                        Back-End Technologies I Work With
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">

                        {backend.map((item) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="bg-white rounded-2xl p-5 hover:bg-amber-100"
                                    whileHover={{
                                        y: -10,
                                        scale: 1.01
                                    }}
                                >
                                    <Icon className="w-8 h-8" />

                                    <h2 className="mt-3 font-bold">
                                        {item.title}
                                    </h2>

                                </motion.div>
                            );
                        })}

                    </div>
                </div>

            </div>

        </section>
    );
};

export default Skill;
