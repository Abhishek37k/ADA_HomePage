import Container from "../common/Container";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="bg-black text-white pt-16 pb-6">

      <Container>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          <div>
            <h3 className="text-[#C18C2C] font-serif text-lg mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>Who We Are</li>
              <li>What We Treat</li>
              <li>Services</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#C18C2C] font-serif text-lg mb-4">
              Resources
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>FAQs</li>
              <li>Blog</li>
              <li>Fees and Insurance</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#C18C2C] font-serif text-lg mb-4">
              Legal
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>Terms</li>
              <li>Privacy</li>
              <li>Return Policy</li>
              <li>Cookie Settings</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#C18C2C] font-serif text-lg mb-4">
              Business Hours
            </h3>
            <p className="text-gray-300 mb-2">Monday - Thursday</p>
            <p className="text-gray-300 mb-4">09:00 am - 4:00 pm</p>

            <h4 className="text-[#C18C2C] font-serif text-lg mb-2">
              For Careers
            </h4>
            <p className="text-gray-300 text-sm">
              Interested in joining the ADA Team?
            </p>
            <p className="text-gray-300 text-sm">
              Career@adapsychiatry.com
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/logo1.png"
                alt="logo"
                className="w-10 h-10 object-contain"
              />
              <h2 className="text-xl font-semibold tracking-wide">
                ADA PSYCHIATRY
              </h2>
            </div>

            <h3 className="text-[#C18C2C] font-serif mb-2">
              Locate us
            </h3>
            <p className="text-gray-300 text-sm mb-4">
              1820 E Ray Road, STE A107, Chandler, Arizona 85225
              <br />
              Phone: 480-526-9292
            </p>

            <h3 className="text-[#C18C2C] font-serif mb-2">
              Follow us
            </h3>

            <div className="flex gap-4 mt-2">
              <FaInstagram className="text-xl cursor-pointer hover:text-[#C18C2C]" />
              <FaFacebookF className="text-xl cursor-pointer hover:text-[#C18C2C]" />
              <FaTwitter className="text-xl cursor-pointer hover:text-[#C18C2C]" />
              <FaTiktok className="text-xl cursor-pointer hover:text-[#C18C2C]" />
              <FaLinkedinIn className="text-xl cursor-pointer hover:text-[#C18C2C]" />
            </div>
          </div>

        </div>

      </Container>

      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-400 text-sm">
        © Ada Psychiatry. All rights reserved.
      </div>

    </div>
  );
};

export default Footer;