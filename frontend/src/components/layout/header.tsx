import { LogOut, UserRound } from "lucide-react";
import { useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { AccountAvatar } from "@/components/ui/account-avatar";
import { Button } from "@/components/ui/button";
import { useSessionStore } from "@/stores/session";
import type { Session } from "@/types/session";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/transacoes", label: "Transações" },
  { to: "/categorias", label: "Categorias" },
];

export function Header({ user }: { user: Session["user"] }) {
  const signOut = useSessionStore((state) => state.signOut);
  const menu = useRef<HTMLDetailsElement>(null);

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto grid max-w-[90rem] grid-cols-[1fr_auto] items-center px-4 py-3 sm:px-6 md:min-h-[68px] md:grid-cols-[1fr_auto_1fr] lg:px-12">
        <Link to="/" aria-label="Financy – dashboard" className="col-start-1 row-start-1 w-fit rounded focus-visible:outline-2 focus-visible:outline-brand-base">
          <img src="/logo.svg" alt="" width={101} height={24} />
        </Link>

        <nav aria-label="Navegação principal" className="col-span-2 col-start-1 row-start-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 pt-3 md:col-span-1 md:col-start-2 md:row-start-1 md:pt-0">
          {links.map(({ to, label }) => (
            <NavLink
              end={to === "/"}
              key={to}
              to={to}
              className={({ isActive }) => `rounded py-1 text-sm focus-visible:outline-2 focus-visible:outline-brand-base ${isActive ? "font-semibold text-brand-base" : "text-gray-600 hover:text-brand-base"}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <details ref={menu} className="relative col-start-2 row-start-1 justify-self-end md:col-start-3">
          <summary aria-label="Menu da conta" className="size-9 cursor-pointer list-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-base [&::-webkit-details-marker]:hidden">
            <AccountAvatar name={user.name} />
          </summary>
          <div className="absolute top-full right-0 z-10 mt-2 w-56 rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
            <p className="break-words text-sm font-semibold">{user.name}</p>
            <p className="mb-2 break-words text-xs text-gray-600">{user.email}</p>
            <NavLink
              to="/perfil"
              onClick={() => { if (menu.current) menu.current.open = false; }}
              className="mb-2 flex min-h-9 items-center justify-center gap-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-brand-base aria-[current=page]:text-brand-base"
            >
              <UserRound aria-hidden="true" className="size-4" /> Perfil
            </NavLink>
            <Button variant="outline" size="sm" className="w-full" onClick={signOut}>
              <LogOut aria-hidden="true" /> Sair
            </Button>
          </div>
        </details>
      </div>
    </header>
  );
}
