import { vector4 } from "@/assets/images";
import { ReviewCorousel } from ".";

const HonestReview = () => {
	return (
		<section className="px-5 mt-12 purple-gradient relative py-12">
			<h2 className="text-center sensation-bold text-balance text-[32px] font-bold text-white">The Honest Review From Our Client</h2>
			<p className="text-balance w-11/12 mx-auto text-sm font-normal text-center text-white my-4">
				Patients share what their experience was like with Droit.
			</p>
			<img src={vector4} className="absolute right-0 top-0" alt="vector" />
			<div className="w-full flex items-center justify-center mt-8">
				<ReviewCorousel />
			</div>
		</section>
	);
};

export default HonestReview;
