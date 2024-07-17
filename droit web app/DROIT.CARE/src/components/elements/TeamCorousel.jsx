/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { Card, CardContent } from "../ui/card";

const TeamCorousel = ({ aboutUsData }) => {
	const [api, setApi] = useState(null);
	const [current, setCurrent] = useState(Math.floor(aboutUsData?.teamData?.data?.length / 2));
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (!api) {
			return;
		}

		setCount(api.scrollSnapList().length);
		api.scrollTo(Math.floor(aboutUsData?.teamData?.data?.length / 2));
		setCurrent(api.selectedScrollSnap() + 1);

		api.on("select", () => {
			setCurrent(api.selectedScrollSnap() + 1);
		});
	}, [api]);

	return (
		<div className="mb-12">
			<Carousel setApi={setApi} className="w-full max-w-md mx-auto mt-6 mb-5 ">
				<CarouselContent className="w-8/12 mx-auto gap-3 last:pr-8">
					{aboutUsData?.teamData?.data?.map((data, index) => (
						<CarouselItem key={index} className="w-full px-0 py-0">
							<Card className="bg-white w-full py-3 px-4">
								<CardContent className="w-full flex-col p-0">
									<img src={data?.img} alt={data?.name} className="w-full mb-4" />
									<h3 className="text-base font-semibold">{data?.name}</h3>
									<h5 className="text-sm font-normal">{data?.designation}</h5>
								</CardContent>
							</Card>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
			<div className="w-full  flex items-center justify-center gap-2">
				{aboutUsData?.teamData?.data?.map((_, index) => (
					<div
						key={index}
						className={`h-1 rounded-full transition-all duration-1000 w-6 ${current > index ? "blue-gradient" : "bg-gray-400"}`}
					></div>
				))}
			</div>
		</div>
	);
};

export default TeamCorousel;
