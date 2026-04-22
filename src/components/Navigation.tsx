"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, Newspaper, GraduationCap, ShoppingBag } from "lucide-react";
import { clsx } from "clsx";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Prenota", href: "/prenota", icon: Calendar },
  { name: "News", href: "/news", icon: Newspaper },
  { name: "Corsi", href: "/corsi", icon: GraduationCap },
  { name: "Shop", href: "/shop", icon: ShoppingBag },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                "flex flex-col items-center justify-center w-full h-full space-y-1 text-xs",
                isActive ? "text-orange-500 font-medium" : "text-gray-500 hover:text-gray-900"
              )}
            >
              <item.icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
