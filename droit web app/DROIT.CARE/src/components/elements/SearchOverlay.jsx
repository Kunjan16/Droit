import { searchIcon } from "@/assets/images";
import { useState } from "react";
import { Navbar } from ".";

const SearchOverlay = () => {
	const [query, setQuery] = useState("");
	return (
		<div className="wrapper">
			<Navbar />
			<div className="w-full py-4 px-5 md:px-12">
				<section className="w-full mb-5 relative ">
					<button className="flex cursor-pointer shadow-none  hover:bg-white hover:shadow-none outline-none border-none bg-white items-center justify-between px-2 h-auto w-full pr-5 rounded-md">
						<input
							type="text"
							placeholder="Search your needs... "
							className="w-full cursor-pointer pointer-events-none h-full py-3 px-2  bg-white text-sm font-normal outline-none"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
						/>
						<img src={searchIcon} className="h-6 w-9" alt="search icon" />
					</button>
				</section>
				<div className="max-w-7xl mx-auto">
					<section className="mb-12">
						<h2 className="text-xl font-bold mb-6">Our Doctors</h2>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
							<div className="bg-white p-4 shadow-lg rounded-lg">
								<img src="/images/doctor1.jpg" alt="Dr. Sarah Johnson" className="w-20 h-20 rounded-full mx-auto" />
								<h3 className="text-center mt-4">Dr. Sarah Johnson</h3>
								<p className="text-center text-gray-500">Cardiologist</p>
							</div>
							<div className="bg-white p-4 shadow-lg rounded-lg">
								<img src="/images/doctor2.jpg" alt="Dr. Michael Smith" className="w-20 h-20 rounded-full mx-auto" />
								<h3 className="text-center mt-4">Dr. Michael Smith</h3>
								<p className="text-center text-gray-500">Neurologist</p>
							</div>
							<div className="bg-white p-4 shadow-lg rounded-lg">
								<img src="/images/doctor3.jpg" alt="Dr. Emily Davis" className="w-20 h-20 rounded-full mx-auto" />
								<h3 className="text-center mt-4">Dr. Emily Davis</h3>
								<p className="text-center text-gray-500">Pediatrician</p>
							</div>
						</div>
					</section>

					<section className="mb-12">
						<h2 className="text-xl font-bold mb-6">Latest Blogs</h2>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
							<div className="bg-white p-4 shadow-lg rounded-lg">
								<img src="/images/blog1.jpg" alt="Healthy Living" className="w-full h-32 object-cover rounded-t-lg" />
								<h3 className="mt-4">Healthy Living</h3>
								<p className="text-gray-500">Tips and tricks for a healthier lifestyle.</p>
							</div>
							<div className="bg-white p-4 shadow-lg rounded-lg">
								<img src="/images/blog2.jpg" alt="Mental Health Awareness" className="w-full h-32 object-cover rounded-t-lg" />
								<h3 className="mt-4">Mental Health Awareness</h3>
								<p className="text-gray-500">Understanding and improving mental health.</p>
							</div>
							<div className="bg-white p-4 shadow-lg rounded-lg">
								<img src="/images/blog3.jpg" alt="Nutrition and Diet" className="w-full h-32 object-cover rounded-t-lg" />
								<h3 className="mt-4">Nutrition and Diet</h3>
								<p className="text-gray-500">Guides to a balanced and nutritious diet.</p>
							</div>
						</div>
					</section>

					<section>
						<h2 className="text-xl font-bold mb-6">News & Media</h2>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
							<div className="bg-white p-4 shadow-lg rounded-lg">
								<img src="/images/news1.jpg" alt="Healthcare News" className="w-full h-32 object-cover rounded-t-lg" />
								<h3 className="mt-4">Healthcare News</h3>
								<p className="text-gray-500">Latest updates in the healthcare industry.</p>
							</div>
							<div className="bg-white p-4 shadow-lg rounded-lg">
								<img src="/images/news2.jpg" alt="New Medical Technology" className="w-full h-32 object-cover rounded-t-lg" />
								<h3 className="mt-4">New Medical Technology</h3>
								<p className="text-gray-500">Innovations in medical technology.</p>
							</div>
							<div className="bg-white p-4 shadow-lg rounded-lg">
								<img src="/images/news3.jpg" alt="Healthcare Policy" className="w-full h-32 object-cover rounded-t-lg" />
								<h3 className="mt-4">Healthcare Policy</h3>
								<p className="text-gray-500">Recent changes in healthcare policies.</p>
							</div>
						</div>
					</section>
				</div>
			</div>
		</div>
	);
};

export default SearchOverlay;
