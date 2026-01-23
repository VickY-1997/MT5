import { Check } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const HomeOurPlatform = () => {
    const features = [
        "Real-time market data",
        "Easy navigation and custom charting",
        "Supports automated strategies (EAs)",
        "Available on desktop, web, and mobile",
    ]
    return (
        <div className='py-24 px-6 lg:px-20 overflow-hidden w-full relative bg-white'>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div>
                    <Image src='/Home/home-our-platform.png' width={700} height={700} alt='our-platform ' />
                </div>
                <div className='flex flex-col gap-6 lg:pl-10'>
                    <div className='space-y-4'>
                        <h3 className='font-black text-dark-800'>Our Platform</h3>
                        <p className='text-slate leading-relaxed font-medium'>Execute trades on MT5 — one of the world's most powerful and
                            reliable trading platforms.</p>
                    </div>

                    <div className="flex flex-col gap-4">
                        {features.map((feature, index) => (
                            <div key={index} className='flex gap-4 items-center'>
                                <div className='shrink-0 rounded-full bg-primary-200/10 p-2 text-primary-200'><Check size={18} /></div>
                                <span className='text-slate '>{feature}</span>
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
            </div>
        </div>
    )
}

export default HomeOurPlatform