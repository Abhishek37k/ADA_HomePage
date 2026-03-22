import Button from "../common/Button";

const services = [
  {
    title: "Psychiatric Evaluation",
    icon: "/images/icon1.png",
  },
  {
    title: "Medication Management",
    icon: "/images/icon2.png",
  },
  {
    title: "Supportive Psychotherapy",
    icon: "/images/icon3.png",
  },
  {
    title: "ADHD Screening",
    icon: "/images/icon4.png",
  },
  {
    title: "MAT Treatment",
    icon: "/images/icon5.png",
  },
  {
    title: "Gene Sight Testing",
    icon: "/images/icon6.png",
  },
];

const Services = () => {
  return (
    <section className="bg-[#FAF4E6] font-serif py-16 md:py-24">

      <div className="max-w-6xl mx-auto px-4 text-center">

        <h2 className="font-heading text-2xl md:text-4xl font-serif mb-12">
          Our Services
        </h2>

        <div className="
          grid 
          grid-cols-2 sm:grid-cols-3 md:grid-cols-6 
          gap-y-12 gap-x-6
          justify-items-center
        ">

          {services.map((item, index) => (
            <div key={index} className="flex flex-col items-center">

              <div className="
                w-20 h-20 md:w-24 md:h-24
                rounded-full
                bg-[#F3E7CF]
                flex items-center justify-center
                mb-4
              ">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="
                    w-8 md:w-10
                    object-contain
                  "
                />
              </div>

              <p className="
                font-heading
                text-sm md:text-base
                leading-snug
                max-w-[120px]
                text-center
              ">
                {item.title}
              </p>

            </div>
          ))}

        </div>

        <div className="mt-12">
          <Button>View our services →</Button>
        </div>

      </div>

    </section>
  );
};

export default Services;