/* eslint-disable no-mixed-spaces-and-tabs */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"; // Adjust the import paths based on your project structure
import { Card, CardContent } from "../ui/card"; // Adjust the import paths based on your project structure
import { specialtiesimg1 } from "@/assets/images";
import { Link } from "react-router-dom";

const ServiceCorousel = ({ data }) => {
	const [api, setApi] = useState(null);
	const [current, setCurrent] = useState(Math.floor(data.length / 2)); // Start from the center
	// eslint-disable-next-line no-unused-vars
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (!api) {
			return;
		}

		setCount(api.scrollSnapList().length);
		api.scrollTo(Math.floor(data.length / 2)); // Scroll to the center item initially
		setCurrent(api.selectedScrollSnap() + 1);

		api.on("select", () => {
			setCurrent(api.selectedScrollSnap() + 1);
		});
	}, [api, data.length]);

	return (
		<section className="w-full hidden md:block my-6 select-none">
			<Carousel setApi={setApi} className="w-full md:w-[90%] lg:w-[90%]  mx-auto">
				<CarouselContent className="w-[87%]  mx-auto">
					{/* CarouselContent sm:w-1/2 md:w-2/5 lg:w-[30%] */}
					{data?.map((item, index) => (
						<CarouselItem
							key={index} // Use index as key to avoid warnings
							className="bg-[#393E56] mr-2 ml-2 flex items-center md:max-w-[730px] justify-start py-4 px-4 rounded-xl w-full flex-col md:flex-row"
						>
							<Card className="border-none bg-transparent md:flex md:flex-row md:gap-10 max-w-[718px]">
								<img src={item?.img || specialtiesimg1} alt={item?.heading} className="w-full md:max-w-[302px]" />
								<CardContent className="p-4 text-left flex flex-col items-start justify-start gap-2">
									<div className="flex items-center gap-2 flex-wrap justify-start">
										{item?.tags?.length > 0
											? item?.tags?.map((i) => {
													return (
														<span
															key={i}
															className="bg-[#5fd8ed51] py-1 px-2 rounded-md text-white font-medium text-base"
														>
															{i}
														</span>
													);
											  })
											: null}
									</div>
									<h2 className="text-[32px] sensation-bold sensation-bold leading-9 text-left font-bold text-white">
										{item?.heading || ""}
									</h2>
									<p className="text-white text-base font-medium mt-2">{item?.description || ""}</p>
									<Link to={item?.btnUrl || "/"}>
										<button className="mt-4 btn-small blue-gradient">{item?.btnText || "Discover Our Specialties"}</button>
									</Link>
								</CardContent>
							</Card>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
			<div className="w-full mt-4 flex items-center justify-center gap-2 ">
				{Array.from({ length: data.length }).map((_, index) => (
					<div
						key={index}
						className={`h-1 rounded-full transition-all duration-1000 w-6 ${current > index ? "bg-blue-500" : "bg-gray-400"}`}
					></div>
				))}
			</div>
		</section>
	);
};

export default ServiceCorousel;
