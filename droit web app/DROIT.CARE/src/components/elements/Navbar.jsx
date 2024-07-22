import { Link } from "react-router-dom";
import hamburger from "../../assets/images/hamburger.svg";
import logo from "../../assets/images/logo.png";
import externalLink from "../../assets/images/externalLink.svg";
import { SheetTrigger } from "@/components/ui/sheet";

const Navbar = () => {
	return (
		<header className="flex w-full items-center justify-between px-6 py-5">
			<Link to="/">
				<img src={logo} alt="logo" className="w-28 h-6" />
			</Link>
			<div className="flex items-center justify-end gap-4">
				<Link to="/contact" className="outline-none">
					<h2 className="text-[#1F2B5B] font-semibold flex items-center">
						<span>LET&apos;S TALK</span>
						<img src={externalLink} alt="link " />
					</h2>
					<div className="h-[1px] w-full bg-[#1f2b5b]"></div>
				</Link>
				<SheetTrigger className="cursor-pointer" asChild>
					<img src={hamburger} alt="hamburgur icon " />
				</SheetTrigger>
			</div>
		</header>
	);
};

export default Navbar;
