import Link from "next/link";
import { useRouter } from "next/router";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact Us" },
  { href: "/docs", label: "Docs" },
];

export default function Navbar() {
  const { pathname } = useRouter();

  return (
    <nav aria-label="Main navigation" className="border-b border-purple-200 bg-purple-100 px-6 py-3 text-purple-950 dark:border-purple-800 dark:bg-purple-950 dark:text-purple-100">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-start">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className="rounded px-2 py-1 text-sm font-medium hover:bg-purple-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:hover:bg-purple-900 dark:focus-visible:outline-purple-300 aria-[current=page]:underline aria-[current=page]:underline-offset-4"
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
