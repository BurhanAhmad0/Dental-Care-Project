import React, { useState } from "react";
import { Link } from "react-router-dom";
import { RiMenuLine } from "react-icons/ri";
import { IoIosSearch } from "react-icons/io";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <header>
        <div className="topHeader relative z-20 bg-white flex items-center justify-between px-5 md:px-10 lg:px-20 py-5 border-b border-gray-300">
          <div className="right">
            <h1 className="text-3xl font-bold text-blue-700">
              <Link to={"/"}>Dental Care</Link>
            </h1>
          </div>

          <div className="right flex items-center gap-6">
            {!isSearchOpen && (
              <ul className="hidden md:flex gap-4">
                <li>
                  <button className="w-36 py-2 cursor-pointer font-medium bg-blue-700 rounded-md text-white hover:bg-blue-700/75 transition-all duration-300">
                    Book Now
                  </button>
                </li>
                <li>
                  <button className="w-36 py-2 cursor-pointer font-medium bg-blue-700 rounded-md text-white hover:bg-blue-700/75 transition-all duration-300">
                    Enquiry Now
                  </button>
                </li>
                <li>
                  <button className="hidden mlg:block w-36 py-2 cursor-pointer font-medium bg-blue-700 rounded-md text-white hover:bg-blue-700/75 transition-all duration-300">
                    Call Now
                  </button>
                </li>
              </ul>
            )}

            {/* Search Box */}
            {isSearchOpen && (
              <div className="searchBox hidden sm:block bg-gray-300 rounded-md w-64">
                <input
                  className="w-full outline-none px-3 py-2"
                  autoComplete="off"
                  placeholder="Search"
                  type="search"
                  name="search"
                  id="search"
                />
              </div>
            )}

            <div className="actionBtns flex items-center gap-4">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="search cursor-pointer"
              >
                <IoIosSearch size={25} />
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="block md:hidden"
              >
                <RiMenuLine size={25} />
              </button>
            </div>
          </div>
        </div>

        <nav className="navLinks hidden md:block bg-blue-700 text-white px-5 md:px-10 lg:px-20 py-7">
          <ul className="text-xs md:text-sm font-medium flex items-center justify-center gap-7.5">
            <li>
              <Link to={"/services"} className="hover:underline">
                Services
              </Link>
            </li>
            <li>
              <Link to={"/services/implants"} className="hover:underline">
                Dental Implants
              </Link>
            </li>
            <li>
              <Link to={"/services/makeover"} className="hover:underline">
                Cosmetic Makeover
              </Link>
            </li>
            <li>
              <Link to={"/services/whitening"} className="hover:underline">
                Teeth Whitening
              </Link>
            </li>
            <li>
              <Link to={"/services/patients"} className="hover:underline">
                Nervous Patients
              </Link>
            </li>
            <li>
              <Link to={"/offers"} className="hover:underline">
                Dental Offers
              </Link>
            </li>
            <li>
              <Link to={"/gallery"} className="hover:underline">
                Smile Gallery
              </Link>
            </li>
            <li>
              <Link to={"/videos"} className="hover:underline">
                Dental Videos
              </Link>
            </li>
            <li>
              <Link to={"/blog"} className="hover:underline">
                Blog
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        className={`mobileMenu block md:hidden absolute top-19 left-0 z-10 bg-blue-700 w-full px-10 pb-10 ${
          isMenuOpen ? "translate-y-0" : "-translate-y-full"
        } transition-all duration-300`}
      >
        <ul className="flex flex-col gap-8 py-10 font-medium text-white">
          <li>
            <Link to={"/services"} className="hover:underline">
              Services
            </Link>
          </li>
          <li>
            <Link to={"/services/implants"} className="hover:underline">
              Dental Implants
            </Link>
          </li>
          <li>
            <Link to={"/services/makeover"} className="hover:underline">
              Cosmetic Makeover
            </Link>
          </li>
          <li>
            <Link to={"/services/whitening"} className="hover:underline">
              Teeth Whitening
            </Link>
          </li>
          <li>
            <Link to={"/services/patients"} className="hover:underline">
              Nervous Patients
            </Link>
          </li>
          <li>
            <Link to={"/offers"} className="hover:underline">
              Dental Offers
            </Link>
          </li>
          <li>
            <Link to={"/gallery"} className="hover:underline">
              Smile Gallery
            </Link>
          </li>
          <li>
            <Link to={"/videos"} className="hover:underline">
              Dental Videos
            </Link>
          </li>
          <li>
            <Link to={"/blog"} className="hover:underline">
              Blog
            </Link>
          </li>
        </ul>

        <div className="actionBtns flex gap-4">
          <button className="w-36 py-2 cursor-pointer font-medium bg-white rounded-md text-black hover:bg-white/75 transition-all duration-300">
            Book Now
          </button>
          <button className="w-36 py-2 cursor-pointer font-medium bg-white rounded-md text-black hover:bg-white/75 transition-all duration-300">
            Call Now
          </button>
        </div>
      </div>

      {/* Search Div */}
      {isSearchOpen && (
        <div className="searchDiv bg-blue-700 py-5 px-5 flex justify-center items-center sm:hidden">
          <div className="searchBox bg-gray-300/85 rounded-md w-full">
            <input
              className="w-full outline-none px-3 py-2"
              autoComplete="off"
              placeholder="Search"
              type="search"
              name="search"
              id="search"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
