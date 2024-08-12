/* eslint-disable react/prop-types */
import { polygon2, ellipse1 } from "@/assets/images";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { homeData } from "@/constants";

const WhyDroit = () => {
	return (
		<section className="px-5 pt-24 relative w-full sm:flex sm:flex-col sm:gap-0 sm:items-center smjustify-start">
			<img src={polygon2} alt="polygon shape" className="absolute h-28 w-28 md:h-8 md:w-8 top-10 -left-2 md:top-36 md:left-44 z-10" />
			<img src={ellipse1} alt="polygon shape" className="absolute h-4 w-4 top-5 left-24 md:h-3 md:w-3 md:top-24 md:left-56 z-10" />
			<h2 className="text-[32px] sensation-bold sm:text-5xl sensation-bold font-bold mb-6 relative z-20">Why Choose Droit?</h2>
			<p className="text-sm sm:text-base sm:w-3/4 lg:w-1/2 sm:text-center font-normal text-[#484747] relative z-20">
				We provide daily in-home visits by a qualified nurse or midwife, online consultations with expert doctors and dietitians, lactation
				support, a postpartum wellness program, and a holistic recovery program for new moms.
			</p>
			<article className="py-10 flex flex-wrap w-full items-center justify-center gap-6">
				{homeData?.whyDroitData?.data?.map((data) => (
					<WhyDroitCard data={data} key={data?.title} />
				))}
			</article>
		</section>
	);
};

export default WhyDroit;

const WhyDroitCard = ({ data }) => {
	return (
		<Card className="min-w-[302px] lg:min-w-[182px] lg:h-72 max-w-md sm:w-1/5">
			<CardHeader className="flex sm:flex-col items-start sm:items-center gap-5 sm:gap-4 flex-row justify-center lg:flex-col">
				<img src={data?.img} className="w-16" alt="icon" />
				<section className="">
					<CardTitle className="text-lg sensation-bold font-bold text-black leading-5 mb-3 sm:text-center">{data?.title}</CardTitle>
					<CardDescription className="text-sm font-normal sm:text-center">{data?.description}</CardDescription>
				</section>
			</CardHeader>
		</Card>
	);
};
