/* eslint-disable react/prop-types */
import { polygon2, ellipse1 } from "@/assets/images";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { homeData } from "@/constants";

const WhyDroit = () => {
	return (
		<section className="px-5 pt-24 relative w-full">
			<img src={polygon2} alt="polygon shape" className="absolute h-28 w-28 top-10 -left-2 z-10" />
			<img src={ellipse1} alt="polygon shape" className="absolute h-4 w-4 top-5 left-24 z-10" />
			<h2 className="text-[32px] sensation-bold font-bold mb-6 relative z-20">Why Choose Droit?</h2>
			<p className="text-sm font-normal text-[#484747] relative z-20">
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
		<Card className=" max-w-sm">
			<CardHeader className="flex items-start gap-5 flex-row justify-center lg:flex-col">
				<img src={data?.img} className="w-16" alt="icon" />
				<section className="">
					<CardTitle className="text-lg sensation-bold font-bold text-black leading-3 mb-3">{data?.title}</CardTitle>
					<CardDescription className="text-sm font-normal">{data?.description}</CardDescription>
				</section>
			</CardHeader>
		</Card>
	);
};
