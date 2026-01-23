'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { BorderBeam } from "@/components/ui/border-beam"

const HomeMarkets = () => {
    
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { 
                staggerChildren: 0.2, 
                delayChildren: 0.1 
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0, 
            transition: { duration: 0.6, ease: "easeOut" } 
        },
    }

    const markets = [
        { title: "Forex", icon: '/Home/forex.svg', desc: "Trade major, minor, and exotic currency pairs with tight spreads." },
        { title: "Indices", icon: '/Home/indices.svg', desc: "Speculate on leading global benchmarks like US500." },
        { title: "Commodities", icon: '/Home/commodities.svg', desc: "Trade energy, agriculture, and global commodities." },
        { title: "Metals", icon: '/Home/metals.svg', desc: "Diversify and hedge with gold, silver, and metals." },
        { title: "Stocks", icon: '/Home/stocks.svg', desc: "Access CFD trading on top global equities." },
    ]

   
    const scrollMarkets = [...markets, ...markets, ...markets]; 

    return (
        <section className='py-24 px-6 lg:px-20 overflow-hidden bg-dark-900 w-full relative'>
            
           
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className='max-w-7xl mx-auto mb-16 text-center z-10'
            >
                <motion.h3 
                    variants={itemVariants} 
                    className='text-white font-black  mb-4'
                >
                    Markets You Can Trade
                </motion.h3>
                <motion.p 
                    variants={itemVariants} 
                    className='text-white/60 max-w-2xl mx-auto'
                >
                    Access global markets from a single platform.
                </motion.p>
            </motion.div>

           
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="relative flex items-center justify-center overflow-hidden"
            >
                <motion.div 
                    className="flex gap-6 py-10"
                    animate={{ x: [0, -2500] }} 
                    transition={{
                        duration: 35,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    whileHover={{ animationPlayState: "paused" }}
                >
                    {scrollMarkets.map((market, idx) => (
                        <MarketCard key={idx} market={market} />
                    ))}
                </motion.div>
                
            </motion.div>
        </section>
    )
}

const MarketCard = ({ market }) => {
    const cardRef = useRef(null);
    const [isCentered, setIsCentered] = useState(false);

    useEffect(() => {
        const checkPosition = () => {
            if (!cardRef.current) return;
            const rect = cardRef.current.getBoundingClientRect();
            const centerX = window.innerWidth / 2;
            const cardMid = rect.left + rect.width / 2;
            const distance = Math.abs(centerX - cardMid);
            
            
            setIsCentered(distance < 160); 
        };

        const interval = setInterval(checkPosition, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div 
            ref={cardRef}
            className="group relative min-w-64 md:min-w-72 rounded-3xl border border-white/10 overflow-hidden transition-all duration-500 bg-transparent cursor-pointer"
        >
           
            <div className={`absolute inset-0 z-20 transition-opacity duration-500 ${isCentered ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                <BorderBeam 
                    size={200} 
                    duration={4} 
                    borderWidth={1.5}
                    colorFrom="#7A75D7" 
                    colorTo="#6C17D6" 
                />
            </div>

            
            <div 
                className={`absolute inset-0 z-0 transition-opacity duration-700 pointer-events-none 
                ${isCentered ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                style={{
                    background: 'radial-gradient(190.26% 250.26% at 50% -90.26%, #0B0B0B 55%, #917DEC)'
                }}
            />

            <div className={`relative h-full rounded-3xl p-8 z-10 flex flex-col items-center text-center transition-all duration-500 ${isCentered ? "scale-[1.03]" : ""}`}>
                <div className="h-16 w-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                    <Image src={market.icon} alt={market.title} width={32} height={32} />
                </div>
                
                <span className="text-white font-bold text-xl mb-3">{market.title}</span>
                <span className="text-white/50 text-sm leading-relaxed font-medium">{market.desc}</span>
            </div>
        </div>
    )
}

export default HomeMarkets