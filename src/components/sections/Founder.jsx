import Button from "../common/Button";

const Founder = () => {
  return (
    <section className="bg-[#F7EED9] py-16 md:py-24 relative overflow-hidden">

      <div className="max-w-6xl mx-auto px-4">

        <div className="flex flex-col md:flex-row md:items-center">

          <div className="z-10 flex justify-center md:block">
            <img
              src="/images/founder.png"
              alt="Founder"
              className="
                w-[260px] sm:w-[300px] md:w-[490px]
                rounded-2xl shadow-lg
                mb-6 md:mb-0
              "
            />
          </div>

          <div
            className="
              flex-1
             border-2 border-[#DAA520]
              rounded-[24px] md:rounded-[32px]
              bg-transparent

              ml-0 p-6 text-center

              md:ml-[-90px] md:pl-32 md:pr-16 md:py-14 md:text-left
            "
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading mb-3 md:mb-4">
              Meet The Founder
            </h2>

            <p className="text-lg md:text-xl font-semibold mb-1">
              Lakeisha Appleton
            </p>

            <p className="text-xs md:text-sm text-gray-600 mb-4 md:mb-6">
              FNP-C, PMHNP- BC
            </p>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed max-w-xl mx-auto md:mx-0">
              “Mental health problems don’t define who you are. They are
              something you experience. You walk in the rain and you feel
              the rain, but, importantly, YOU ARE NOT THE RAIN.” — Matt Haig
            </p>

            <div className="mt-6 md:mt-8 flex justify-center md:justify-start">
              <Button>Learn More →</Button>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 120" className="w-full">
          <path
            fill="#FAF4E6"
            d="
              M0,60 
              C120,40 240,80 360,60 
              C480,40 600,80 720,60 
              C840,40 960,80 1080,60 
              C1200,40 1320,80 1440,60 
              L1440,120 
              L0,120 
              Z
            "
          />
        </svg>
      </div>

    </section>
  );
};

export default Founder;