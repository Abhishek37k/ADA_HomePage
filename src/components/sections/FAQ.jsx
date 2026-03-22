import Container from "../common/Container";
import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqs = [
  {
    question: "Is Ada psychiatry confidential?",
    answer:
      "We Offer In-Person And Virtual Psychiatry Services Where You Can Meet Your Provider In Person Or At The Convenience Of Your Own Home.",
  },
  {
    question: "What is the best way to schedule a appointment?",
    answer: "",
  },
  {
    question: "Do you prescribe controlled substance medication?",
    answer: "",
  },
  {
    question: "How long does the initial appointment take?",
    answer: "",
  },
];

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="bg-[#E9E0D0] font-serif py-16 md:py-24">
      <Container>

        <h2 className="text-3xl md:text-5xl font-serif text-center mb-12">
          Frequently asked questions
        </h2>

        <div className="max-w-6xl mx-auto">

          {faqs.map((item, index) => (
            <div key={index} className="border-b border-[#D6C8A5] py-6">

              <div
                onClick={() => toggle(index)}
                className="flex items-start gap-4 cursor-pointer"
              >
                {/* ICON */}
                <div className="mt-1 text-xl text-black">
                  {activeIndex === index ? <FiMinus /> : <FiPlus />}
                </div>

                <h3 className="text-lg md:text-xl font-semibold">
                  {item.question}
                </h3>
              </div>

              {activeIndex === index && item.answer && (
                <p className="mt-4 text-gray-700 leading-relaxed pl-8">
                  {item.answer}
                </p>
              )}
            </div>
          ))}

        </div>

        <div className="flex justify-center mt-12">
          <button className="px-8 py-3 rounded-full text-black font-semibold bg-gradient-to-r from-[#C18C2C] via-[#FCF38A] to-[#C18C2C] hover:opacity-90 transition">
            See all FAQ →
          </button>
        </div>

      </Container>
    </div>
  );
};

export default Faq;