import Container from "../common/Container";

const steps = [
  {
    icon: "/images/step1.png",
    title: "01",
    desc: "Schedule an appointment",
  },
  {
    icon: "/images/step2.png",
    title: "02",
    desc: "Connect with your provider",
  },
  {
    icon: "/images/step3.png",
    title: "03",
    desc: "Discuss your comprehensive assessment",
  },
  {
    icon: "/images/step4.png",
    title: "04",
    desc: "Receive your individualized treatment plan",
  },
];

const Steps = () => {
  return (
    <div className="bg-black py-12 md:py-16 relative overflow-hidden">

      <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-[#C18C2C] via-[#FCF38A] to-[#C18C2C]" />

      <div className="absolute bottom-0 left-0 w-full h-[4px] bg-gradient-to-r from-[#C18C2C] via-[#FCF38A] to-[#C18C2C]" />

      <Container>

        <h2 className="text-center text-3xl md:text-5xl font-serif mb-12 bg-gradient-to-r from-[#C18C2C] via-[#FCF38A] to-[#C18C2C] text-transparent bg-clip-text">
          Four Simple Steps To <br /> Get Started
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-4 relative">

          {steps.map((step, index) => (
            <div key={index} className="text-center relative">

              <img
                src={step.icon}
                alt="step"
                className="mx-auto mb-3 w-12 h-12 object-contain"
              />

              <h3 className="text-xl md:text-2xl font-semibold mb-2 bg-gradient-to-r from-[#C18C2C] via-[#FCF38A] to-[#C18C2C] text-transparent bg-clip-text">
                {step.title}
              </h3>

              <p className="text-gray-300 text-sm md:text-base max-w-[200px] mx-auto">
                {step.desc}
              </p>

              {index !== steps.length - 1 && (
                <div className="hidden md:block absolute top-5 left-[55%] w-[90%]">
                  <div className="border-t border-dashed border-gray-500 mx-6"></div>
                </div>
              )}


            </div>
          ))}

        </div>

        <div className="flex justify-center mt-12">
          <button className="px-8 py-3 rounded-full text-black font-semibold bg-gradient-to-r from-[#C18C2C] via-[#FCF38A] to-[#C18C2C] hover:opacity-90 transition">
            Schedule a Call →
          </button>
        </div>

      </Container>
    </div>
  );
};

export default Steps;