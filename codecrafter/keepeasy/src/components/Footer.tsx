import { House, Phone, Store } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="p-2 m-2 mt-3 flex justify-center sm:justify-between md:justify-center lg:justify-center">
      <ul className="flex flex-row gap-6">
        {/* Home */}
        <li
          className="text-center hover:font-semibold cursor-pointer delay-150 duration-300"
          title="Go Home"
        >
          <Link to="/" className="flex flex-col items-center">
            <House className="w-6 h-6" />
            <span>Home</span>
          </Link>
        </li>

        {/* About */}
        <li
          className="text-center hover:font-semibold cursor-pointer delay-150 duration-300"
          title="About Us"
        >
          <Link to="/about" className="flex flex-col items-center">
            <Store className="w-6 h-6" />
            <span>About</span>
          </Link>
        </li>

        {/* Contact */}
        <li
          className="text-center hover:font-semibold cursor-pointer delay-150 duration-300"
          title="Contact Us"
        >
          <Link to="/contact" className="flex flex-col items-center">
            <Phone className="w-6 h-6" />
            <span>Contact</span>
          </Link>
        </li>
      </ul>
    </footer>
  );
}
