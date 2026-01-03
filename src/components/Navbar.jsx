import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-black text-white px-6 py-4">
      <ul className="flex gap-6 items-center">
        <li>
          <Link to="/" className="hover:text-gray-400 transition">
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-gray-400 transition">
            About
          </Link>
        </li>
        <li>
          <Link to="/product" className="hover:text-gray-400 transition">
            Product
          </Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-gray-400 transition">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
