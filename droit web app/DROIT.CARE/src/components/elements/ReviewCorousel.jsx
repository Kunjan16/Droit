import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { homeData } from "@/constants";
// eslint-disable-next-line no-unused-vars
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { vector5 } from "@/assets/images";

export function ReviewCorousel() {
	const [api, setApi] = useState(null);
	const [current, setCurrent] = useState(0);
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (!api) {
			return;
		}

		setCount(api.scrollSnapList().length);
		api.scrollTo(Math.floor(1));
		setCurrent(api.selectedScrollSnap() + 1);

		api.on("select", () => {
			setCurrent(api.selectedScrollSnap() + 1);
		});
	}, [api]);

	return (
		<div>
			<Carousel setApi={setApi} className="w-full max-w-sm sm:max-w-xl md:max-w-3xl lg:max-w-5xl  ">
				<CarouselContent className="w-[87%] sm:w-2/4 md:w-2/5 lg:w-1/3 mx-auto">
					{homeData?.reviewCorousel?.data?.map((data, index) => (
						<CarouselItem key={index} className="w-full lg:px-2 px-1">
							<Card className="bg-[#00000053] border-none  relative lg:pt-5">
								<img src={vector5} className="absolute top-4 left-5 w-16 md:w-10" alt="vector 5" />
								<img src={vector5} className="absolute top-4 left-24 md:left-16 w-16 md:w-10" alt="vector 5" />
								<CardContent className="flex aspect-square items-center justify-center flex-col p-6 gap-6">
									<article className="text-white text-sm leading-5">{data?.description}</article>
									<div className="flex items-center justify-start gap-6 w-full">
										<img src={data?.img} alt={data?.name} className="h-full w-28" />
										<div className="flex flex-col items-start justify-start gap-2">
											<h2 className="text-[#5FD7ED] text-base font-semibold">{data?.name}</h2>
											<h4 className="text-white text-sm">{data?.location}</h4>
										</div>
									</div>
								</CardContent>
							</Card>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
			<div className="w-full  mt-4 flex items-center justify-center gap-2">
				{homeData?.reviewCorousel?.data?.map((_, index) => (
					<div
						key={index}
						className={`h-1 rounded-full transition-all duration-1000 w-6 ${current > index ? "blue-gradient" : "bg-gray-400"}`}
					></div>
				))}
			</div>
		</div>
	);
}
