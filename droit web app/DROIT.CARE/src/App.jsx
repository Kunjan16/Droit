import { BrowserRouter, Route, Routes } from "react-router-dom";
import { About, Contact, DoctorDetails, DoctorsList, Home, Resource, ResourceDetails, Specialties, SpecialtiesDetails, Testinomials } from "@/pages";
import { Footer, Navbar, SearchBar, Sidebar } from "@/components/elements";
import { Sheet } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { IoLogoWhatsapp } from "react-icons/io";
import AdminLayout, { AddBlog, AddDoctors } from "./pages/admin";
import { Toaster } from "./components/ui/toaster";

function App() {
	return (
		<main className="sm:max-w-md w-full wrapper mx-auto overflow-hidden">
			<Sheet>
				<BrowserRouter>
					<Navbar />
					<SearchBar />
					<Separator className="my-4 w-[90%]  bg-[#1F2B5B] h-[1px]  mx-auto" />
					<Sidebar />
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
					</Routes>
					<Footer />
					<Toaster />
				</BrowserRouter>
			</Sheet>
			<aside
				className="h-16 w-16 cursor-pointer flex items-center justify-center rounded-full fixed z-50 bottom-5 right-5 bg-[#128c7e]"
				onClick={() => {
					window.open("https://wa.me/+919880891675?text=Hii", "_blank");
				}}
			>
				<IoLogoWhatsapp className="text-3xl text-white" />
			</aside>
		</main>
	);
}

export default App;
