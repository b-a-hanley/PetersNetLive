
import { useState } from "react";
import LogoBrownAlt from "/assets/shared/Logo-brown-alt.png";
import LogoBrown from "/assets/shared/Logo-brown.png";
import { churchName, colour } from "./Config";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Helmet>
        <title>PetersNet - Affordable Church Websites</title>
        <meta
          name="description"
          content="Affordable church website design and Christian web development — mobile-friendly sites built to support ministries and grow God's Kingdom."
        />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="icon"
          type="image/png"
          href="/assets/Logo-brown-flav.png"
        />
        <link rel="stylesheet" href={`/assets/css/${colour}.css`} />
      </Helmet>

      <nav className="nav">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-3">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse group">
            <div className="relative w-12 h-12">
              <img
                src={LogoBrown}
                alt="Logo"
                className="absolute inset-0 w-full h-full transition-opacity duration-300 group-hover:opacity-0"
              />
              <img
                src={LogoBrownAlt}
                alt="Logo Alt"
                className="absolute inset-0 w-full h-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </div>
            <span className="self-center text-2xl font-semibold">
              {churchName}
            </span>
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center p-2 ml-3 text-sm rounded-lg md:hidden bg-action group"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6 stroke-white group-hover:stroke-black hover:stroke-black transition-colors duration-200"
              fill="none"
              viewBox="0 0 20 20"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5h14M3 10h14M3 15h14"
              />
            </svg>
          </button>

          {/* Menu */}
          <div
            className={`${isOpen ? "" : "hidden"} w-full md:flex md:w-auto`}
            id="mobile-menu"
          >
            <ul className="font-medium flex flex-col md:flex-row md:space-x-8 mt-4 md:mt-0">
              <li>
                <Link to="/our-story" className="block px-4 py-2 text-nav hover:text-primary">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/ben-hanley" className="block px-4 py-2 text-nav hover:text-primary">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="block px-4 py-2 text-nav hover:text-primary">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/demo" className="block px-4 nav py-2 hover:text-primary">
                  Demo
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className="block px-4 py-2 bg-action nav rounded-lg shadow-lg text-white hover:bg-action/80"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
