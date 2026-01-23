"use client";

const StartTrade = () => {
    return (
        <div className="flex justify-center items-center lg:pt-16 md:pt-12 pt-5 px-4">
            <div className="max-w-6xl w-full">
                <section
                    className="w-full rounded-2xl bg-cover bg-center bg-no-repeat shadow-xl
                     flex items-center justify-center lg:py-16 md:py-12 py-5 px-5"
                    style={{ backgroundImage: "url(/Home/start-trading-bg.png)" }}>
                    <div className="text-center max-w-3xl px-4">
                    
                        <h3 className="font-bold text-primary-600 mb-5">
                            Ready to Start Trading?
                        </h3>

                        <p className=" leading-relaxed">
                            Open your account today and benefit from a 100% <br />
                            non-losable bonus, up to AED 5,000.
                        </p>

                        <button className="mt-6 px-8 py-3 rounded-full text-white text-lg font-medium bg-pink-button shadow-md shadow-primary-400  hover:scale-105 transition-transform duration-300">
                            Open Account
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default StartTrade;
