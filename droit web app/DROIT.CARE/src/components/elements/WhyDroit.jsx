/* eslint-disable react/prop-types */
import { polygon2, ellipse1, Homepage5 } from "@/assets/images";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { homeData } from "@/constants";

const WhyDroit = () => {
	return (
		<section className="px-5 pt-24 relative w-full">
			<img src={polygon2} alt="polygon shape" className="absolute h-28 w-28 top-10 -left-2 z-10" />
			<img src={ellipse1} alt="polygon shape" className="absolute h-4 w-4 top-5 left-24 z-10" />
			<h2 className="text-3xl font-bold mb-6 relative z-20">Why Choose Droit?</h2>
			<p className="text-sm font-normal text-[#484747] relative z-20">
				We provide daily in-home visits by a qualified nurse or midwife, online consultations with expert doctors and dietitians, lactation
				support, a postpartum wellness program, and a holistic recovery program for new moms.
			</p>
			<article className="py-10 flex flex-wrap w-full items-center justify-center gap-6">
				{homeData?.whyDroitData?.data?.map((data) => (
					<WhyDroitCard data={data} key={data?.title} />
				))}
			</article>
			<div className="w-full overflow-x-hidden">
				<img src={Homepage5} alt="home corousel" className="w-[200%] max-w-[200%] -translate-x-1/4" />
			</div>
			{/* <div className="w-full text-nowrap h-72 my-4 overflow-hidden py-4">
				<article className="w-2/5 overflow-hidden h-full object-cover -ml-20 inline-block  mx-2">
					<img src={homeData?.whyDroitData?.img[1]} alt="doctor 1" className="w-full h-full" />
				</article>
				<article className="w-[50%] h-full inline-block  mx-4 scale-110 object-cover">
					<img src={homeData?.whyDroitData?.img[3]} alt="doctor 2" className="w-full h-full" />
				</article>
				<article className=" w-2/5 h-full inline-block  mx-2 object-cover">
					<img src={homeData?.whyDroitData?.img[2]} alt="doctor 3" className="w-full h-full" />
				</article>
			</div> */}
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
					<CardTitle className="text-lg font-bold text-black leading-3 mb-3">{data?.title}</CardTitle>
					<CardDescription className="text-sm font-normal">{data?.description}</CardDescription>
				</section>
			</CardHeader>
		</Card>
	);
};
