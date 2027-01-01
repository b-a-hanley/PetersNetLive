import { useState } from "react";
import Logo from "/assets/PortsMethodist/Logo.png";
import LogoBlue from "/assets/PortsMethodist/Logo-blue.png";
import { churchName, colour } from "../Config";
import { Link } from "react-router-dom";

export default function Header({ buttonArray = [] }) {
  const [isOpen, setIsOpen] = useState(false);   // menu
  const [openIndex, setOpenIndex] = useState(null); // dropdown

  return (
    <>
      <title>{churchName}</title>
      <meta
        name="description"
        content="Affordable church website design and Christian web development — mobile-friendly sites built to support ministries and grow God's Kingdom."
      />
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="icon" type="image/x-icon" href="/assets/Logo-flav.png" />

      <link rel="stylesheet" href={`/assets/css/${colour}.css`} />

      <nav className="nav">
        <div className="md:px-15 p-2 not-odd:max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-">

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse group"> 
              <div className="relative py-2 pb-2 w-10 h-12">
              <img
                src={Logo}
                alt="Logo"
                className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                />
              <img
                src={LogoBlue}
                alt="Logo hover"
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </div>

            <span className="self-center text-xl md:text-2xl font-semibold text-white group-hover:text-primary">
              {churchName}
            </span>
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center p-1.5 text-sm rounded-lg md:hidden bg-action group"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6 stroke-white group-hover:stroke-black transition-colors duration-200"
              fill="none"
              viewBox="0 0 20 20"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h14M3 10h14M3 15h14" />
            </svg>
          </button>

          {/* Nav links (dynamic) */}
          <div className={`${isOpen ? "" : "hidden"} pb-1 pr-1 pl-1 md:pb-0 md:pr-0 md:pl-0 w-full md:flex md:w-auto`}>
            <ul className="font-medium flex flex-col md:flex-row md:space-x-8">
              {buttonArray.map((item, index) => (
              <li key={index} className="relative group"> 
                {/* Main link */}
                <Link
                  href={item.path || "#"}
                  onClick={(e) => {
                    if (item.children) {
                      e.preventDefault(); // stop navigation
                      setOpenIndex(openIndex === index ? null : index);
                    }
                  }}
                  className={
                    item.cta
                      ? "block px-4 py-2 bg-action text-white rounded-lg shadow-lg hover:bg-action/80"
                      : "block px-4 py-2 text-nav hover:text-primary cursor-pointer"
                  }
                >
                  {item.text}
                </Link>

                {/* Sub nav */}
                {item.children && (
                  <ul
                    className={`
                      ${openIndex === index ? "block" : "hidden"}
                      md:hidden
                      bg-white shadow-lg rounded-md
                    `}
                  >
                    {item.children.map((subItem, subIndex) => (
                      <li key={subIndex}>
                        <Link
                          href={subItem.path}
                          className="block px-4 py-2 text-black hover:bg-gray-100"
                        >
                          {subItem.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Desktop dropdown */}
                {item.children && (
                  <ul className="hidden md:absolute md:left-0 md:mt-1 md:block md:opacity-0 md:group-hover:opacity-100 md:group-hover:visible md:invisible bg-white shadow-lg rounded-md min-w-[160px] z-50 transition-all duration-200">
                    {item.children.map((subItem, subIndex) => (
                      <li key={subIndex}>
                        <Link
                          href={subItem.path}
                          className="block px-4 py-2 text-black hover:bg-gray-100"
                        >
                          {subItem.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

              </li>
            ))}
            </ul>
          </div>

        </div>
      </nav>
    </>
  );
}