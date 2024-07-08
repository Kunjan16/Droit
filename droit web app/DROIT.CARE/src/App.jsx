import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages";
import { Footer, Navbar, Sidebar } from "@/components/elements";
import { Sheet } from "@/components/ui/sheet";

function App() {
	return (
		<main className="max-w-md w-full wrapper mx-auto overflow-hidden">
			<Sheet>
				<BrowserRouter>
					<Navbar />
					<Sidebar />
					<Routes>
						<Route path="/" element={<Home />} />
					</Routes>
					<Footer />
				</BrowserRouter>
			</Sheet>
		</main>
	);
}

export default App;
