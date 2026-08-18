import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Inicio" },
  { href: "/pendientes", label: "Pendientes" },
  { href: "/ideas", label: "Ideas" },
];

export default function NavBar({ userInitials }: { userInitials: string }) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-brand-light flex items-center justify-center">
          <span className="text-brand-dark text-lg">🌿</span>
        </div>
        <span className="font-medium">Fresh & Nuts</span>
      </div>

      <nav className="flex gap-5 text-sm text-neutral-500">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="hover:text-neutral-900 transition"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center text-xs font-medium">
        {userInitials}
      </div>
    </div>
  );
}
