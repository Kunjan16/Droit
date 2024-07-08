import { SheetClose, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { IoIosClose } from "react-icons/io";
import { logowhite } from "@/assets/images";
import { Separator } from "@/components/ui/separator";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
	return (
		<nav>
			<SheetContent className=" w-full  lg:w-[30%] xl:w-[25%] bg-[#E4EBF2] ">
				<SheetHeader className="w-full bg-[#1F2B5B] rounded-xl flex items-center justify-between px-3 pl-6 py-3  flex-row">
					<img src={logowhite} alt="logo" className="w-20" />
					<SheetClose asChild>
						<IoIosClose className="text-red-600 text-4xl cursor-pointer" />
					</SheetClose>
				</SheetHeader>
				<div className="w-full px-3 py-6 mt-4">
					<SheetClose asChild>
						<NavLink to="/" className="text-xl font-bold">
							About Us
						</NavLink>
					</SheetClose>
					<Separator className="my-2 w-full  bg-[#1F2B5B] h-[1px]  mx-auto" />
					<SheetClose asChild>
						<NavLink to="/" className="text-xl font-bold">
							Specialties
						</NavLink>
					</SheetClose>
					<ul className="flex my-3 gap-2 items-start justify-center flex-col pl-3">
						<SheetClose asChild>
							<NavLink to="/">
								<li className="text-base font-normal">Dermatology</li>
							</NavLink>
						</SheetClose>
						<SheetClose asChild>
							<NavLink to="/">
								<li className="text-base font-normal">Maternity Care</li>
							</NavLink>
						</SheetClose>
						<SheetClose asChild>
							<NavLink to="/">
								<li className="text-base font-normal">Critical Care</li>
							</NavLink>
						</SheetClose>
					</ul>
					<Separator className="my-2 w-full  bg-[#1F2B5B] h-[1.5px]  mx-auto" />
					<SheetClose asChild>
						<NavLink to="/" className="text-xl font-bold">
							Testinomials
						</NavLink>
					</SheetClose>
					<Separator className="my-2 w-full  bg-[#1F2B5B] h-[1.5px]  mx-auto" />
					<SheetClose asChild>
						<NavLink to="/resource" className="text-xl font-bold">
							Resources
						</NavLink>
					</SheetClose>
					<Separator className="my-2 w-full  bg-[#1F2B5B] h-[1.5px]  mx-auto" />
					<SheetClose asChild>
						<NavLink to="/" className="text-xl font-bold">
							Contact Us
						</NavLink>
					</SheetClose>
				</div>
			</SheetContent>
		</nav>
	);
};

export default Sidebar;
