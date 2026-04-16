import Link from "next/link";
import Hamburger from "./Hamburger";
import SearchPanel from "./SearchPanel";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center h-16 text-white bg-brand-gray px-4 md:px-8">
      <Link
        href="/"
        className="text-[13px] font-nav font-bold tracking-[2.25px] md:text-[16px] lg:text-[20px] hover:text-gray-300"
      >
        Prime Selection
      </Link>
      <div className="hidden md:block">
        <SearchPanel />
      </div>
      <div className="hidden md:flex gap-8">
        <Link href="/cart" className="hover:text-gray-300">
          Cart{" "}
          <img
            src="/icons/cart.svg"
            alt="Cart Icon"
            className="invert inline w-4 h-4 ml-1.25"
          />
        </Link>
        <Link href="/login" className="hover:text-gray-300">
          Login{" "}
          <img
            src="/icons/profile.svg"
            alt="User Icon"
            className="invert inline w-4 h-4 ml-1.25"
          />
        </Link>
      </div>
      <div className="md:hidden">
        <Hamburger />
      </div>
    </nav>
  );
}
