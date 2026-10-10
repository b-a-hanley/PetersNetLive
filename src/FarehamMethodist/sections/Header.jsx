import { useState } from "react";
import Logo from "../../../public/assets/FarehamMethodist/Logo.png";
import LogoBlue from "../../../public/assets/FarehamMethodist/Logo.png";
import { churchName, colour } from "../Config";

function MenuItem({ item, level = 0 }) {
  const [open, setOpen] = useState(false);

  const hasChildren = item.children && item.children.length > 0;

  return (
    <li className="relative group">
      <a
        href={item.path || "#"}
        onClick={(e) => {
          if (hasChildren) {
            e.preventDefault();
            setOpen(!open);
          }
        }}
        className={
  item.cta
    ? "block px-4 py-2 whitespace-nowrap bg-action text-colour rounded-lg shadow-lg hover:bg-action/80"
    : level === 0
      ? "block px-4 py-2 whitespace-nowrap text-nav hover:text-primary cursor-pointer"
      : "block px-4 py-2 whitespace-nowrap text-white hover:text-primary cursor-pointer"
}
      >
        <div className="flex items-center justify-between gap-2">
          {item.text}
          {hasChildren && (
            <span className="text-xs">
              {level === 0 ? "▼" : "▶"}
            </span>
          )}
        </div>
      </a>

      {hasChildren && (
        <>
          {/* Mobile submenu */}
          <ul
            className={`
              ${open ? "block" : "hidden"}
              md:hidden
              ml-4
              border-l
              border-gray-300
            `}
          >
            {item.children.map((child, index) => (
              <MenuItem
                key={index}
                item={child}
                level={level + 1}
              />
            ))}
          </ul>

          {/* Desktop submenu */}
          <ul
            className={`
              hidden md:block
              absolute
              ${
                level === 0
                  ? "left-0 top-full"
                  : "left-full top-0"
              }
              invisible
              opacity-0
              group-hover:visible
              group-hover:opacity-100
              bg-white
              shadow-lg
              rounded-md
              min-w-[200px]
              z-50
              transition-all
              duration-200
            `}
          >
            {item.children.map((child, index) => (
              <MenuItem
                key={index}
                item={child}
                level={level + 1}
              />
            ))}
          </ul>
        </>
      )}
    </li>
  );
}

export default function Header({ buttonArray = [] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <title>{churchName}</title>

      <meta
        name="description"
        content="Affordable church website design and Christian web development — mobile-friendly sites built to support ministries and grow God's Kingdom."
      />

      <meta charSet="utf-8" />

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
      />

      <link
        rel="icon"
        type="image/x-icon"
        href="/assets/Logo-flav.png"
      />

      <link
        rel="stylesheet"
        href={`/assets/css/${colour}.css`}
      />

      <nav className="nav">
        <div className="md:px-15 p-2 max-w-screen-xl flex flex-wrap items-center justify-between mx-auto">

          {/* Logo */}
          <a
            href="/"
            className="flex items-center space-x-3 rtl:space-x-reverse group"
          >
            <div className="relative py-2 h-8 w-4">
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
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center p-1.5 text-sm rounded-lg md:hidden bg-action group"
          >
            <span className="sr-only">
              Open main menu
            </span>

            <svg
              className="w-6 h-6 stroke-white group-hover:stroke-black transition-colors duration-200"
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

          {/* Navigation */}
          <div
            className={`
              ${isOpen ? "block" : "hidden"}
              w-full
              md:block
              md:w-auto
            `}
          >
            <ul className="font-medium flex flex-col md:flex-row md:space-x-8">
              {buttonArray.map((item, index) => (
                <MenuItem
                  key={index}
                  item={item}
                />
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}