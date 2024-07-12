import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home, Resource, ResourceDetails, Specialties, SpecialtiesDetails } from "@/pages";
import { Footer, Navbar, SearchBar, Sidebar } from "@/components/elements";
import { Sheet } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

function App() {
	return (
		<main className="max-w-md w-full wrapper mx-auto overflow-hidden">
			<Sheet>
				<BrowserRouter>
					<Navbar />
					<Separator className="my-4 w-[90%]  bg-[#1F2B5B] h-[1px]  mx-auto" />
					<SearchBar />
					<Sidebar />
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/specialities" element={<Specialties />} />
						<Route path="/specialties/:service" element={<SpecialtiesDetails />} />
						<Route path="/resource" element={<Resource />} />
						<Route path="/resource/:id" element={<ResourceDetails />} />
					</Routes>
					<Footer />
				</BrowserRouter>
			</Sheet>
		</main>
	);
}

export default App;
