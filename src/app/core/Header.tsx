import Link from "next/link";
import Chomper from "../shared/components/Chomper";

// Services, Work and Story live on the home page. Contact is the footer, which every page has.
const links = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#story", label: "Story" },
  { href: "#contact", label: "Contact" },
];

const Header = () => (
  <header id="top">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-chomp focus:px-4 focus:py-2 focus:font-bold focus:text-night">
      Skip to content
    </a>
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
      <Link href="/" aria-label="Sarthak Chitade, home" className="chomp-on-hover -m-2 rounded-full p-2 text-chomp">
        <Chomper eye={false} className="h-7 w-7" />
      </Link>
      <nav aria-label="Main">
        <ul role="list" className="flex gap-x-4 text-sm min-[400px]:gap-x-5 sm:gap-x-8">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="inline-block py-3 text-paper underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-200 hover:decoration-chomp">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </header>
);

export default Header;
