import Anchor from "../components/ui/Anchor";
import BottomNavigation from "./BottomNavigation";
import Logo from "./Logo";
import {
  Search,
  User,
  ShoppingCart,
  LayoutDashboard,
  LogOut,
  UserPen,
} from "lucide-react";

function Dropdown({ isUserLogin = true }) {
  return isUserLogin ? (
    <div className="relative px-1 group hidden md:block">
      <button type="button" className="cursor-pointer">
        <User size={20} />
      </button>

      {/* Smooth dropdown */}
      <div className="absolute right-0 pt-2 top-full w-[250px] opacity-0 scale-95 translate-y-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 z-50 pointer-events-none group-hover:pointer-events-auto">
        <section className="flex flex-col gap-2 p-4 rounded-md bg-white border border-gray-200 shadow-lg">
          <div className="flex gap-2 mb-4 items-center">
            <section className="w-[50px] h-[50px] rounded-full bg-primary text-white flex justify-center items-center">
              <User size={26} strokeWidth={1.5} />
            </section>
            <div className="flex flex-col text-sm">
              <span>Shivam Mittal</span>
              <Anchor href="tel:+919997077644" className="text-primary">
                +91 9997077644
              </Anchor>
            </div>
          </div>

          <Anchor
            className="hover:pl-2"
            icon={<LayoutDashboard strokeWidth={1.5} size={18} />}
          >
            Dashboard
          </Anchor>
          <Anchor
            className="hover:pl-2"
            icon={<UserPen strokeWidth={1.5} size={18} />}
          >
            Profile
          </Anchor>
          <Anchor
            className="hover:pl-2"
            icon={<LogOut strokeWidth={1.5} size={18} />}
          >
            Logout
          </Anchor>
        </section>
      </div>
    </div>
  ) : (
    <Anchor className="px-3 py-1 bg-deep rounded-md btn-primary-bg hover:bg-light">
      Login
    </Anchor>
  );
}

function SearchBar() {
  return (
    <label className="w-full max-w-[calc(200px+10vw)] border border-gray-300 rounded items-center overflow-hidden hidden md:flex">
      <input
        type="search"
        className="py-1.5 px-3 w-full outline-none"
        placeholder="Search"
      />
      <div className="bg-primary h-full px-3 py-1.5 cursor-pointer">
        <Search className="text-white" strokeWidth={1.4} />
      </div>
    </label>
  );
}

function TopNavbar() {
  const isUserLogin = true;

  return (
    <>
      <nav className="w-full h-[calc(60px+1vw)] shadow ph flex justify-between items-center gap-6 bg-white z-50 relative">
        <Logo />

        <Anchor className="hidden md:block">Category</Anchor>
        <SearchBar />
        <Dropdown />

        <Anchor className="w-[40px] h-[40px] min-w-[40px] min-h-[40px] rounded-full justify-center items-center text-light bg-secondary hidden md:flex">
          <ShoppingCart size={18} strokeWidth={1.5} />
        </Anchor>

        <button type="button" className="cursor-pointer px-1 block md:hidden">
          <Search strokeWidth={1.2} />
        </button>
      </nav>

      <BottomNavigation />
    </>
  );
}

export default TopNavbar;
