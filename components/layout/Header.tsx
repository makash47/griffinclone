import DesktopHeader from "./DesktopHeader";
import  MobileHeader  from "./MobileHeader";

const Header = () => {
  return (
    <header>
      <div className="hidden lg:block">
        <DesktopHeader />
      </div>

      <div className="block lg:hidden">
        <MobileHeader/>
      </div>
    </header>
  );
};

export default Header;

