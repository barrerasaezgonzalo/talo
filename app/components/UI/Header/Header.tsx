import { Session } from "./Session";
import { Logo } from "./Logo";
import { Nav } from "./Nav";

export function Header() {
  return (
    <header className="w-full border-b border-neutral-700 bg-neutral-800 py-3">
      <div className="mx-auto flex w-full max-w-6xl items-center px-4">
        <Logo />
        <nav className="ml-auto hidden items-center gap-8 md:flex">
          <Nav />
        </nav>
        <Session />
      </div>
    </header>
  );
}
