'use client'
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [mobileSubmenu, setMobileSubmenu] = useState(null);

    const navLinks = [
        { name: "Home", href: "/" },
        {
            name: "Trade",
            type: "vertical",
            links: ["Forex", "Indices", "Commodities", "Metals", "Equities", "Trading Platform"]
        },
        {
            name: "Accounts",
            type: "vertical",
            links: ["Classic", "Prime", "Institutional Prime", "HFT"]
        },
        {
            name: "Company",
            type: "horizontal",
            sections: [
                { title: "Company Information", items: ["About Us", "Meet the Team"] },
                { title: "Client Support", items: ["FAQs", "Contact Us"] },
                { title: "Legal", items: ["Legal Documents"] },
                { title: "Partnership", items: ["Become a Partner"] }
            ]
        },
        {
            name: "Resources",
            type: "horizontal",
            sections: [
                { title: "Education", items: ["Videos", "Article"] },
                { title: "Trading Tools", items: ["Tools"] }
            ]
        }
    ]

    return (
        <nav className='w-full pt-5 relative z-50'>
            
            <div className='max-w-[95%] xl:max-w-300 mx-auto bg-white p-3 rounded-2xl flex items-center justify-between shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100'>
                
                <div className='shrink-0'>
                    <Link href="/">
                        <Image 
                            src="/Header/logo.svg" 
                            alt='Logo' 
                            width={100} 
                            height={35} 
                            priority 
                            className='object-contain w-20 sm:w-24 lg:w-28' 
                        />
                    </Link>
                </div>

               
                <div className='hidden lg:flex items-center gap-1'>
                    {navLinks.map((link) => (
                        <div 
                            key={link.name} 
                            className='relative'
                            onMouseEnter={() => setActiveDropdown(link.name)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all font-semibold text-[15px] ${activeDropdown === link.name ? 'text-blue-600 bg-gray-50' : 'text-slate-600 hover:bg-gray-50'}`}>
                                {link.name}
                                {link.name !== "Home" && <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`} />}
                            </button>

                           
                            {activeDropdown === link.name && link.name !== "Home" && (
                                <>
                                    
                                    {link.type === "vertical" && (
                                        <div className='absolute top-[110%] left-0 w-56 bg-white shadow-2xl rounded-2xl p-3 border border-gray-50'>
                                            {link.links?.map((item) => (
                                                <Link key={item} href="#" className='flex items-center justify-between px-4 py-3 hover:bg-blue-50 rounded-xl group transition-all'>
                                                    <span className='text-sm font-medium text-slate-600 group-hover:text-blue-600'>{item}</span>
                                                    <ChevronRight size={14} className='opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-blue-600' />
                                                </Link>
                                            ))}
                                        </div>
                                    )}

                                   
                                    {link.type === "horizontal" && (
                                        <div className='absolute top-[110%] left-1/2 -translate-x-1/2 w-150 bg-white shadow-2xl rounded-3xl p-8 border border-gray-50 grid grid-cols-2 gap-x-12 gap-y-8'>
                                            {link.sections?.map((section) => (
                                                <div key={section.title} className='flex flex-col gap-3'>
                                                    <h4 className='text-[11px] uppercase tracking-widest text-slate-400 font-bold border-b border-gray-100 pb-2'>{section.title}</h4>
                                                    <div className='flex flex-col gap-2'>
                                                        {section.items.map((item) => (
                                                            <Link key={item} href="#" className='text-[14px] font-semibold text-slate-700 hover:text-blue-600 transition-colors'>
                                                                {item}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    ))}
                </div>

               
                <div className='flex items-center gap-3 sm:gap-4'>
                    
                    <Link href='/login' className='text-slate-600 hover:text-blue-600 font-bold text-sm sm:text-[15px] hidden sm:block'>
                        Login
                    </Link>
                    
                   
                    <button className='bg-blue-600 text-white px-4 sm:px-6 lg:px-7 py-2 sm:py-2.5 lg:py-3 rounded-xl font-bold text-xs sm:text-sm hover:shadow-xl transition-all active:scale-95 cursor-pointer whitespace-nowrap'>
                        Open Account
                    </button>
                    
                   
                    <button 
                        className='lg:hidden p-2 text-slate-800 hover:bg-gray-100 rounded-lg transition-colors' 
                        onClick={() => {
                            setIsOpen(!isOpen);
                            setMobileSubmenu(null);
                        }}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            
            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-3 mx-auto w-[92%] bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 sm:p-6 flex flex-col gap-2 lg:hidden max-h-[calc(100vh-120px)] overflow-y-auto">
                    {navLinks.map((link) => (
                        <div key={link.name} className="flex flex-col border-b border-gray-100 last:border-0 pb-2 last:pb-0">
                            {link.name === "Home" ? (
                                <Link 
                                    href={link.href}
                                    className="flex justify-between items-center text-base sm:text-lg font-bold text-slate-700 py-3 hover:text-blue-600 transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ) : (
                                <>
                                    <button 
                                        onClick={() => setMobileSubmenu(mobileSubmenu === link.name ? null : link.name)}
                                        className="flex justify-between items-center text-base sm:text-lg font-bold text-slate-700 py-3 hover:text-blue-600 transition-colors w-full"
                                    >
                                        {link.name}
                                        <ChevronDown 
                                            size={18} 
                                            className={`transition-transform duration-300 ${mobileSubmenu === link.name ? 'rotate-180' : ''}`}
                                        />
                                    </button>
                                    
                                   
                                    {mobileSubmenu === link.name && (
                                        <div className="flex flex-col gap-1 pl-4 mt-2 border-l-2 border-blue-200">
                                           
                                            {link.links?.map(item => (
                                                <Link 
                                                    key={item} 
                                                    href="#" 
                                                    className="py-2 text-sm sm:text-base text-slate-600 hover:text-blue-600 transition-colors"
                                                    onClick={() => setIsOpen(false)}
                                                >
                                                    {item}
                                                </Link>
                                            ))}
                                            
                                            
                                            {link.sections?.map(section => (
                                                <div key={section.title} className="flex flex-col gap-1 my-2">
                                                    <span className="text-[10px] sm:text-xs uppercase font-bold text-slate-400 tracking-wide">
                                                        {section.title}
                                                    </span>
                                                    {section.items.map(item => (
                                                        <Link 
                                                            key={item} 
                                                            href="#" 
                                                            className="text-sm sm:text-base text-slate-600 hover:text-blue-600 py-1.5 transition-colors"
                                                            onClick={() => setIsOpen(false)}
                                                        >
                                                            {item}
                                                        </Link>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    ))}
                    
                   
                    <Link 
                        href='/login' 
                        className='sm:hidden text-center text-slate-600 hover:text-blue-600 font-bold text-base py-3 border-t border-gray-100 mt-2'
                        onClick={() => setIsOpen(false)}
                    >
                        Login
                    </Link>
                </div>
            )}
        </nav>
    )
}

export default Header