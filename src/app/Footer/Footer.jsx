import { hr } from 'framer-motion/client'
import { link } from 'fs'
import { Mail, MapPin, Phone } from 'lucide-react'
import Image from 'next/image'
import { title } from 'process'
import React from 'react'

const Footer = () => {
    const features = [{
        title: "Trading",
        links: [{
            title: "Forex",
            href: "#"
        },
        {
            title: "Indices",
            href: "#"
        },
        {
            title: "Commodities",
            href: "#"
        },
        {
            title: "Stocks",
            href: "#"
        },
        {
            title: "Metals",
            href: "#"
        }]
    },
    {
        title: "Accounts",
        links: [{
            title: "Classic Account",
            href: "#"
        },
        {
            title: "Prime Account",
            href: "#"
        },
        {
            title: "Institutional",
            href: "#"
        },
        {
            title: "Compare Accounts",
            href: "#"
        }]

    },
    {
        title: "Company",
        links: [{
            title: "About Us",
            href: "#"
        },
        {
            title: "Partners",
            href: "#"
        },
        {
            title: "Career",
            href: "#"
        },
        {
            title: "Contact",
            href: "#"
        }]
    },
    {
        title: "Resources",
        links: [
            {
                title: "Learning Lab",
                href: "#"
            },
            {
                title: "Signal center",
                href: "#"
            }, {
                title: "Economic calendar",
                href: "#"
            },
            {
                title: "Platforms",
                href: "#"
            }]
    }

    ]
    return (
        <div className='py-20 px-6 lg:px-20 overflow-hidden bg-white-100'>
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 '>
                <div className='col-span-2 space-y-5'>
                    <Image src='/Header/logo.svg' width={200} height={200} alt='logo' />
                    <span className='text-md text-slate '>Trade smarter with a trusted partner. Professional trading solutions for every investor.</span>
                    {[{ icon: <Mail />, href: "support@kama-capital.com" }, { icon: <Phone />, href: "+44 20 1234 5678" }, { icon: <MapPin />, href: "London, United Kingdom" }].map((item, index) => (
                        <div key={index} className='flex flex-col gap-5 mt-5'>
                            <div className='flex gap-3'>
                                <span className='text-slate'>{item.icon}</span>
                                <span className='text-md text-slate'>{item.href}</span>
                            </div>
                        </div>
                    ))}
                </div>
                {features.map((feature, index) => (
                    <div key={index} className='flex flex-col space-y-5 '>
                        <p className='font-medium'>{feature.title}</p>
                        <ul className='flex flex-col gap-4'>
                            {feature.links.map((link, index) => (
                                <li key={index} className='text-md text-slate cursor-pointer'>{link.title}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className='w-full h-0.5 bg-primary-100 mt-3'></div>

            <div className='flex flex-col lg:flex-row justify-between items-center mt-3 gap-4 lg:gap-0 border-t border-gray-100 pt-6'>
                
                <div className="text-center lg:text-left">
                    <span className='text-sm md:text-md text-slate'>
                        © 2026 Kama Capital. All rights reserved.
                    </span>
                </div>

                
                <div className='flex flex-wrap justify-center items-center gap-4 md:gap-10'>
                    <a href="#" className='text-sm md:text-md text-slate hover:text-blue-600 transition-colors cursor-pointer'>
                        Privacy Policy
                    </a>
                    <a href="#" className='text-sm md:text-md text-slate hover:text-blue-600 transition-colors cursor-pointer'>
                        Terms of Services
                    </a>
                    <a href="#" className='text-sm md:text-md text-slate hover:text-blue-600 transition-colors cursor-pointer'>
                        Risk Disclosure
                    </a>
                </div>
            </div>

            <div className='bg-white border border-primary-100 rounded-md p-4 mt-10'>
                <span className='text-sm text-slate'><span className='text-dark-800 font-black'>Risk Warning:</span> Trading foreign exchange on margin carries a high level of risk and may not be suitable for all investors.
                    The high degree of leverage can work against you as well as for you.
                    Before deciding to trade foreign exchange, you should carefully consider your investment objectives,
                    level of experience, and risk appetite.The possibility exists that you could sustain a loss of some or all of
                    your initial investment.
                </span>
            </div>
        </div>
    )
}

export default Footer