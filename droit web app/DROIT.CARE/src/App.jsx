/* eslint-disable react/prop-types */
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import {
	About,
	Contact,
	DoctorDetails,
	DoctorsList,
	Error,
	Home,
	Resource,
	ResourceDetails,
	Specialties,
	SpecialtiesDetails,
	Testinomials,
} from "@/pages";
import { Footer, Navbar, SearchBar, Sidebar } from "@/components/elements";
import { Sheet } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { IoLogoWhatsapp } from "react-icons/io";
import AdminLayout, { AddBlog, AddDoctors } from "./pages/admin";
import { Toaster } from "./components/ui/toaster";

const Layout = ({ children }) => {
	const location = useLocation();
	const isErrorPage = location.pathname === "/error/404";

	return (
		<>
			{!isErrorPage && (
				<>
					<Navbar />
					<SearchBar />
					<div className="w-full px-5 md:px-10">
						<Separator className="my-4 w-full bg-[#00000063] h-[1px] mx-auto" />
					</div>
					<Sidebar />
				</>
			)}
			{children}
			{!isErrorPage && <Footer />}
			{!isErrorPage && (
				<aside
					className="h-16 w-16 cursor-pointer flex items-center justify-center rounded-full fixed z-50 bottom-5 right-5 bg-[#128c7e]"
					onClick={() => {
						window.open("https://wa.me/+919880891675?text=Hii", "_blank");
					}}
				>
					<IoLogoWhatsapp className="text-[32px] text-white" />
				</aside>
			)}
			<Toaster />
		</>
	);
};

function App() {
	return (
		<div className=" w-full wrapper mx-auto overflow-hidden">
			<Sheet>
				<BrowserRouter>
					<Layout>
						{/* <Navbar />
						<SearchBar />
						<div className="w-full px-5 md:px-10">
							<Separator className="my-4 w-full  bg-[#00000063]  h-[1px]  mx-auto" />
						</div>
						<Sidebar /> */}
						<Routes>
							<Route path="/" element={<Home />} />
							<Route path="/about" element={<About />} />
							<Route path="/contact" element={<Contact />} />
							<Route path="/doctors" element={<DoctorsList />} />
							<Route path="/doctor/:id" element={<DoctorDetails />} />
							<Route path="/specialities" element={<Specialties />} />
							<Route path="/specialties/:service" element={<SpecialtiesDetails />} />
							<Route path="/resource" element={<Resource />} />
							<Route path="/resource/:id" element={<ResourceDetails />} />
							<Route path="/testinomials" element={<Testinomials />} />
							{/*!! secured admin panel routes  */}
							<Route path="/admin" element={<AdminLayout />}>
								<Route path="home/data/update" element={<AddBlog />} />
								<Route path="blog/new" element={<AddBlog />} />
								<Route path="doctor/new" element={<AddDoctors />} />
							</Route>
							<Route path="/error/404" element={<Error />} />
							<Route path="*" element={<Navigate to="/error/404" />} />
						</Routes>
						{/* <Footer /> */}
						<Toaster />
					</Layout>
				</BrowserRouter>
			</Sheet>
			{/* <aside
				className="h-16 w-16 cursor-pointer flex items-center justify-center rounded-full fixed z-50 bottom-5 right-5 bg-[#128c7e]"
				onClick={() => {
					window.open("https://wa.me/+919880891675?text=Hii", "_blank");
				}}
			>
				<IoLogoWhatsapp className="text-[32px] text-white" />
			</aside> */}
		</div>
	);
}

export default App;
