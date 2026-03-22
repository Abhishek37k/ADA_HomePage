import Container from "../common/Container";
import Button from "../common/Button";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-black text-white border-b border-gray-800">
      <Container>
        <div className="flex items-center justify-between py-4">

          <div className="flex items-center gap-3">
            <img
              src="/images/logo1.png"
              alt="logo"
              className="w-10 h-10 object-contain"
            />
            <p className="text-lg tracking-wider font-medium">
              Ada Psychiatry
            </p>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm">

            <div className="flex items-center gap-1 cursor-pointer">
              <span>Who we are</span>
              <FiChevronDown className="text-sm mt-[2px]" />
            </div>

            <div className="flex items-center gap-1 cursor-pointer">
              <span>Who we treat</span>
              <FiChevronDown className="text-sm mt-[2px]" />
            </div>

            <p className="cursor-pointer">Services</p>

            <div className="flex items-center gap-1 cursor-pointer">
              <span>Resources</span>
              <FiChevronDown className="text-sm mt-[2px]" />
            </div>

            <Button className="px-6 py-2 text-sm">
              Book an Appointment
            </Button>

          </div>

          <div className="md:hidden">
            {open ? (
              <FiX size={24} onClick={() => setOpen(false)} />
            ) : (
              <FiMenu size={24} onClick={() => setOpen(true)} />
            )}
          </div>

        </div>

        {open && (
          <div className="md:hidden flex flex-col gap-4 pb-4 text-sm">
            <p>Who we are</p>
            <p>Who we treat</p>
            <p>Services</p>
            <p>Resources</p>
            <Button className="w-fit">Book an Appointment</Button>
          </div>
        )}

      </Container>
    </div>
  );
};

export default Navbar;