import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { homeData } from "@/constants";
// eslint-disable-next-line no-unused-vars
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { arrowup } from "@/assets/images";
import { Link } from "react-router-dom";

export function WellnessCorousel() {
	const [api, setApi] = useState(null);
	const [current, setCurrent] = useState(0);
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (!api) {
			return;
		}

		setCount(api.scrollSnapList().length);
		setCurrent(api.selectedScrollSnap() + 1);

		api.on("select", () => {
			setCurrent(api.selectedScrollSnap() + 1);
		});
	}, [api]);

	return (
		<div>
			<Carousel setApi={setApi} className="w-full max-w-sm ">
				<CarouselContent>
					{homeData?.wellnessCorousel?.data?.map((data, index) => (
						<CarouselItem key={index}>
							<Card className="bg-[#fff] border-none relative rounded-3xl">
								<CardContent className="flex aspect-square items-center justify-center flex-col p-3  gap-3">
									<img src={data?.img} alt={data?.heading} className="w-full" />
									<h2 className="text-[#000] pl-2 w-full text-left text-base font-semibold">{data?.heading}</h2>
									<article className="text-black self-start pl-2  w-11/12 text-left text-sm font-normal">
										{data?.description}
									</article>
									<div className="rounded-full border-gradient p-2 absolute bottom-2 right-3">
										<Link to={data?.btnUrl}>
											<img src={arrowup} alt="external link" className=" -rotate-[130deg]" />
										</Link>
									</div>
								</CardContent>
							</Card>
						</CarouselItem>
					))}
					{/* {Array.from({ length: 5 }).map((_, index) => (
						<CarouselItem key={index}>
							<Card className="bg-[#00000053] border-none relative">
								<img src={vector5} className="absolute top-10 left-5 w-16" alt="vector 5" />
								<img src={vector5} className="absolute top-10 left-24 w-16" alt="vector 5" />
								<CardContent className="flex aspect-square items-center justify-center p-6">
									<span className="text-4xl font-semibold">{index + 1}</span>
								</CardContent>
							</Card>
						</CarouselItem>
					))} */}
				</CarouselContent>
				{/* <CarouselPrevious /> */}
				{/* <CarouselNext /> */}
			</Carousel>
			<div className="w-full  mt-4 flex items-center justify-center gap-2">
				{homeData?.wellnessCorousel?.data?.map((_, index) => (
					<div
						key={index}
						className={`h-1 rounded-full transition-all duration-1000 w-6 ${current > index ? "blue-gradient" : "bg-gray-400"}`}
					></div>
				))}
			</div>
			{/* <div className="py-2 text-center text-sm text-muted-foreground">
				Slide {current} of {count}
			</div> */}
		</div>
	);
}
