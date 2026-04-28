import Link from "next/link";
import { Activity, Map, LayoutDashboard, Flag, Users, FileText, Heart } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-40 glass-nav px-6 py-4 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2 group">
        <Logo size="sm" showText={false} />
        <span className="font-display font-bold text-xl tracking-wider text-text group-hover:text-primary transition-colors mt-0.5">
          CASCAID
        </span>
      </Link>
      
      <div className="hidden md:flex items-center gap-8">
        <NavLink href="/map" icon={<Map className="w-4 h-4" />} text="Live Map" />
        <NavLink href="/dashboard" icon={<LayoutDashboard className="w-4 h-4" />} text="Dashboard" />
        <NavLink href="/report" icon={<Flag className="w-4 h-4" />} text="Report Need" />
        <NavLink href="/volunteer" icon={<Users className="w-4 h-4" />} text="Volunteer" />
        <NavLink href="/coordinator" icon={<FileText className="w-4 h-4" />} text="NGO Panel" />
        <NavLink href="/impact" icon={<Heart className="w-4 h-4" />} text="Impact" />
      </div>

      <div className="md:hidden">
        {/* Mobile menu toggle could go here, omitting for brevity */}
      </div>
    </nav>
  );
}

function NavLink({ href, icon, text }: { href: string; icon: React.ReactNode; text: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 text-sm font-medium text-text-muted hover:text-primary transition-colors duration-200">
      {icon}
      <span>{text}</span>
    </Link>
  );
}
