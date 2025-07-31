import { Link } from "react-router-dom";
import logo from "../assets/aladinn_logo.png";
const Header = () => {
  return (
    <header className="bg-blue-800 shadow-md">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <img src={logo} className="text-2xl size-1/12 font-bold text-indigo-600" />

        {/* Nav Links */}
        <div className="flex space-x-6 text-white font-medium">
          <Link to="/">
            <button className="hover:text-indigo-600">HOME</button>
          </Link>
          <Link to="/Aboutpage">
            <button className="hover:text-indigo-600">ABOUT US</button>
          </Link>
          <Link to="/">
            <button className="hover:text-indigo-600">SERVICE</button>
          </Link>
          <Link to="/">
            <button className="hover:text-indigo-600">PROJECTS</button>
          </Link>
          <Link to="/">
            <button className="hover:text-indigo-600">CONTACT</button>
          </Link>
        </div>
        {/* <ul className="flex space-x-6 text-gray-700 font-medium">
          <li><a href="#home" className="hover:text-indigo-600">HOME</a></li>
          <li><a href="#about" className="hover:text-indigo-600">ABOUT US</a></li>
          <li><a href="#services" className="hover:text-indigo-600">SERVICES</a></li>
          <li><a href="#projects" className="hover:text-indigo-600">PROJECTS</a></li>
          <li><a href="#blog" className="hover:text-indigo-600">BLOG</a></li>
        </ul> */}
      </nav>

      {/* Headings */}
      <div className="text-center py-12 px-4">
        <h1 className="text-3xl sm:text-4xl md:text-4xl font-bold text-white">
          Shaping the Future of Digital Landscapes in Africa
        </h1>
        <h3 className="mt-4 text-lg sm:text-xl text-white max-w-2xl mx-auto">
          Innovare Tech is committed to driving technological change with
          innovative solutions
        </h3>
      </div>
    </header>
  );
};

export default Header;
