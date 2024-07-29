// import "../styles/Home.css";
import { Homepage5 } from "@/assets/images";
import {
	HealthServiceCallout,
	HowDroitWorks,
	OurMission,
	OurSpecialities,
	WhyDroit,
	HonestReview,
	WellnessInsights,
	ServiceFinder,
} from "@/components/elements";

import { Separator } from "@/components/ui/separator";
import { HeroSectionImage, homeData } from "@/constants";

const Home = () => {
	return (
		<main className="homepage-UI">
			<HealthServiceCallout data={homeData.heroSection}>{<HeroSectionImage />}</HealthServiceCallout>
			<h2 className="mt-5 text-xl px-5 text-[#1F2B5B] font-normal">About us</h2>
			<HowDroitWorks page="home" homeData={homeData} />
			<OurMission />
			<h2 className="text-center px-5 pt-10 text-3xl font-bold">Our Specialities</h2>
			<Separator className="my-4 w-[90%]  bg-[#00000063]  h-[1px]  mx-auto" />
			<OurSpecialities />
			<Separator className="my-4 w-[90%]  bg-[#00000063]  h-[1px]  mx-auto" />
			<WhyDroit />
			<div className="w-full overflow-x-hidden">
				<img src={Homepage5} alt="home corousel" className="w-[200%] max-w-[200%] -translate-x-1/4" />
			</div>
			<HonestReview />
			<WellnessInsights />
			<ServiceFinder />
		</main>
	);
};

export default Home;
