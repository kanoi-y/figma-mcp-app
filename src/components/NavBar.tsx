import Image from "next/image";
import Link from "next/link";

const navItems = [
  { name: "About us", href: "#" },
  { name: "Services", href: "#" },
  { name: "Case Studies", href: "#" },
  { name: "Blog", href: "#" },
  { name: "How it Works", href: "#" },
  { name: "Hire", href: "#" },
];

export default function NavBar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-[0_4px_40px_rgba(0,0,0,0.1)] z-50">
      <div className="mx-auto max-w-[1440px] px-[25px] py-[10px] flex items-center justify-between">
        {/* Brand/Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/assets/logo.svg"
            alt="Brand Logo"
            width={180}
            height={59}
            priority
          />
        </Link>

        {/* Navigation Items */}
        <div className="hidden md:flex items-center gap-[61px]">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-[16px] font-medium text-[#4A5568] hover:text-black transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          href="#"
          className="flex items-center justify-center px-[25px] py-[14px] rounded-[5px] bg-linear-to-bl from-[#6675F7] to-[#57007B] text-[#FAFAFA] text-[14px] font-semibold hover:opacity-90 transition-opacity"
        >
          Contact us
        </Link>
      </div>
    </nav>
  );
}
