/* eslint-disable no-unused-vars */
import { SheetClose, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { IoIosClose, IoIosLogOut } from "react-icons/io";
import { logowhite } from "@/assets/images";
import { Separator } from "@/components/ui/separator";
import { Link, NavLink } from "react-router-dom";
import { FaUserCircle, FaPen } from "react-icons/fa";
import { useAuth } from "@/contexts/AuthContext";

const Sidebar = () => {
	const { user, logout, isAuthenticated } = useAuth();
	return (
		<nav className="w-full h-auto relative">
			<SheetContent side={"left"} className="w-full no-scrollbar h-auto sm:w-full bg-[#E4EBF2] overflow-y-auto flex flex-col">
				<SheetHeader className="w-full bg-[#1F2B5B] rounded-xl flex items-center justify-between px-3 pl-6 py-3 flex-row">
					<SheetClose asChild>
						<Link to="/">
							<img src={logowhite} alt="logo" className="w-20" />
						</Link>
					</SheetClose>
					<SheetClose asChild className="mt-0 m-0">
						<IoIosClose style={{ margin: 0 }} className="text-white -mt-5 text-4xl cursor-pointer" />
					</SheetClose>
				</SheetHeader>
				<div className="w-full px-0 pb-6   flex-grow">
					{isAuthenticated && (
						<div className="w-full rounded-xl py-4 mb-4 mt-2 pl-4 bg-white flex items-center justify-start relative gap-1">
							{user?.picture ? (
								<img src={user?.picture} alt="user profile" className="w-16 rounded-full mr-2 self-start" />
							) : (
								<FaUserCircle className="text-6xl mr-2" />
							)}
							<div className="flex w-8/12 flex-col items-start justify-start gap-1">
								<h3 className="font-bold sensation-bold text-lg">{user?.name}</h3>
								{user?.contact && <p className="text-sm text-gray-600">{user?.contact}</p>}
								<div className="bg-gray-200 w-full rounded-full h-2.5">
									<div className="blue-gradient h-2.5 rounded-full" style={{ width: "100%" }}></div>
								</div>
								<p className="text-sm text-gray-600">
									Your Profile is <span className="text-[#1F2B5B] font-bold">100% </span>Complete
								</p>
							</div>
							<SheetClose asChild className="mt-0 m-0">
								<Link to="/profile">
									<FaPen className="absolute top-5 right-6 text-gray-400 cursor-pointer" />
								</Link>
							</SheetClose>
						</div>
					)}
					<SheetClose asChild>
						<NavLink to="/about" className="text-xl sensation-bold font-bold">
							About Us
						</NavLink>
					</SheetClose>
					<Separator className="my-2 w-full bg-[#1F2B5B] h-[1px] mx-auto" />
					<SheetClose asChild>
						<NavLink to="/specialities" className="text-xl sensation-bold font-bold">
							Specialities
						</NavLink>
					</SheetClose>
					<ul className="flex my-1 mb-2 gap-1 items-start justify-center flex-col pl-3">
						<SheetClose asChild>
							<NavLink to="/specialties/dermatology">
								<li className="text-base font-normal">Dermatology</li>
							</NavLink>
						</SheetClose>
						<SheetClose asChild>
							<NavLink to="/specialties/maternity">
								<li className="text-base font-normal">Maternity Care</li>
							</NavLink>
						</SheetClose>
					</ul>

					<Separator className="my-2 w-full bg-[#1F2B5B] h-[1.5px] mx-auto" />
					<SheetClose asChild>
						<NavLink to="/doctors" className="text-xl sensation-bold font-bold">
							Doctors & Nurses Directory
						</NavLink>
					</SheetClose>
					<Separator className="my-2 w-full bg-[#1F2B5B] h-[1.5px] mx-auto" />
					<SheetClose asChild>
						<NavLink to="/testinomials" className="text-xl sensation-bold font-bold">
							Testimonials
						</NavLink>
					</SheetClose>
					<Separator className="my-2 w-full bg-[#1F2B5B] h-[1.5px] mx-auto" />
					<SheetClose asChild>
						<NavLink to="/resource" className="text-xl sensation-bold font-bold">
							Resources
						</NavLink>
					</SheetClose>
					<Separator className="my-2 w-full bg-[#1F2B5B] h-[1.5px] mx-auto" />
					<SheetClose asChild>
						<NavLink to="/contact" className="text-xl sensation-bold font-bold">
							Contact Us
						</NavLink>
					</SheetClose>
					<Separator className="my-2 opacity-0 w-full bg-[#1F2B5B] h-[1.5px] mx-auto" />
				</div>
				{isAuthenticated && (
					<SheetClose asChild>
						<div onClick={() => logout()} className="text-xl flex items-center justify-start gap-3 mt-auto sensation-bold font-bold ml-4">
							<IoIosLogOut className="rotate-180 font-bold text-2xl" /> Logout
						</div>
					</SheetClose>
				)}
			</SheetContent>
		</nav>
	);
};

export default Sidebar;
