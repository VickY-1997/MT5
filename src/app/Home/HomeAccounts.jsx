'use client'

import React, { useState, useRef, useEffect } from 'react'
import { motion, useAnimationControls, useMotionValue } from 'framer-motion'
import { Star } from 'lucide-react'

const HomeAccounts = () => {
  const [isPaused, setIsPaused] = useState(false)
  const controls = useAnimationControls()
  const x = useMotionValue(0)
  const animationRef = useRef(null)

 useEffect(() => {
    const startAnimation = async () => {
      const currentX = x.get()
      
      if (isPaused) {
        controls.stop()
      } else {
        
        const totalDistance = 1600
        const currentProgress = Math.abs(currentX % totalDistance)
        const remainingDistance = totalDistance - currentProgress
        const totalDuration = 40
        const remainingDuration = (remainingDistance / totalDistance) * totalDuration

        await controls.start({
          x: currentX - remainingDistance,
          transition: {
            duration: remainingDuration,
            ease: "linear",
          }
        })

       
        controls.start({
          x: [currentX - remainingDistance, currentX - remainingDistance - totalDistance],
          transition: {
            duration: totalDuration,
            repeat: Infinity,
            ease: "linear",
          }
        })
      }
    }

    startAnimation()
  }, [isPaused, controls, x])

  const accountTypes = [
    { title: "Classic Account", desc: "Perfect for beginners and casual traders", isPopular: false },
    { title: "Prime Account", desc: "For traders who prefer low spreads", isPopular: true },
    { title: "Institutional Prime", desc: "For institutional-level pricing", isPopular: false },
    { title: "High Frequency Trading", desc: "For algorithmic and HFT strategies", isPopular: false },
  ]

  const duplicatedAccounts = [...accountTypes, ...accountTypes, ...accountTypes, ...accountTypes];

  return (
    <section className='py-24 bg-[#F9F9FF] w-full overflow-hidden'>
      
      <div className='max-w-7xl mx-auto mb-16 px-6 text-center'>
        <h3 className='font-black text-dark-800 mb-4'>
          Accounts Designed For All Traders
        </h3>
        <p className='text-slate max-w-2xl mx-auto'>
          Choose an account type that matches your trading style, whether you prefer low spreads,
          swap-free conditions, or institutional-level pricing.
        </p>
      </div>

      
      <div className="relative w-full overflow-visible">
        
       
        <div className="absolute inset-y-0 left-0 w-32 md:w-72 bg-linear-to-r from-[#F9F9FF] via-[#F9F9FF]/80 to-transparent z-20 pointer-events-none" />
        
        
        <div className="absolute inset-y-0 right-0 w-32 md:w-72 bg-linear-to-l from-[#F9F9FF] via-[#F9F9FF]/80 to-transparent z-20 pointer-events-none" />

        <motion.div 
          className="flex gap-8 py-10 w-max"
          animate={controls}
          style={{ x }}
        >
          {duplicatedAccounts.map((acc, index) => (
            <AccountCard 
              key={index} 
              acc={acc} 
              onHoverChange={setIsPaused}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const AccountCard = ({ acc, onHoverChange }) => {
  return (
    <div 
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      className={`relative flex flex-col items-center p-8 rounded-[2.5rem] min-w-[320px] md:min-w-95 transition-all duration-500 bg-white
        ${acc.isPopular 
          ? 'border-2 border-indigo-500 shadow-2xl shadow-indigo-500/15 z-10' 
          : 'border border-slate-100 shadow-sm'}`}
    >
      {acc.isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white px-5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
          <Star size={14} fill="currentColor" />
          Popular
        </div>
      )}

      <div className="text-center grow flex flex-col justify-center mb-12 mt-6">
        <h4 className="text-slate-900 font-bold text-2xl mb-4">{acc.title}</h4>
        <p className="text-slate-500 text-base leading-relaxed">{acc.desc}</p>
      </div>

      
      <button 
        onClick={(e) => {
          e.stopPropagation();
          console.log(`Opening ${acc.title}`);
        }}
        className={`w-full py-4 px-8 rounded-full font-bold text-lg transition-all duration-300 active:scale-95 cursor-pointer
          ${acc.isPopular 
            ? 'bg-linear-to-r from-indigo-500 to-indigo-700 text-white shadow-xl shadow-indigo-500/40 hover:brightness-110' 
            : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
      >
        Open Account
      </button>
    </div>
  )
}

export default HomeAccounts