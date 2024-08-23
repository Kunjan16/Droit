import { Link, NavLink } from "react-router-dom";
import { logo } from "../../assets/images";
import { SheetTrigger } from "@/components/ui/sheet";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import { IoIosMenu } from "react-icons/io";
import { useAuth } from "@/contexts/AuthContext";
import SearchOverlay from "./SearchOverlay";

const Navbar = () => {
	const { user, logout, isAuthenticated, isOpen, setIsOpen } = useAuth();

	const handleSeachOpen = () => {
		setIsOpen((prev) => !prev);
	};

	return (
		<header className="flex w-full items-center justify-between px-6 py-5 md:px-10">
			<SheetTrigger className="cursor-pointer desktop:hidden rounded-full items-center justify-center" asChild>
				<div className="relative">
					{user?.picture ? (
						<img src={user?.picture} alt="user profile" className="w-12 rounded-full" />
					) : (
						<FaUserCircle className="text-4xl text-[#1F2B5B]" />
					)}
					<div className="w-6 h-6 absolute flex rounded-full top-1/3 left-1/2 items-center justify-center bg-[#1F2B5B]">
						<IoIosMenu className="text-white text-lg" />
					</div>
				</div>
			</SheetTrigger>
			<Link to="/" className="mr-auto desktop:ml-0 ml-4">
				<img src={logo} alt="logo" className="w-28 h-6" />
			</Link>
			<ul className="hidden mr-auto desktop:flex items-center justify-center gap-8">
				<NavLink to="/about" className="text-base sensation-bold font-bold">
					About Us
				</NavLink>
				<NavLink to="/specialities" className="text-base sensation-bold font-bold">
					Specialties
				</NavLink>
				<NavLink to="/testinomials" className="text-base sensation-bold font-bold">
					Testimonials
				</NavLink>
				<NavLink to="/doctors" className="text-base sensation-bold font-bold">
					Doctor & Nurses Directory
				</NavLink>
				<NavLink to="/resource" className="text-base sensation-bold font-bold">
					Resources
				</NavLink>
				<NavLink to="/contact" className="text-base sensation-bold font-bold">
					Contact Us
				</NavLink>
				{isAuthenticated && (
					<NavLink to="/profile" className="text-base  sensation-bold font-bold">
						Profile
					</NavLink>
				)}
			</ul>
			<button className="py-2 px-1 mr-4 relative  md:block hidden bg-white rounded-lg">
				<FaSearch className="w-12" onClick={handleSeachOpen} />
				<SearchOverlay isOpen={isOpen} setIsOpen={setIsOpen} />
			</button>
			{!isAuthenticated && (
				<Link to="/login">
					<button className="blue-gradient py-3 px-9 text-white sensation-bold text-xs font-bold rounded-full">Sign In</button>
				</Link>
			)}
			{isAuthenticated && (
				<button
					onClick={() => logout()}
					className="blue-gradient hidden lg:block py-3 px-9 text-white sensation-bold text-xs font-bold rounded-full"
				>
					Logout
				</button>
			)}
		</header>
	);
};

export default Navbar;
