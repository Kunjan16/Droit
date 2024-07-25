/* eslint-disable react/prop-types */
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HealthServiceCallout, HowDroitWorksBanner } from "@/components/elements";

const HowDroitWorks = ({ homeData, page }) => {
	return (
		<>
			<HealthServiceCallout data={homeData.howDroitWorks}>
				{<HowDroitWorksBanner images={homeData?.howDroitWorks?.images} page={page} />}
			</HealthServiceCallout>
			<section className="flex flex-col px-5 flex-wrap items-center justify-start gap-5">
				{homeData?.droitCardData.map((data) => (
					<DroitWorksCard data={data} key={data.title} />
				))}
			</section>
		</>
	);
};

export default HowDroitWorks;

const DroitWorksCard = ({ data }) => {
	return (
		<Card className="w-full">
			<CardHeader className="relative">
				<img src={data.icon} className="absolute w-20 right-0 top-0" alt="icon" />
				<CardTitle className="text-lg uppercase font-bold text-black mb-4">{data.title}</CardTitle>
				<CardDescription className="text-base w-10/12 font-normal ">{data.description}</CardDescription>
			</CardHeader>
		</Card>
	);
};
