import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages";
import { Footer, Navbar } from "@/components/elements";

function App() {
	return (
		<main className="max-w-md w-full wrapper mx-auto overflow-hidden">
			<BrowserRouter>
				<Navbar />

				<Routes>
					<Route path="/" element={<Home />} />
				</Routes>
				<Footer />
			</BrowserRouter>
		</main>
	);
}

export default App;
