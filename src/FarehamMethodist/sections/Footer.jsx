import { churchName, email, telephone } from "../Config";
import { Link } from "react-router-dom";

export default function Footer({ buttonArray = [] }) {
  return (
    <footer className="rounded-lg shadow-sm m-2 nav">
      <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
        
        {/* Brand */}
        <div className="sm:flex sm:items-center sm:justify-between">
          <Link
            href="/"
            className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
          >
            <span className="self-center text-2xl text-nav font-semibold whitespace-nowrap">
              {churchName}
            </span>
          </Link>
        </div>

        {/* Dynamic nav */}
        <div className="w-full mt-6">
          <ul className="grid grid-cols-2 gap-4 md:flex md:flex-wrap md:justify-center md:space-x-8">
            {buttonArray.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.path}
                  className="block px-2 py-1 text-sm text-nav hover:text-primary"
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <hr className="my-6 text-gray sm:mx-auto lg:my-8" />

        {/* Contact */}
        <div className="text-center space-y-1">
          <span className="block text-gray text-sm">{telephone}</span>

          <Link
            href={`mailto:${email}`}
            className="block text-gray text-sm text-nav hover:text-primary"
          >
            {email}
          </Link>

          <span className="block text-sm text-gray">
            © {churchName}. All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}