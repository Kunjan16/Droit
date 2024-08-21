import { useState, useRef, useEffect } from "react";
import { testinomails } from "@/assets/testinomials";
import { arrowright, quotes } from "@/assets/webp";
import { ServiceFinder } from "@/components/elements";
import { Rating } from "react-simple-star-rating";

const Testinomials = () => {
	const [currentPage, setCurrentPage] = useState(1);
	const testimonialsPerPage = 10;
	const totalPages = Math.ceil(testinomails.length / testimonialsPerPage);
	const sectionRef = useRef(null);

	const nextPage = () => {
		if (currentPage < totalPages) {
			setCurrentPage(currentPage + 1);
		}
	};

	const prevPage = () => {
		if (currentPage > 1) {
			setCurrentPage(currentPage - 1);
		}
	};

	const getCurrentTestimonials = () => {
		const startIndex = (currentPage - 1) * testimonialsPerPage;
		const endIndex = startIndex + testimonialsPerPage;
		return testinomails.slice(startIndex, endIndex);
	};

	useEffect(() => {
		if (sectionRef.current) {
			sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	}, [currentPage]);

	useEffect(() => {
		window.scrollTo(0, 0);
		document.title = "Droit | Testinomials";
	}, []);

	return (
		<main className="w-full">
			<section ref={sectionRef} className="w-full flex flex-col items-center md:flex-row md:my-6 md:justify-between md:gap-4 px-5 md:px-10">
				<h2 className="text-[32px] sensation-bold sm:w-2/3 md:text-5xl  text-balance font-bold leading-9 text-center md:text-left">
					The Honest Review From Our Client
				</h2>
				<p className="text-base font-normal text-center md:text-left text-balance md:text-pretty w-11/12 md:w-2/5  mx-auto my-4">
					Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget
				</p>
			</section>
			<section className={`w-full max-w-xl md:max-w-full mx-auto mt-8 px-5 md:px-10 ${currentPage > 1 ? "" : "mb-24"} `}>
				<div className="w-full flex flex-col items-center md:flex-row md:justify-center md:flex-wrap justify-start gap-4">
					{getCurrentTestimonials().map((testimonial, index) => (
						<div key={index} className="bg-white shadow-lg p-6 relative rounded-xl mb-6 max-w-sm md:max-w-[375px]">
							<div className="flex gap-2 items-center">
								<Rating
									iconsCount={5}
									initialValue={testimonial?.rating}
									readonly={true}
									size={20}
									fillColor="red"
									SVGstrokeColor="yellow"
									className="w-full ratingss"
									allowFraction={true}
								/>
								<p>{testimonial?.rating || 0}</p>
							</div>
							<img src={quotes} alt="vector quotes" className="absolute top-12 left-5" />
							<p className="text-base w-11/12 text-balance font-normal mt-4 mb-8">{testimonial.heading}</p>
							<div className="flex items-center gap-4">
								<img src={testimonial.img} alt={testimonial.name} className="w-16 h-16 rounded-full mr-4" />
								<div>
									<h3 className="font-semibold text-xl text-[#1F2B5B]">{testimonial.name}</h3>
									<p className="text-base">{testimonial.location}</p>
								</div>
							</div>
						</div>
					))}
				</div>
				<div className="flex justify-center mt-4">
					<div className="flex">
						{Array.from({ length: totalPages }, (_, i) => (
							<div key={i} className={`w-2 h-2 mx-1 rounded-full ${i + 1 === currentPage ? "bg-red-500" : "bg-gray-300"}`}></div>
						))}
					</div>
				</div>

				{currentPage > 1 && (
					<div className="flex justify-between px-8 md:px-10 pb-32 items-center gap-4 mt-4 relative z-40 select-none">
						<div>
							<h2 className="text-2xl font-semibold text-[#5FD7ED]">
								{currentPage < 10 ? "0" + currentPage : currentPage} <span className="text-black font-medium">/ {totalPages}</span>
							</h2>
						</div>
						<div className="flex items-center justify-center gap-2">
							<button
								onClick={prevPage}
								disabled={currentPage === 1}
								className="p-4 border-2 border-slate-400 hover:border-black flex items-center justify-center hover:scale-105 duration-300 rounded-full transition-all cursor-pointer"
							>
								<img src={arrowright} alt="previous page" className="w-6 rotate-180" />
							</button>
							<button
								onClick={nextPage}
								disabled={currentPage === totalPages}
								className="p-4 border-2 border-slate-400 hover:border-black flex items-center justify-center hover:scale-105 duration-300 rounded-full transition-all cursor-pointer"
							>
								<img src={arrowright} alt="next page" className="w-6" />
							</button>
						</div>
					</div>
				)}
			</section>
			<ServiceFinder isFAQsHOWN={false} />
		</main>
	);
};

export default Testinomials;
