import React from 'react'

const MT5Accounts = () => {
  return (
    <>
        <div className="bg-[#FAFAFD] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* HEADING */}
          <div className="text-center">
            <h1 className="sm:text-4xl  text-gray-900">
              Accounts Designed For All Traders
            </h1>
            <p className="mt-4 sm:text-lg text-gray-500 max-w-3xl mx-auto">
              Choose an account type that matches your trading style, whether
              you prefer low spreads, swap-free conditions, or
              institutional-level pricing.
            </p>
          </div>

          {/* CARDS GRID */}
          <div className="text-center mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-7 items-stretch">
            {/* CARD 1 — LEFT FADE */}
            <div className="relative rounded-2xl overflow-hidden h-full min-h-[220px]">
              {/* BORDER */}
              <div className="absolute inset-0 rounded-2xl border border-black/10 z-0" />

              {/* LEFT FADE */}
              <div className="pointer-events-none absolute left-0 top-0 h-full w-40 bg-gradient-to-r from-[#FAFAFD] to-transparent z-20" />

              {/* CONTENT */}
              <div className="relative z-10 flex flex-col h-full bg-white p-10 rounded-2xl">
                <h6 className="font-bold text-lg text-gray-400">
                  Classic Account
                </h6>
                <span className="mt-2 text-sm text-gray-300">
                  Perfect for beginners and casual traders
                </span>
                <button className="mt-auto w-full rounded-full bg-gray-100 py-2 text-sm text-gray-400">
                  Open Account
                </button>
              </div>
            </div>

            {/* CARD 2 — POPULAR */}
            <div className="relative rounded-2xl h-full min-h-[220px] border-2 border-[#8B7CF8] bg-white p-8 shadow-lg flex flex-col">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#8B7CF8] px-4 py-1 text-xs text-white">
                ☆ Popular
              </span>

              <h6 className=" font-bold text-lg text-gray-900">
                Prime Account
              </h6>
              <span className="mt-2 text-md text-gray-500">
                For traders who prefer low spreads
              </span>
              <button className="mt-auto w-full rounded-full bg-gradient-to-r from-[#B7ADF7] to-[#7F69F0] py-2 text-sm text-white">
                Open Account
              </button>
            </div>

            {/* CARD 3 — NORMAL */}
            <div className="rounded-2xl h-full min-h-[220px] border border-black/10 bg-white p-6 flex flex-col">
              <h6 className="font-bold text-lg text-gray-900">
                Institutional Prime
              </h6>
              <span className="mt-2 text-md text-gray-500">
                For institutional-level pricing
              </span>
              <button className="mt-auto w-full rounded-full bg-gray-100 py-2 text-sm text-gray-700">
                Open Account
              </button>
            </div>

            {/* CARD 4 — RIGHT FADE */}
            <div className="relative rounded-2xl overflow-hidden h-full min-h-[220px]">
              {/* BORDER */}
              <div className="absolute inset-0 rounded-2xl border border-black/10 z-0" />

              {/* RIGHT FADE */}
              <div className="pointer-events-none absolute right-0 top-0 h-full w-40 bg-gradient-to-l from-[#FAFAFD] to-transparent z-20" />

              {/* CONTENT */}
              <div className="relative z-10 flex flex-col h-full bg-white p-6 rounded-2xl">
                <h6 className=" font-bold text-lg text-gray-400">
                  High Frequency Trading
                </h6>
                <span className="mt-2 text-md text-gray-300">
                  For algorithmic and HFT strategies
                </span>
                <button className="mt-auto w-full rounded-full bg-gray-100 py-2 text-sm text-gray-400">
                  Open Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default MT5Accounts
