import Container from "../common/Container";
import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const data = [
  {
    title: "Convenient access",
    content:
      "We Offer In-Person And Virtual Psychiatry Services Where You Can Meet Your Provider In Person Or At The Convenience Of Your Own Home.",
  },
  {
    title: "Concierge approach",
    content: "",
  },
  {
    title: "High quality service",
    content: "",
  },
  {
    title: "Trusted and empathic providers",
    content: "",
  },
];

const WhyChoose = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="bg-[#E9E0D0] py-16 md:py-24 font-serif">
      <Container>
        <div className="grid md:grid-cols-2 gap-10 items-center">


          <div className="relative w-full">


            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#C18C2C]"></div>


            <img
              src="/images/whychoose.png"
              alt="why choose"
              className="relative z-10 w-full h-[280px] md:h-[420px] object-cover"
            />
          </div>


          <div>
            <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8">
              Why Should You Choose <br /> Ada Psychiatry?
            </h2>


            <div className="space-y-6">
              {data.map((item, index) => (
                <div key={index} className="border-b border-[#C18C2C] pb-4">


                  <div
                    onClick={() => toggle(index)}
                    className="flex items-start gap-4 cursor-pointer"
                  >

                    <div className="mt-1 text-xl">
                      {activeIndex === index ? <FiMinus /> : <FiPlus />}
                    </div>


                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-medium">
                        {item.title}
                      </h3>


                      {activeIndex === index && item.content && (
                        <p className="mt-4 text-gray-700 leading-relaxed max-w-md">
                          {item.content}
                        </p>
                      )}
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
};

export default WhyChoose;