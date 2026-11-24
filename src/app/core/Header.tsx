const links = [
    { href: "#experience", label: "Experience" },
    { href: "#work", label: "Work" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
];

const Header = () => {
    return(
        <header className="bg-black">
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-yellow-400 focus:text-black focus:px-3 focus:py-2 focus:font-semibold">
                Skip to content
            </a>
            <nav aria-label="Main" className="px-4 sm:px-8 max-w-6xl mx-auto">
                <ul className="flex justify-end gap-x-6 text-sm">
                    {links.map((l) => (
                        <li key={l.href}>
                            <a href={l.href} className="inline-block py-3 text-gray-400 hover:text-yellow-400 focus-visible:text-yellow-400 transition-colors">{l.label}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    )
}

export default Header;
