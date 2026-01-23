import React from 'react'
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { MdDevices } from "react-icons/md";
import Image from "next/image";

const MT5HeroPage = () => {
  return (
    <>
         <div className='bg-[#F8F8FC] min-h-[546px] sm:min-h-[580px] lg:min-h-[546px] bg-[url("/MT5/heroBg.png")] bg-cover bg-no-repeat bg-center'>
        <div className="relative z-10 min-h-[546px] flex flex-col md:flex-col lg:flex-row items-center justify-center lg:justify-start gap-6 sm:gap-8 lg:gap-10 px-4 sm:px-6 lg:px-20">
          {/* box-1 */}
          <div className="w-full max-w-[900px] min-h-[380px] rounded-lg text-center lg:text-left">
            <span className="inline-flex items-center gap-2 bg-[#afabf133] font-semibold  text-sm text-[#7A75D7] rounded-3xl px-4 py-2">
              <MdDevices className="text-sm" />
              Meta Trader 5 Platform
            </span>
            <h1 className="mt-7">
              Why Trade on
            </h1>
            <h1 className="text-[#7A75D7]">
              MT5 with Kama Capital?
            </h1>
            <p className="mt-5 text-gray-500">
              Access all major asset classes - Forex, Indices, Commodities, and
              Metals <br /> on one unified platform
            </p>

            {/* button */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center lg:justify-start">
              <button
                className="flex items-center justify-center gap-2  bg-gradient-to-t
      from-[#4b3bbf] via-[#6a52e5] to-[#9b8cff] shadow-xl rounded-3xl px-6 py-2 sm:px-8 sm:py-3 sm:text-base text-white"
              >
                Start Trading 
                <ArrowRightIcon className="h-4" />
              </button>
              <button className="flex items-center justify-center gap-2 shadow-sm rounded-3xl px-6 py-2 sm:px-8 sm:py-3   sm:text-base hover:bg-[#684fe2] hover:text-white">
                Try a Free Demo
              </button>
            </div>
          </div>

          {/* box-2 */}
          <div className="w-full max-w-[350px] rounded-lg mb-8 mx-auto lg:ml-20">
            <div className="relative w-full h-[240px] sm:h-[280px] md:h-[320px] lg:h-[380px]">
              <Image
                src="/MT5/Frame.png"
                fill
                priority
                alt="box2"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                className="object-contain"
              />

              <Image
                src="/MT5/Frame1.png"
                alt="overlay"
                width={140}
                height={100}
                className="absolute left-[12%] sm:-left-[14%] lg:-left-[17%] top-1/2 -translate-y-1/2 
                    w-[90px] sm:w-[120px] md:w-[140px] lg:w-[160px] h-auto"
              />
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default MT5HeroPage
