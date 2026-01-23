'use client'

import { Globe, Shield, Wallet, Zap } from 'lucide-react'
import React from 'react'

const HomeHero = () => {
  const features = [
    { icon: <Globe size={18} />, text: "Access global markets from a single platform" },
    { icon: <Zap size={18} />, text: "Ultra-fast execution with institutional-grade liquidity" },
    { icon: <Shield size={18} />, text: "Regulated under the SVG license" },
    { icon: <Wallet size={18} />, text: "Secure account funding and seamless withdrawals" }
  ]

  return (
    <section className='relative w-full overflow-hidden px-6 lg:px-20 pt-8 bg-cover bg-center' style={{ backgroundImage: `url('/Home/bg.png')` }}>
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-12 items-start gap-10'>
          
          
          <div className='md:col-span-7 z-10 text-center md:text-left flex flex-col items-center md:items-start'>
            <div className='flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary-200/10 w-fit mb-6 border border-primary-200/20'>
              <span className='h-2 w-2 rounded-full bg-primary-200'></span>
              <span className='text-xs font-medium text-primary-200'>Trusted by traders worldwide</span>
            </div>

            <h1  className='font-extrabold tracking-tight text-dark-800 leading-[1.1]'>
              Trade Confidently <br />
              Across Global <span className='text-primary-200'>Markets</span>
            </h1>

            <p className='text-slate mt-3 mb-4'>
              Smart tools, transparent pricing, and reliable execution.
            </p>

            <div className='space-y-4 mb-5 w-full'>
              {features.map((item, index) => (
                <div key={index} className='flex gap-3 items-center justify-start'>
                  <div className='shrink-0 rounded-full bg-primary-200/10 p-2 text-primary-200'>
                    {item.icon}
                  </div>
                  <span className='text-[12px] md:text-[14px] text-slate font-medium text-left'>{item.text}</span>
                </div>
              ))}
            </div>

            <div className='flex flex-col sm:flex-row gap-4 pb-10 w-full sm:w-auto'>
              <button className='py-3.5 px-8 rounded-full bg-linear-to-r from-primary-400 to-primary-500 text-white font-semibold hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2'>
                Start Trading <span>&rarr;</span>
              </button>
              <button className='py-3.5 px-8 rounded-full text-dark-800 bg-white border border-primary-100 font-semibold hover:bg-white-100 transition-all cursor-pointer'>
                Try a Free Demo
              </button>
            </div>
          </div>

          
          <div className='md:col-span-5 relative self-stretch lg:block mb-10 md:mb-0'> 
            
            {/* Mobile Layout */}
            <div className='md:hidden flex flex-col gap-4'>
              <div className='flex flex-col gap-4 max-w-md mx-auto w-full'>
                <div className='grid grid-cols-2 gap-3'>
                  <div className="bg-white border border-primary-100 rounded-2xl p-3 shadow-lg flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary-200/10 flex items-center justify-center shrink-0">
                      <Zap size={14} className="text-primary-200" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate font-bold uppercase">Spreads from</span>
                      <span className="text-sm text-dark-800 font-black mt-0.5">0.0 pips</span>
                    </div>
                  </div>

                  <div className="bg-white border border-primary-100 rounded-2xl p-3 shadow-lg flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-green-50/10 flex items-center justify-center shrink-0">
                      <Shield size={14} className="text-green-50" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] text-dark-800 font-bold leading-tight">Regulated Broker</span>
                      <span className="text-[10px] text-slate font-medium mt-0.5">FSC Mauritius</span>
                    </div>
                  </div>
                </div>

                <div className='w-full bg-white border border-primary-100 rounded-2xl shadow-xl overflow-hidden'>
                  <div className='p-5'>
                    <span className='text-[10px] text-primary-200/50 font-bold uppercase'>Live Trading Dashboard</span>
                    <div className='flex items-baseline gap-2 mt-2'>
                      <h3 className='text-2xl font-bold text-dark-800'>EUR/USD</h3>
                      <span className='text-sm text-green-50 font-bold'>1.0847</span>
                    </div>
                  </div>
                  <div className='w-full bg-primary-50/20 px-5 py-3 flex items-center justify-between'>
                    <span className='text-[10px] text-slate font-medium'>24h Performance</span>
                    <span className='text-[10px] text-green-50 font-bold'>+0.15%</span>
                  </div>
                </div>
              </div>

              <div className='flex items-center justify-center'>
                <img 
                  src="/Home/coin.svg" 
                  alt="Coin" 
                  className='w-[85%] max-w-md h-auto object-contain drop-shadow-2xl' 
                />
              </div>
            </div>

            {/* Tablet Layout */}
            <div className='hidden md:flex lg:hidden flex-col gap-6'>
              <div className='flex items-center justify-center -mt-5'>
                <img 
                  src="/Home/coin.svg" 
                  alt="Coin" 
                  className='w-[70%] max-w-lg h-auto object-contain drop-shadow-2xl' 
                />
              </div>

              <div className='flex flex-col gap-4 w-full'>
                <div className='grid grid-cols-2 gap-3'>
                  <div className="bg-white border border-primary-100 rounded-2xl p-3 shadow-lg flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary-200/10 flex items-center justify-center shrink-0">
                      <Zap size={14} className="text-primary-200" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate font-bold uppercase">Spreads from</span>
                      <span className="text-sm text-dark-800 font-black mt-0.5">0.0 pips</span>
                    </div>
                  </div>

                  <div className="bg-white border border-primary-100 rounded-2xl p-3 shadow-lg flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-green-50/10 flex items-center justify-center shrink-0">
                      <Shield size={14} className="text-green-50" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] text-dark-800 font-bold leading-tight">Regulated Broker</span>
                      <span className="text-[10px] text-slate font-medium mt-0.5">FSC Mauritius</span>
                    </div>
                  </div>
                </div>

                <div className='w-full bg-white border border-primary-100 rounded-2xl shadow-xl overflow-hidden'>
                  <div className='p-2'>
                    <span className='text-[10px] text-primary-200/50 font-bold uppercase'>Live Trading Dashboard</span>
                    <div className='flex items-baseline gap-2 mt-2'>
                      <h3 className='text-2xl font-bold text-dark-800'>EUR/USD</h3>
                      <span className='text-sm text-green-50 font-bold'>1.0847</span>
                    </div>
                  </div>
                  <div className='w-full bg-primary-50/20 px-5 py-3 flex items-center justify-between'>
                    <span className='text-[10px] text-slate font-medium'>24h Performance</span>
                    <span className='text-[10px] text-green-50 font-bold'>+0.15%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Large Screen Layout */}
            <div className="hidden lg:block">
              <div className='absolute top-20 right-0 w-full aspect-[1.6/1] bg-white border border-primary-100 rounded-4xl shadow-xl z-20'>
                <div className='p-6'>
                  <span className='text-[10px] text-primary-200/50 font-bold uppercase'>Live Trading Dashboard</span>
                  <div className='flex items-baseline gap-2 mt-1'>
                    <h3 className='text-2xl md:text-3xl font-bold text-dark-800'>EUR/USD</h3>
                    <span className='text-sm text-green-50 font-bold'>1.0847</span>
                  </div>
                </div>
                <div className='absolute bottom-0 w-full h-1/2 bg-primary-50/20 rounded-b-4xl px-5 flex items-center justify-between'>
                  <span className='text-[10px] text-slate font-medium'>24h Performance</span>
                  <span className='text-[10px] text-green-50 font-bold'>+0.15%</span>
                </div>
              </div>

              <div className="absolute bottom-[20%] -left-39 bg-white border border-primary-100 rounded-2xl p-4 shadow-lg z-10 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-green-50/10 flex items-center justify-center">
                  <Shield size={16} className="text-green-50" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-dark-800 font-bold leading-none">Regulated Broker</span>
                  <span className="text-[10px] text-slate font-medium mt-1">FSC Mauritius</span>
                </div>
              </div>

              <div className="absolute top-10 -right-15 bg-white border border-primary-100 rounded-2xl p-3 px-5 shadow-lg z-40 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary-200/10 flex items-center justify-center">
                  <Zap size={16} className="text-primary-200" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate font-bold uppercase">Spreads from</span>
                  <span className="text-sm text-dark-800 font-black">0.0 pips</span>
                </div>
              </div>

              <div  className='absolute inset-0 flex items-end justify-end pointer-events-none z-30'>
                <img 
                  src="/Home/coin.svg" 
                  alt="Coin" 
                  className='w-[120%] xl:w-[140%] max-w-none h-auto object-contain translate-y-6' 
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeHero