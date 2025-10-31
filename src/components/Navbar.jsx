import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black text-gray-200 px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide text-white hover:text-gray-400 transition-colors"
        >
          Excel Analytics
        </Link>

        <div className="hidden md:flex space-x-8 items-center">
          {["Features", "About", "Contact"].map((item, i) => (
            <Link
              key={i}
              to="#"
              className="relative text-gray-300 hover:text-white after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-white after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </Link>
          ))}
          <Link
            to="/login"
            className="ml-4 bg-white text-black px-5 py-2 rounded-full font-medium shadow hover:bg-gray-200 transition"
          >
            Login
          </Link>
        </div>

        <button
          className="md:hidden text-gray-200"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu className="w-7 h-7" />
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden flex flex-col mt-4 space-y-3 bg-gray-900 rounded-lg p-4 shadow-lg">
          {["Features", "About", "Contact"].map((item, i) => (
            <Link
              key={i}
              to="#"
              className="text-gray-300 hover:text-white transition"
            >
              {item}
            </Link>
          ))}
          <Link
            to="/login"
            className="bg-white text-black px-5 py-2 rounded-full font-medium shadow hover:bg-gray-200 transition text-center"
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
