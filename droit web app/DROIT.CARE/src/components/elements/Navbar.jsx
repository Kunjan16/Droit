import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import { SheetTrigger } from "@/components/ui/sheet";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import { IoIosMenu } from "react-icons/io";

const Navbar = () => {
	return (
		<header className="flex w-full items-center justify-between px-6 py-5 md:px-10">
			<SheetTrigger className="cursor-pointer desktop:hidden rounded-full items-center justify-center" asChild>
				<div className="relative">
					<FaUserCircle className="text-4xl text-[#1F2B5B]" />
					<div className="w-6 h-6 absolute flex rounded-full top-1/3 left-1/2 items-center justify-center bg-[#1F2B5B]">
						<IoIosMenu className="text-white text-lg" />
					</div>
				</div>
			</SheetTrigger>
			<Link to="/" className="mr-auto desktop:ml-0 ml-4">
				<img src={logo} alt="logo" className="w-28 h-6" />
			</Link>
			<ul className="hidden mr-auto desktop:flex items-center justify-center gap-4">
				<Link to="/about" className="text-base font-bold">
					About Us
				</Link>
				<Link to="/specialities" className="text-base font-bold">
					Specialties
				</Link>
				<Link to="/testinomials" className="text-base font-bold">
					Testimonials
				</Link>
				<Link to="/doctors" className="text-base font-bold">
					Doctor & Nurses Directory
				</Link>
				<Link to="/resource" className="text-base font-bold">
					Resources
				</Link>
				<Link to="/contact" className="text-base font-bold">
					Contact Us
				</Link>
			</ul>
			<button className="py-2 px-1 mr-4  md:block hidden bg-white rounded-lg">
				<FaSearch className="w-12" />
			</button>
			<button className="blue-gradient py-3 px-9 text-white sensation-bold text-xs font-bold rounded-full">Sign In</button>
		</header>
	);
};

export default Navbar;
