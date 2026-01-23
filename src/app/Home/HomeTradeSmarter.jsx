'use client'

import { BookOpen, Video, GraduationCap, BarChart3, Library } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import StartTrade from '../StartTrade/StartTrade'

const HomeTradeSmarter = () => {
  const [visibleCards, setVisibleCards] = useState(new Set())
  const containerRef = React.useRef(null)
  
  const resources = [
    {
      title: "Learning Hub",
      desc: "Your Resources",
      icon: <Library size={20} />,
      badge: null,
      color: "bg-slate-200/50",
      textColor: "text-slate-700",
    },
    {
      title: "Live Webinars",
      desc: "Weekly market analysis sessions",
      icon: <Video size={20} />,
      badge: "LIVE",
      badgeColor: "bg-green-500",
      color: "bg-blue-600",
      textColor: "text-white",
    },
    {
      title: "Trading Courses",
      desc: "Comprehensive learning paths",
      icon: <GraduationCap size={20} />,
      badge: "NEW",
      badgeColor: "bg-purple-500",
      color: "bg-blue-500", 
      textColor: "text-white",
    },
    {
      title: "Market Insights",
      desc: "Daily expert analysis & reports",
      icon: <BarChart3 size={20} />,
      badge: "DAILY",
      badgeColor: "bg-orange-500",
      color: "bg-teal-500",
      textColor: "text-white",
    },
  ]

  const scrollItems = [...resources, ...resources, ...resources]

  useEffect(() => {
    const checkVisibility = () => {
      if (!containerRef.current) return
      
      const container = containerRef.current
      const containerRect = container.getBoundingClientRect()
      const containerCenter = containerRect.top + containerRect.height / 2
      
      const cards = container.querySelectorAll('.scroll-card')
      let closestCard = null
      let closestDistance = Infinity
      
      cards.forEach((card, idx) => {
        const cardRect = card.getBoundingClientRect()
        const cardCenter = cardRect.top + cardRect.height / 2
        
       
        const distance = Math.abs(cardCenter - containerCenter)
        
        if (distance < closestDistance) {
          closestDistance = distance
          closestCard = idx
        }
      })
      
      
      setVisibleCards(new Set(closestCard !== null ? [closestCard] : []))
    }
    
    
    checkVisibility()
    
    
    const interval = setInterval(checkVisibility, 100)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <section className='py-24 px-6 lg:px-20 overflow-hidden  w-full relative  bg-cover bg-center' style={{backgroundImage: `url("/Home/home-trade-smarter.png")`}}>
      <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full'>
        
       
        <div className='flex flex-col gap-6'>
          <div className='flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary-200/10 w-fit border border-blue-200/50'>
            <BookOpen className='text-primary-200 h-4 w-4' />
            <span className='text-xs font-medium text-primary-200'>Education & Support</span>
          </div>

          <h2 className='text-slate-800 text-5xl font-black leading-tight'>
            Trade Smarter with
            <span className='text-primary-200'> Expert Guidance</span>
          </h2>

          <p className='text-slate max-w-lg text-lg'>
            Enhance your trading skills with tutorials, guides, platform walkthroughs, 
            and insights designed to help you trade smarter.
          </p>

          <button className='py-4 px-10 rounded-full bg-[linear-gradient(135deg,#8065FF_0%,#6C17D6_100%)] text-white font-semibold shadow-md hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 w-fit'>
            Learn More <span>&rarr;</span>
          </button>
        </div>

       
        <div 
          ref={containerRef}
          className="relative h-112.5 overflow-hidden"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
            maskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)'
          }}
        >
          <motion.div 
            className="flex flex-col gap-4 py-10"
            animate={{ y: [0, -700] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            whileHover={{ animationPlayState: "paused" }}
          >
            {scrollItems.map((item, idx) => {
              const isInCenter = visibleCards.has(idx)
              
              return (
              <div 
                key={idx}
                className={`scroll-card flex items-center gap-4 p-5 rounded-3xl transition-all duration-500 border shrink-0 backdrop-blur-md
                  ${isInCenter 
                    ? 'bg-white border-blue-200 ' 
                    : 'bg-white/60 border-white/20 shadow-sm'
                  }`}
              >
                
                <div className={`h-12 w-12 rounded-full flex items-center justify-center shrink-0 shadow-inner ${item.color} ${item.textColor}`}>
                  {item.icon}
                </div>

                
                <div className="grow">
                  <div className="flex items-center gap-2">
                    <h5 className="text-slate-800 font-bold text-base">{item.title}</h5>
                    {item.badge && (
                      <span className={`${item.badgeColor} text-[9px] text-white font-bold px-2 py-0.5 rounded-md uppercase tracking-wider`}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-600 text-xs mt-0.5">{item.desc}</p>
                </div>
              </div>
            )}
            )}
          </motion.div>
        </div>
      </div>


      <div className='mt-5'>
        <StartTrade/>
      </div>
    </section>
  )
}

export default HomeTradeSmarter