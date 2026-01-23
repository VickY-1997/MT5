import React from 'react'
import { motion } from "framer-motion";

const MT5CardText = () => {

     const BOX_SHADOW =
    "rgba(0,0,0,0.4) 0px 2px 4px, rgba(0,0,0,0.3) 0px 7px 13px -3px, rgba(0,0,0,0.2) 0px -3px 0px inset";

  const baseBoxMotion = {
    initial: {
      opacity: 0,
      scale: 0.92,
      y: 12,
    },
    whileInView: {
      opacity: 1,
      scale: 1,
      y: 0,
    },
    viewport: {
      once: true,
      margin: "-120px",
    },
    whileHover: {
      y: -6,
      boxShadow: BOX_SHADOW,
      transition: {
        duration: 0.25,
        ease: "easeOut",
      },
    },
  };

  const getBoxTransition = (delay = 0) => ({
    opacity: {
      duration: 0.3,
      delay,
    },  
    scale: {
      type: "spring",
      stiffness: 260,
      damping: 18,
      delay,
    },
    y: {
      type: "spring",
      stiffness: 260,
      damping: 20,
      delay,
    },
  });

  return (
    <>
         <div className="max-w-7xl mx-auto px-6 py-30">
        <motion.div
          viewport={{ once: true, margin: "-120px" }}
          className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 sm:grid-cols-2 gap-6 lg:items-start "
        >
          <motion.div
            {...baseBoxMotion}
            transition={getBoxTransition(0.25)}
            className=" bg-[#FFFBEB] rounded-2xl border border-black/10 p-5 sm:p-5 lg:min-h-[240px] min-h-[180px] sm:min-h-[200px] lg:translate-y-20 flex flex-col justify-start"
          >
            <h5 className="mb-2 font-bold ">
              Advanced Charting &Analysis
            </h5>
            <span className="text-gray-500 text-md">
              Access professional technical tools, indicators, and multiple
              timeframes for accurate market analysis.
            </span>
          </motion.div>
          <motion.div
            {...baseBoxMotion}
            transition={getBoxTransition(0)}
            className="lg:col-span-2 flex justify-center rounded-2xl  lg:-translate-y-4"
          >
            <img
              src="/MT5/handPhone.png"
              alt="handPhone"
              className="inset-0 w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            {...baseBoxMotion}
            transition={getBoxTransition(0.25)}
            className="bg-black  min-h-[240px] rounded-2xl   lg:translate-y-20 border border-black/10"
          >
            <h5 className="text-white font-bold  p-6">
              Multi-Asset Trading
            </h5>
            <span className="block text-white/70 px-6 text-md">
              Trade Forex, Stock CFDs, Indices, Metals, Commodities, and Crypto
              — all from one unified platform.
            </span>
          </motion.div>
          <motion.div
            {...baseBoxMotion}
            transition={getBoxTransition(0.75)}
            className="bg-[#f4f4f8] min-h-[240px] border border-black/10 lg:-translate-y-31 rounded-2xl"
          >
            <h5 className="p-6 font-bold">
              Lightning-Fast Execution
            </h5>
            <span className="block text-gray-500 px-6 text-md">
              Execute orders instantly with one-click trading, optimized
              servers, and institutional-level infrastructure.
            </span>
          </motion.div>
          <motion.div
            {...baseBoxMotion}
            transition={getBoxTransition(1.0)}
            className="bg-[#f4f4f8] min-h-[240px] rounded-2xl border border-black/10 lg:-translate-y-6"
          >
            <h5 className="font-bold p-6">
              Automated Trading (EAs)
            </h5>
            <span className="block text-gray-500 px-6 text-md">
              Build or import Expert <br /> Advisors, run algorithmic
              strategies, and automate your trading 24/7.
            </span>
          </motion.div>
          <motion.div
            {...baseBoxMotion}
            transition={getBoxTransition(1.2)}
            className="bg-[#f4f4f8] min-h-[240px] rounded-2xl border border-black/10 lg:-translate-y-6"
          >
            <h5 className="font-bold p-6">
              Strategy Backtesting
            </h5>
            <span className="block text-gray-500 px-6 text-md">
              Test and optimize trading strategies using historical market data
              and advanced modeling tools.
            </span>
          </motion.div>
          <motion.div
            {...baseBoxMotion}
            transition={getBoxTransition(1.4)}
            className="bg-[#f4f4f8] min-h-[240px] rounded-2xl lg:-translate-y-31 border border-black/10"
          >
            <h5 className="font-bold p-6">
              Depth of Market (DOM)
            </h5>
            <span className="block text-gray-500 px-6 text-md">
              View real-time market depth, liquidity levels, and detailed order
              book information.
            </span>
          </motion.div>

          <motion.div
            {...baseBoxMotion}
            transition={getBoxTransition(1.6)}
            className="bg-black min-h-[240px] rounded-2xl lg:-translate-y-31 border border-black/10"
          >
            <h5 className="font-bold text-white p-6">
              Flexible Order Types
            </h5>
            <span className="block text-white/70 px-6 text-md">
              Place market, limit, stop, and trailing stop orders with full
              control and platform customizability.
            </span>
          </motion.div>

          <motion.div
            {...baseBoxMotion}
            transition={getBoxTransition(1.8)}
            className="bg-[#f4f4f8] min-h-[240px] rounded-2xl lg:-translate-y-7 border border-black/10"
          >
            <h5 className="font-bold p-6">
              Economic Calendar Integration
            </h5>
            <span className="block text-gray-500 px-6 text-md">
              Track global news and high-impact releases directly inside MT5.
            </span>
          </motion.div>
          <motion.div
            {...baseBoxMotion}
            transition={getBoxTransition(2.0)}
            className="bg-[#ECFDF5] min-h-[240px] rounded-2xl lg:-translate-y-7 border border-black/10"
          >
            <h5 className="font-bold p-6">
              Trade Anywhere
            </h5>
            <span className="block text-gray-500 px-6 text-md">
              Access your account on desktop, mobile, and web — fully synced and
              secure <br /> across all devices.
            </span>
          </motion.div>
          <motion.div
            {...baseBoxMotion}
            transition={getBoxTransition(2.2)}
            className="bg-[linear-gradient(132.61deg,#7A75D7_3.35%,rgba(122,117,215,0.1)_121.54%)]
    min-h-[240px] rounded-2xl lg:-translate-y-31 border border-black/10"
          >
            <div className="text-white text-2xl px-6 py-6">
              <h5 className="font-bold">Download Now</h5>
              <span className="flex gap-6 pt-2 ">
                <img src="/MT5/AndroidIcon.png" alt="androidIcon" />
                <img src="/MT5/AppleIcon.png" alt="AppleIcon" />
                <img src="/MT5/DesktopIcon.png" alt="DesktopIcon" />
              </span>
            </div>
            <div className="flex items-center px-7 mt-9">
              <img src="/MT5/downloadIcon.png" alt="downloadIcon" />
              <h5 className="text-white pl-3 ">
                Trading Platform
                <span className="text-black text-lg pl-1">MT5</span>
              </h5>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </>
  )
}

export default MT5CardText
