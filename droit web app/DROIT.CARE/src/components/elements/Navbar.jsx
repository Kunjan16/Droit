import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import { SheetTrigger } from "@/components/ui/sheet";
import { FaUserCircle } from "react-icons/fa";
import { IoIosMenu } from "react-icons/io";

const Navbar = () => {
	return (
		<header className="flex w-full items-center justify-between px-6 py-5 md:px-16">
			<SheetTrigger className="cursor-pointer rounded-full items-center justify-center" asChild>
				<div className="relative">
					<FaUserCircle className="text-4xl text-[#1F2B5B]" />
					<div className="w-6 h-6 absolute flex rounded-full top-1/3 left-1/2 items-center justify-center bg-[#1F2B5B]">
						<IoIosMenu className="text-white text-lg" />
					</div>
				</div>
			</SheetTrigger>
			<Link to="/" className="mr-auto ml-4">
				<img src={logo} alt="logo" className="w-28 h-6" />
			</Link>
			<button className="blue-gradient py-4 px-9 text-white sensation-bold text-xs font-bold rounded-full">Sign In</button>
		</header>
	);
};

export default Navbar;
