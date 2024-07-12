import { SpecialtiesData } from "@/constants";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { Card } from "../ui/card";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { vector5 } from "@/assets/images";

const OurPartnersCorousel = () => {
	const [api, setApi] = useState(null);
	const [current, setCurrent] = useState(0);
	const [count, setCount] = useState(0);
	const params = useParams();

	useEffect(() => {
		if (!api) {
			return;
		}

		setCount(api.scrollSnapList().length);
		api.scrollTo(Math.floor(SpecialtiesData?.services[params?.service]?.servicesIncluded?.length / 2));
		setCurrent(api.selectedScrollSnap() + 1);

		api.on("select", () => {
			setCurrent(api.selectedScrollSnap() + 1);
		});
	}, [api]);

	return (
		<div>
			<Carousel setApi={setApi} className="w-full">
				<CarouselContent className="w-[94%] mx-auto">
					{SpecialtiesData?.services?.ourPartnersCards?.map((data, index) => (
						<CarouselItem key={index} className="w-full">
							<Card className="border-none bg-transparent relative shadow-none w-full flex flex-row items-center justify-start gap-1 pt-1 pr-1 pl-3 rounded-xl bg-[#5FD7ED]">
								<div className="flex text-left items-center justify-start flex-col gap-1 w-4/6">
									<h2 className="text-left w-full text-xl font-semibold">{data?.name || ""}</h2>

									<h4 className="text-left w-full font-medium text-[#0000007a]">{data?.position || ""}</h4>
									<div className="flex items-start w-full justify-start gap-2">
										<img src={vector5} alt="vector quotes images" className="w-6" />
										<img src={vector5} alt="vector quotes images" className="w-6" />
									</div>
									<p className="text-sm font-normal">{data?.description || ""}</p>
								</div>
								<img src={data?.img} className="w-2/6" alt={data?.name || ""} />
							</Card>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
			<div className="w-full  mt-4 flex items-center justify-center gap-2">
				{SpecialtiesData?.services?.ourPartnersCards?.map((_, index) => (
					<div
						key={index}
						className={`h-1 rounded-full transition-all duration-1000 w-6 ${current > index ? "blue-gradient" : "bg-gray-400"}`}
					></div>
				))}
			</div>
		</div>
	);
};

export default OurPartnersCorousel;
