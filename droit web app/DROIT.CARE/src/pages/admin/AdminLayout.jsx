import { useState, useEffect } from "react";
import { Outlet, Link, NavLink } from "react-router-dom";
import {
	Menubar,
	MenubarContent,
	MenubarItem,
	MenubarMenu,
	MenubarSeparator,
	MenubarShortcut,
	MenubarSub,
	MenubarSubContent,
	MenubarSubTrigger,
	MenubarTrigger,
} from "@/components/ui/menubar";
import { ToastAction } from "@/components/ui/toast";
import { toast } from "@/components/ui/use-toast";
import AuthModal from "@/components/admin/AuthModal";

const AdminLayout = () => {
	const [isLoggedIn, setIsLoggedIn] = useState(false);
	// eslint-disable-next-line no-unused-vars
	const [isOpen, setIsOpen] = useState(true);
	const [isVerified, setIsVerified] = useState(false);

	useEffect(() => {
		const storedIsLoggedIn = localStorage.getItem("isLoggedIn");
		if (storedIsLoggedIn) {
			setIsLoggedIn(JSON.parse(storedIsLoggedIn));
			setIsVerified(JSON.parse(storedIsLoggedIn));
		}
	}, []);

	const onVerify = (data) => {
		if (data.username === "admin" && data.password === "password") {
			setIsLoggedIn(true);
			setIsVerified(true);
			localStorage.setItem("isLoggedIn", true);
		} else {
			toast({
				variant: "destructive",
				title: "Wrong Username or Password",
				description: "Please contact the owner if you think this is a mistake",
				action: <ToastAction altText="Goto schedule to undo">Try Again</ToastAction>,
			});
		}
	};

	if (!isLoggedIn) {
		return (
			<div>
				<AuthModal onRequestClose={onVerify} isOpen={!isVerified ? isOpen : false} />
			</div>
		);
	}

	return (
		<div className="w-full">
			<div className="w-full px-5">
				<Menu />
			</div>
			<Outlet />
		</div>
	);
};

export default AdminLayout;

const Menu = () => {
	return (
		<Menubar className="bg-transparent flex shadow-none">
			<Link className="text-lg font-medium hover:underline duration-300 transition-all" to="/">
				Home
			</Link>
			<div className="flex *:text-lg *:font-medium">
				<MenubarMenu>
					<MenubarTrigger>Pages</MenubarTrigger>
					<MenubarContent>
						<MenubarItem className="cursor-pointer">
							<NavLink to="/admin/home/data/update">Home Page</NavLink>
							<MenubarShortcut>H</MenubarShortcut>
						</MenubarItem>
						<MenubarItem className="cursor-pointer">
							<NavLink to="/admin/about/data/update">About Us Page</NavLink>
							<MenubarShortcut>A</MenubarShortcut>
						</MenubarItem>
						<MenubarItem className="cursor-pointer">
							<NavLink to="/admin/contact/data/update">Contact Us</NavLink>
							<MenubarShortcut>C</MenubarShortcut>
						</MenubarItem>
						<MenubarItem className="cursor-pointer">
							<NavLink to="/admin/specialties/data/update">Specialties</NavLink>
							<MenubarShortcut>S</MenubarShortcut>
						</MenubarItem>
					</MenubarContent>
				</MenubarMenu>
				<MenubarMenu>
					<MenubarTrigger>Actions</MenubarTrigger>
					<MenubarContent>
						<MenubarSeparator />
						<MenubarSub>
							<MenubarSubTrigger>Update</MenubarSubTrigger>
							<MenubarSubContent>
								<MenubarItem>Update Pages</MenubarItem>
								<MenubarSeparator />
								<MenubarItem>
									<NavLink to="/admin/home/data/update">Home Page</NavLink>
								</MenubarItem>
								<MenubarItem>
									<NavLink to="/admin/about/data/update">About Us Page</NavLink>
								</MenubarItem>
								<MenubarItem>
									<NavLink to="/admin/contact/data/update">Contact Page</NavLink>
								</MenubarItem>
								<MenubarItem>
									<NavLink to="/admin/specialties/data/update">Specialties</NavLink>
								</MenubarItem>
							</MenubarSubContent>
						</MenubarSub>
						<MenubarSeparator />
						<MenubarSub>
							<MenubarSubTrigger>Add</MenubarSubTrigger>
							<MenubarSubContent>
								<MenubarItem>Add New</MenubarItem>
								<MenubarSeparator />
								<MenubarItem>
									<NavLink to="/admin/home/data/update">Doctor</NavLink>
								</MenubarItem>
								<MenubarItem>
									<NavLink to="/admin/about/data/update">Blog</NavLink>
								</MenubarItem>
								<MenubarItem>
									<NavLink to="/admin/contact/data/update">Testinomial</NavLink>
								</MenubarItem>
								<MenubarItem>
									<NavLink to="/admin/specialties/data/update">Service</NavLink>
								</MenubarItem>
							</MenubarSubContent>
						</MenubarSub>
						<MenubarSeparator />
						<MenubarSeparator />
					</MenubarContent>
				</MenubarMenu>
			</div>
		</Menubar>
	);
};
