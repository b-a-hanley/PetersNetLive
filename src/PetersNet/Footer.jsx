import { churchName } from "./Config";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="rounded-lg shadow-sm m-4 nav">
      <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <Link
            href="/"
            className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
          >
            <span className="self-center text-2xl font-semibold whitespace-nowrap">
              {churchName}
            </span>
          </Link>
        </div>

        {/* Combined footer nav */}
        <div className="w-full mt-6">
          <ul className="grid grid-cols-2 gap-4 md:flex md:flex-wrap md:justify-center md:space-x-8">
            <li>
              <Link href="/our-story" className="block px-2 py-1 text-sm hover:text-primary">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/ben-hanley" className="block px-2 py-1 text-sm hover:text-primary">
                Our Team
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="block px-2 py-1 text-sm hover:text-primary">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/contact-us" className="block px-2 py-1 text-sm hover:text-primary">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/" className="block px-2 py-1 text-sm hover:text-primary">
                Church Websites
              </Link>
            </li>
            <li>
              <Link href="/" className="block px-2 py-1 text-sm hover:text-primary">
                Christian Website Builder
              </Link>
            </li>
            <li>
              <Link href="/" className="block px-2 py-1 text-sm hover:text-primary">
                Church Website Hosting
              </Link>
            </li>
            <li>
              <Link href="/maintenance" className="block px-2 py-1 text-sm hover:text-primary">
                Church Website Updates
              </Link>
            </li>
            <li>
              <Link href="/maintenance" className="block px-2 py-1 text-sm hover:text-primary">
                Church Website Maintenance
              </Link>
            </li>
            <li>
              <Link href="/maintenance" className="block px-2 py-1 text-sm hover:text-primary">
                Church Website Fixes
              </Link>
            </li>
          </ul>
        </div>

        <hr className="my-6 text-gray sm:mx-auto lg:my-8" />

        <div className="text-center space-y-1">
          <span className="block text-gray text-sm">07455335292</span>
          <Link
            href="mailto:benhanley321@gmail.com"
            className="block text-gray text-sm hover:text-primary"
          >
            benhanley321@gmail.com
          </Link>
          <span className="block text-sm text-gray">
            © {churchName}. All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
