import { aboutUs1 } from "@/assets/images";
import { HowDroitWorks, OurMission, ServiceFinder } from "@/components/elements";
import { aboutUsData } from "@/constants";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const About = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);
	return (
		<main className="w-full">
			<section className="w-full px-5 mb-12">
				<div className="w-full bg-[#393E56] rounded-3xl pt-12 text-white">
					<h1 className="text-[32px] sensation-bold w-9/12 px-5 text-balance font-bold ">Caring for Your Health, Every Step of the Way</h1>
					<p className="text-base font-medium px-5 mt-5 w-9/12">Dedicated to Providing Compassionate, Patient-Centered Healthcare</p>
					<Link to="/contact" className="px-5">
						<button className="mt-6 rounded-full sensation-bold py-4 px-7 text-base blue-gradient">Explore Specailties</button>
					</Link>
					<div className="relative mt-5 w-full ">
						<img src={aboutUs1} alt="about us" className="w-full" />
					</div>
				</div>
			</section>
			<HowDroitWorks page="about" homeData={aboutUsData} />
			<OurMission />
			{/* <section className="leadershipTeam w-full px-5 py-12 relative">
				<img src={ellipse1} alt="circle svg" className="absolute top-12 right-12" />
				<img src={polygon3} alt="circle svg" className="absolute top-20 -right-2 z-0" />
				<h2 className="text-base sensation-bold font-medium text-[#1F2B5B]">Leadership Team</h2>
				<h3 className="text-[32px] sensation-bold font-bold">{aboutUsData?.leadershipTeam?.heading}</h3>
				<p className="text-base font-normal mt-3 w-[98%] relative z-30">{aboutUsData?.leadershipTeam?.description}</p>

				<div className="w-full flex flex-col items-center pb-6 pt-32 justify-start relative gap-32">
					{aboutUsData?.leadershipTeam?.teamCards?.map((item) => (
						<div
							key={item?.heading}
							className="card relative z-40  rounded-3xl bg-white flex flex-col items-center w-10/12 mx-auto justify-start"
						>
							<div className="w-full bg-[#5FD7ED] h-72 rounded-t-3xl relative">
								<img src={item?.img} alt="leader img" className="w-10/12 h-auto absolute left-1/2 -translate-x-1/2 bottom-0" />
							</div>
							<div className="py-4 px-6 w-full">
								<h3 className="text-xl font-semibold">{item?.title}</h3>
								<h4 className="text-sm mt-1 font-medium">{item?.position}</h4>
							</div>
						</div>
					))}
					<img src={polygon3} alt="circle svg" className="absolute w-24 -bottom-10 -left-6 rotate-180 z-0" />
				</div>
			</section> */}
			{/* <section className="w-full px-5 py-6">
				<h2 className="text-[32px] font-bold relative z-40">Our Team</h2>
				<p className="text-base font-normal mt-3 w-[98%] relative z-30">
					Our team at Droit Care is committed to our mission of providing exceptional healthcare. With diverse experience and a dedication
					to excellence, they support our organization with integrity and innovation, ensuring the highest standards of patient care.
				</p>
			</section> */}
			{/* <TeamCorousel aboutUsData={aboutUsData} /> */}
			<ServiceFinder isFAQsHOWN={false} partnerShown={false} />
		</main>
	);
};

export default About;
