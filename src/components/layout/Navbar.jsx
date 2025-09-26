import Image from "next/image";
import Logo from "../../../public/assets/images/Logo.png";
import Button from "../ui/Button";
import Link from "next/link";


const Navbar = () => {
  return (
    <nav className="py-5 flex justify-between items-center">
      {/* Logo */}
      <div>
        <Image src={Logo} alt="Logo" className="max-w-[147px]" />
      </div>

      {/* Button */}
      <div className="w-[142px]">
        <Link href="/register">
          <Button label="Get Started" />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;