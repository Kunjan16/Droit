import { polygon3 } from "@/assets/images";
import { WellnessCorousel } from ".";

const WellnessInsights = () => {
	return (
		<section className="py-12 pt-20 px-5 relative ">
			<img src={polygon3} alt="wellness insights" className="w-28 rotate-180 absolute left-0 top-10 z-0" />
			<h1 className="text-[32px] sensation-bold font-bold relative z-20">Wellness Insights</h1>
			<p className="text-sm font-normal mt-7 relative z-20">
				Explore expert perspectives and practical tips on holistic wellness, from mental health to nutrition, for a healthier and a happy
				lifestyle.
			</p>
			<div className="w-full flex items-center justify-center mt-8">
				<WellnessCorousel />
			</div>
		</section>
	);
};

export default WellnessInsights;
