import Logo from "./logo"
import NavLinks from "./navlink"
import Notifications from "./notifications"
import Settings from "./settings"
import SymbolSearch from "./symbolsearch"
export default function Header() {
    return (
        <header className="w-full flex items-center justify-between px-6 py-2 bg-white border-b border-gray-100">
            {/* Logo left */}
            <div className="flex items-center min-w-max font-bold text-lg">
                <Logo />
            </div>

            {/* Nav links center */}
            <nav className="flex-1 flex justify-center">
                <NavLinks />
            </nav>

            {/* Right section: search, icons, connect button */}
            <div className="flex items-center gap-2 min-w-max">
                <SymbolSearch />
                <Notifications />
                <Settings />
                <button className="ml-4 py-1 px-4 font-bold bg-gray-100 rounded-md hover:bg-gray-200 transition-colors border border-gray-200">Connect Wallet</button>
            </div>
        </header>
    );
}