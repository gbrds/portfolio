import { sections } from "../content/sections";

export default function Navbar() {
  const links = sections.filter((s) => s.enabled && s.id !== "home");

  return (
    <header className="pt-8">
      <nav aria-label="Main">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="text-ink">
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
