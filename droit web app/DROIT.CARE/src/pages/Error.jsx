// Import your image asset

import { bgPattern, ellipse1, error, polygon1 } from "@/assets/images";
import { Link } from "react-router-dom";

const Error = () => {
	return (
		<main className="w-full min-h-screen relative flex flex-col items-center justify-center bg-gradient-to-b from-[#24334D] to-[#1A2438] gap-2">
			<img src={error} alt="404 page not found" className="md:w-2/6 lg:w-1/4 sm:w-2/5 w-2/3" />
			<h5 className="text-white text-xl text-center text-balance w-full lg:w-1/3 xl:w-1/4 mx-auto">
				Oops! We can&apos;t find the <br /> page you&apos;re looking for
			</h5>
			<Link to="/">
				<button className="px-4 py-2 mt-1 text-white bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg shadow-md">Back to home</button>
			</Link>
			<img src={ellipse1} alt="circle" className="absolute bottom-44 hidden md:block md:left-36 lg:left-60 w-3" />
			<img src={polygon1} alt="circle" className="absolute hidden md:block md:left-44 top-32 lg:left-72 w-10" />
			<img src={bgPattern} alt="pattern" className="absolute bottom-0 right-0 w-80 " />
			<img src={bgPattern} alt="pattern" className="absolute top-0 left-0 w-44 lg:w-80 hidden lg:block rotate-180" />
		</main>
	);
};

export default Error;
