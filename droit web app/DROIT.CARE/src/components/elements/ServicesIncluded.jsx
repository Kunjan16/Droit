/* eslint-disable no-unused-vars */
import { SpecialtiesData } from "@/constants";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { Card } from "../ui/card";

const ServicesIncluded = () => {
	const [api, setApi] = useState(null);
	// const [current, setCurrent] = useState(0);
	const [count, setCount] = useState(0);
	const params = useParams();

	useEffect(() => {
		if (!api) {
			return;
		}

		setCount(api.scrollSnapList().length);
		api.scrollTo(Math.floor(SpecialtiesData?.services[params?.service]?.servicesIncluded?.length / 2));
		// setCurrent(api.selectedScrollSnap() + 1);

		// api.on("select", () => {
		// 	setCurrent(api.selectedScrollSnap() + 1);
		// });
	}, [api]);

	return (
		<div>
			<Carousel setApi={setApi} className="w-full">
				<CarouselContent className="w-3/4 mx-auto">
					{SpecialtiesData?.services[params?.service]?.servicesIncluded?.map((data, index) => (
						<CarouselItem key={index} className="w-full">
							<Card className="border-none bg-transparent relative shadow-none w-full">
								<img src={data.img} className=" w-full" alt="vector 5" />
								<p className="absolute uppercase bottom-6 left-10 text-white text-xl font-bold">{data?.name || ""}</p>
							</Card>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
			{/* <div className="w-full  mt-4 flex items-center justify-center gap-2">
				{SpecialtiesData?.services[params?.service]?.servicesIncluded?.map((_, index) => (
					<div
						key={index}
						className={`h-1 rounded-full transition-all duration-1000 w-6 ${current > index ? "blue-gradient" : "bg-gray-400"}`}
					></div>
				))}
			</div> */}
		</div>
	);
};

export default ServicesIncluded;
