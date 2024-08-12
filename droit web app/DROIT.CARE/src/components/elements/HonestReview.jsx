import { vector4 } from "@/assets/images";
import { ReviewCorousel } from ".";

const HonestReview = () => {
	return (
		<section className="px-5 mt-12 purple-gradient relative py-12">
			<h2 className="text-center leading-10 w-3/4 mx-auto sm:w-2/4 md:w-3/4 lg:w-1/2 sensation-bold text-balance text-[32px] sensation-bold md:text-5xl font-bold text-white">
				The Honest Review From Our Client
			</h2>
			<p className="text-balance w-11/12 md:text-6/12  mx-auto text-sm md:text-base font-normal text-center text-white my-4">
				Patients share what their experience was like with Droit.
			</p>
			<img src={vector4} className="absolute right-0 top-0" alt="vector" />
			<div className="w-full flex items-center justify-center mt-8 px-12">
				<ReviewCorousel />
			</div>
		</section>
	);
};

export default HonestReview;
