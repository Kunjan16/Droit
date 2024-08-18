/* eslint-disable no-unused-vars */
import { polygon3 } from "@/assets/images";
import { HealthServiceCallout, HowDroitWorksBanner, OurPartnersCorousel, ServiceFinder, ServicesIncluded } from "@/components/elements";
import { SpecialtiesData } from "@/constants";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

const SpecialtiesDetails = () => {
	const params = useParams();

	useEffect(() => {
		window.scrollTo(0, 0);
		const capitalizedService = params?.service?.charAt(0).toUpperCase() + params?.service?.slice(1);
		document.title = `Droit | ${capitalizedService}`;
	}, []);

	return (
		<main className="w-full">
			<section className="w-full md:hidden my-12 px-5">
				<div className="w-full relative">
					<h4 className="absolute px-6 sensation-bold text-balance top-7 left-1 text-white text-[67.32px] font-bold">
						{SpecialtiesData?.services[params?.service]?.topHeader?.heading}
					</h4>
					{SpecialtiesData?.services[params?.service]?.topHeader?.para}
					<img className="w-full" src={SpecialtiesData?.services[params?.service]?.topHeader?.img} alt="hero banner" />
				</div>
			</section>
			<HealthServiceCallout data={SpecialtiesData?.services[params?.service]?.heroSection}>
				<div className="w-full mb-6 mt-2">
					<img
						className="w-full"
						src={SpecialtiesData?.services[params?.service]?.heroSection?.img}
						alt={SpecialtiesData?.services[params?.service]?.heroSection?.heading}
					/>
				</div>
			</HealthServiceCallout>
			<HealthServiceCallout btnShow={false} data={SpecialtiesData?.services[params?.service]?.serviceDetailsData}>
				{<HowDroitWorksBanner page="specialties" image={SpecialtiesData?.services[params?.service]?.serviceDetailsData?.img} />}
			</HealthServiceCallout>
			<section className="w-full py-12 bg-[#1F2B5B] bg-gradient-to-tr from-[#454964] to-[#363950] text-white">
				<h2 className="text-[32px] sensation-bold md:text-5xl font-bold text-center text-balance ">
					{SpecialtiesData?.services[params?.service]?.whyChooseTherapy?.heading || ""}
				</h2>
				<div className="w-full my-12 flex items-center justify-center px-9 flex-col gap-9 md:flex-row md:flex-wrap md:gap-12">
					{SpecialtiesData?.services[params?.service]?.whyChooseTherapy?.cards?.map((data) => {
						return (
							<div key={data?.title} className="flex items-center justify-start w-full flex-col gap-4 max-w-md">
								<div className="flex items-center justify-start w-full gap-5 ">
									<img src={data?.img} alt={data?.title} className="h-16 w-16" />
									<h3 className="text-xl md:text-[26px] uppercase font-bold">{data?.title}</h3>
								</div>
								<ul className="w-full list-disc md:pl-8">
									{data?.description?.map((desc) => {
										console.log(desc);
										return (
											<li key={desc} className="text-xs md:text-base mt-1 md:max-w-sm">
												{desc}
											</li>
										);
									})}
								</ul>
							</div>
						);
					})}
				</div>
			</section>
			<section className="py-16 w-full relative">
				<h2 className="my-10 text-[32px] sensation-bold font-bold text-center ">Services Included</h2>
				<ServicesIncluded params={params} />
				<Link to="/contact">
					<button className="my-12 mx-auto block rounded-full blue-gradient relative z-40 py-4 text-white px-16 text-xl font-bold">
						Book Now
					</button>
				</Link>
				<img src={polygon3} alt="polygon shape" className="absolute w-28 -right-1 bottom-0" />
				<img src={polygon3} alt="polygon shape" className="absolute right-32 w-8 bottom-32" />
			</section>
			{/* <section className="py-8 w-full relative">
				<h2 className="my-4 px-5 text-[32px] sensation-bold font-bold text-center ">Our Partners</h2>
				<p className="text-base mb-6 px-5 text-center text-balance font-normal">
					We are proud to collaborate with a network of partners, including hospitals, research institutions, and community organizations.
				</p>
				<OurPartnersCorousel />
			</section> */}
			<ServiceFinder currentPage={params?.service} />
		</main>
	);
};

export default SpecialtiesDetails;
