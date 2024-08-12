/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { homeData, SpecialtiesData } from "@/constants";
import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { Card } from "../ui/card";

const ServicesIncluded = ({ params, page = "specialties" }) => {
	const [api, setApi] = useState(null);
	const [count, setCount] = useState(1);
	const [current, setCurrent] = useState(1);

	useEffect(() => {
		if (!api) {
			return;
		}

		setCount(api.scrollSnapList().length);
		api.scrollTo(Math.floor(api.scrollSnapList().length / 2)); // Scroll to the center item initially
		setCurrent(api.selectedScrollSnap() + 1);
		setCount(api.scrollSnapList().length);

		api.on("select", () => {
			setCurrent(api.selectedScrollSnap() + 1);
		});
	}, [api]);

	const data = page === "home" ? homeData?.servicesIncluded : SpecialtiesData?.services[params?.service]?.servicesIncluded;

	return (
		<div>
			<Carousel setApi={setApi} className="w-full">
				<CarouselContent className="w-3/4 md:w-1/2 lg:w-1/3 mx-auto">
					{data?.map((item, index) => (
						<CarouselItem key={index} className="w-full">
							<Card className="border-none bg-transparent relative shadow-none w-full">
								<div className="absolute w-full h-full bg-black opacity-20 rounded-md"></div>
								<img src={item.img} className="w-full rounded-md" alt={item?.name || "service"} />
								{page !== "home" && (
									<p className="absolute uppercase bottom-6 left-10 text-white text-xl font-bold">{item?.name || ""}</p>
								)}
							</Card>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
		</div>
	);
};

export default ServicesIncluded;
