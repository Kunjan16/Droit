/* eslint-disable react/prop-types */
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HealthServiceCallout, HowDroitWorksBanner } from "@/components/elements";

const HowDroitWorks = ({ homeData, page }) => {
	return (
		<div className="w-full md:flex items-center justify-center">
			<div className="w-full md:w-[45%]">
				<HealthServiceCallout orientation="tb" data={homeData.howDroitWorks}>
					{<HowDroitWorksBanner images={homeData?.howDroitWorks?.images} page={page} />}
				</HealthServiceCallout>
			</div>
			<section className="flex flex-col px-5  items-center justify-start gap-5 md:flex-row md:w-[55%] md:flex-wrap md:gap-y-3 gap-x-3 md:items-center md:justify-center md:px-0 md:pr-4">
				{homeData?.droitCardData.map((data) => (
					<DroitWorksCard data={data} key={data.title} />
				))}
			</section>
		</div>
	);
};

export default HowDroitWorks;

const DroitWorksCard = ({ data }) => {
	return (
		<Card className="w-full md:max-w-[600px] md:min-w-[180px] md:w-[47%] xl:w-[49%] md:h-60  lg:h-48 xl:h-44">
			<CardHeader className="relative">
				<img src={data.icon} className="absolute w-28 right-0 top-0 md:w-16" alt="icon" />
				<CardTitle className="text-lg uppercase font-bold sensation-bold text-black mb-4 md:text-md">{data.title}</CardTitle>
				<CardDescription className="text-xs w-11/12 font-normal md:w-full">{data.description}</CardDescription>
			</CardHeader>
		</Card>
	);
};
