// import "../styles/Home.css";
// import { homecarousel, Homepage5 } from "@/assets/images";
import { homecarousel, Homepage5 } from "@/assets/webp";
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
import { useEffect } from "react";

const Home = () => {
	useEffect(() => {
		document.title = "Droit | Home";
	}, []);
	return (
		<main className="homepage-UI">
			<HealthServiceCallout data={homeData.heroSection}>{<HeroSectionImage />}</HealthServiceCallout>
			<h2 className="mt-5 sensation-bold text-xl px-5 text-[#1F2B5B] font-normal md:px-6 lg:px-12 xl:px-12">About us</h2>
			<HowDroitWorks page="home" homeData={homeData} />
			<OurMission />
			<h2 className="text-center md:text-5xl sensation-bold px-5 pt-10 text-[32px] sensation-bold font-bold">Our Specialities</h2>
			<div className="w-full px-5 md:px-10">
				<Separator className="my-4 w-full  bg-[#00000063]  h-[1px]  mx-auto" />
			</div>
			<OurSpecialities />
			<Separator className="w-[90%]  bg-[#00000063]  h-[1px]  mx-auto" />
			<WhyDroit />
			<div className="w-full py-4 sm:py-8 overflow-x-hidden">
				<img src={Homepage5} alt="home corousel" className="w-[200%] sm:hidden max-w-[200%] -translate-x-1/4" />
				<img src={homecarousel} alt="home corousel" className="w-[200%]  sm:block hidden max-w-[200%] -translate-x-1/4" />
			</div>
			<HonestReview />
			<WellnessInsights />
			<ServiceFinder />
		</main>
	);
};

export default Home;
