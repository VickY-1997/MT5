'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Zap, Shield, Headset, TrendingUp } from 'lucide-react'

const HomeWhyChooseUs = () => {
    const features = [
        {
            title: "Low Spreads",
            desc: "Trade with competitive, transparent pricing",
            tag: "Best Value",
            icon: <TrendingUp size={20} />,
            bgColor: "bg-white",
            iconBg: "bg-[linear-gradient(135deg,#A78BFA_0%,#6366F1_100%)]",
            iconColor: "text-white-100"
        },
        {
            title: "Fast Execution",
            desc: "Lightning-fast order execution",
            tag: "< 50ms",
            icon: <Zap size={20} />,
            bgColor: "bg-orange/5", 
            iconBg: "bg-[linear-gradient(135deg,#FBBF24_0%,#F97316_100%)]",
            iconColor: "text-white-100"
        },
        {
            title: "Secure Funds",
            desc: "Regulated and protected trading environment",
            tag: "Regulated",
            icon: <Shield size={20} />,
            bgColor: "bg-success/5", 
            iconBg: "bg-[linear-gradient(135deg,#34D399_0%,#14B8A6_100%)]",
            iconColor: "text-white-100"
        },
        {
            title: "24/7 Support",
            desc: "Dedicated client support anytime",
            tag: "Always On",
            icon: <Headset size={20} />,
            bgColor: "bg-white",
            iconBg: "bg-[linear-gradient(135deg,#3B82F6_0%,#3B82F6_100%)]",
            iconColor: "text-white-100"
        }
    ]

    const scrollFeatures = [...features, ...features]

    
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    }

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
    }

    return (
        <section className="py-10 px-6 lg:px-20 overflow-hidden bg-cover bg-center bg-primary-100" style={{ backgroundImage: `url('/Home/bg.png')` }}>
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative h-112.5 overflow-hidden group"
                >
                    <div className="absolute top-0 left-0 w-full h-20 bg-linear-to-b from-white-100 to-transparent z-10"></div>
                    <div className="absolute bottom-0 left-0 w-full h-20 bg-linear-to-t from-white-100 to-transparent z-10"></div>

                    <motion.div
                        className="flex flex-col gap-4"
                        animate={{ y: [0, -800] }}
                        transition={{
                            duration: 25,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    >
                        {scrollFeatures.map((item, idx) => (
                            <div
                                key={idx}
                                className={`${item.bgColor} border border-primary-100 rounded-3xl p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow shrink-0`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`h-12 w-12 rounded-2xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0`}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="text-dark-800 font-bold ">{item.title}</p>
                                        <span className="text-slate text-sm">{item.desc}</span>
                                    </div>
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate/40 px-3 py-1 border border-primary-100 rounded-full">
                                    {item.tag}
                                </span>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

               
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="text-center lg:text-left"
                >
                    <motion.span variants={fadeInUp} className="text-primary-200 font-bold uppercase tracking-widest text-sm inline-block">
                        WHY CHOOSE US
                    </motion.span>
                    
                    <motion.h2 variants={fadeInUp} className="text-dark-800 font-black mt-2 mb-6 leading-[1.2]">
                        Why Trade With Us
                    </motion.h2>
                    
                    <motion.p variants={fadeInUp} className="text-slate mb-10 max-w-md mx-auto lg:mx-0">
                        We provide a trading experience designed for
                        speed, reliability, and clarity. Your success is our
                        priority.
                    </motion.p>

                    <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <button className="py-4 px-10 rounded-full bg-linear-to-r from-primary-400 to-primary-500 text-white font-bold hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer">
                            Start Trading <span>&rarr;</span>
                        </button>
                        <button className="py-4 px-10 rounded-full bg-white border border-primary-100 text-dark-800 font-bold transition-all cursor-pointer">
                            Learn More
                        </button>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    )
}

export default HomeWhyChooseUs