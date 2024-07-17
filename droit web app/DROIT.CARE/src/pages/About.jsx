import { docgroup, ellipse1, polygon1, polygon3, vector1 } from "@/assets/images";
import { HowDroitWorks, OurMission, ServiceFinder, TeamCorousel } from "@/components/elements";
import { aboutUsData } from "@/constants";
import { Link } from "react-router-dom";

const About = () => {
	return (
		<main className="w-full">
			<section className="w-full px-5 mb-12">
				<div className="w-full bg-[#393E56] rounded-3xl px-6 pt-12 text-white">
					<h1 className="text-4xl w-11/12 text-balance font-bold ">Caring for Your Health, Every Step of the Way</h1>
					<p className="text-lg font-medium mt-5 w-9/12">Dedicated to Providing Compassionate, Patient-Centered Healthcare</p>
					<Link to="/contact">
						<button className="mt-5 rounded-full py-4 px-12 text-base blue-gradient">Learn More</button>
					</Link>
					<div className="relative mt-5 w-full">
						<img src={polygon1} alt="polygon2" className="absolute -top-12 right-20" />
						<img src={vector1} alt="polygon2" className="absolute top-16 w-full scale-x-110 -left-3" />
						<img src={ellipse1} alt="polygon2" className="absolute -top-36 right-2" />
						<img src={docgroup} alt="doctor group" className="w-full" />
					</div>
				</div>
			</section>
			<HowDroitWorks homeData={aboutUsData} />
			<OurMission />
			<section className="leadershipTeam w-full px-5 py-12 relative">
				<img src={ellipse1} alt="circle svg" className="absolute top-12 right-12" />
				<img src={polygon3} alt="circle svg" className="absolute top-20 -right-2 z-0" />
				<h2 className="text-base font-medium text-[#1F2B5B]">Leadership Team</h2>
				<h3 className="text-3xl font-bold">{aboutUsData?.leadershipTeam?.heading}</h3>
				<p className="text-base font-normal mt-3 w-[98%] relative z-30">{aboutUsData?.leadershipTeam?.description}</p>

				<div className="w-full flex flex-col items-center pb-6 pt-32 justify-start relative gap-28">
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
			</section>
			<section className="w-full px-5 py-6">
				<h2 className="text-3xl font-bold relative z-40">Our Team</h2>
				<p className="text-base font-normal mt-3 w-[98%] relative z-30">
					Our team at Droit Care is committed to our mission of providing exceptional healthcare. With diverse experience and a dedication
					to excellence, they support our organization with integrity and innovation, ensuring the highest standards of patient care.
				</p>
			</section>
			<TeamCorousel aboutUsData={aboutUsData} />
			<ServiceFinder isFAQsHOWN={false} partnerShown={true} />
		</main>
	);
};

export default About;
