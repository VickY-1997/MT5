import React from 'react'

const MT5OpenAccount = () => {
  return (
    <>
        <div className="flex items-center  justify-center px-4 sm:px-6 lg:px-20 py-20">
        <div className="bg-[#D3FC72] min-h-[284px] w-full max-w-[1184px] rounded-3xl bg-[url('/MT5/bgGreen.png')] bg-no-repeat bg-center bg-contain shadow-xl text-center sm:px-10">
          <h3 className="mt-15 text-[#917DEC]">
            Ready to Start Trading?
          </h3>
          <span className="block lg:text-xl  mt-3 ">
            Open your account today and benefit from a 100% <br /> non-losable
            bonus, up to AED 5,000.
          </span>
          <button className="text-white px-7 bg-[linear-gradient(90deg,rgba(128,101,255,1)_0%,rgba(211,77,244,1)_100%)] py-3 rounded-3xl mt-7 text-md shadow-lg">
            Open Account
          </button>
        </div>
      </div>
    </>
  )
}

export default MT5OpenAccount
