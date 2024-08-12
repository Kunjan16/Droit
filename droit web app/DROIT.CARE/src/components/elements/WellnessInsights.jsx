import { polygon3 } from "@/assets/images";
import { WellnessCorousel } from ".";

const WellnessInsights = () => {
	return (
		<section className="py-12 pt-20 md:pb-28 px-5 relative ">
			<img src={polygon3} alt="wellness insights" className="w-28 rotate-180 absolute left-0 top-10 z-0" />
			<h2 className="text-[32px] sensation-bold sensation-bold font-bold relative md:mx-auto sm:text-center md:text-5xl  z-20">
				Wellness Insights
			</h2>
			<p className="text-sm font-normal mt-7 relative z-20 md:text-base sm:text-center sm:w-3/5 md:w-4/6 lg:w-2/5 mx-auto">
				Explore expert perspectives and practical tips on holistic wellness, from mental health to nutrition, for a healthier and a happy
				lifestyle.
			</p>
			<div className="w-full flex items-center justify-center mt-8 px-12">
				<WellnessCorousel />
			</div>
		</section>
	);
};

export default WellnessInsights;
