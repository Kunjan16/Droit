/* eslint-disable react/prop-types */
import { doctorData } from "@/assets/doctors";
import { sthethoscope, union1, union2, union3, union4 } from "@/assets/images";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const DoctorDetails = () => {
	return (
		<main className="w-full">
			<section className="w-full mb-8 mt-4 px-5">
				<div className="py-3 pl-4 pr-1 rounded-3xl bg-white flex items-center justify-start gap-4">
					<div className=" w-24 h-24 rounded-full overflow-hidden  bg-center">
						<img src={doctorData?.imageUrl} alt={doctorData?.name} className="w-full" />
					</div>
					<div className="flex flex-col items-start justify-start gap-1">
						<h2 className="text-lg font-bold">{doctorData?.name}</h2>
						<h5 className="text-sm font-medium opacity-50">{doctorData?.position || ""}</h5>
						<p className="bg-[#5fd8ed64] px-3 py-[5px] text-sm rounded-2xl ">{doctorData?.yoe} years experience overall</p>
						<div className="flex mt-2 mb-1 gap-3 items-center justify-start">
							<img src={sthethoscope} alt="sthethoscope" />
							<p>
								No of surgeries - <span className="font-bold">{doctorData?.surgeriesCount}</span>
							</p>
						</div>
					</div>
				</div>
			</section>
			<section className="px-5">
				<h2 className="text-xl font-bold">About {doctorData?.name}</h2>
				<article className="text-base font-normal mt-3 mb-5">{doctorData?.about}</article>
			</section>
			<section className="px-5">
				<h2 className="text-xl font-bold">Education and Training</h2>
				<article className="text-base font-normal mt-3 mb-5">{doctorData?.education}</article>
			</section>
			<h2 className="text-3xl font-bold px-5 mt-12 mb-6">Areas of Expertise</h2>
			<section className="flex flex-col px-5 mb-12 flex-wrap items-center justify-start gap-5">
				{doctorData?.experiences.map((data, idx) => (
					<DroitWorksCard data={data} idx={idx} key={data.title} />
				))}
			</section>
		</main>
	);
};

export default DoctorDetails;

const DroitWorksCard = ({ data, idx }) => {
	const icons = [union1, union2, union3, union4];
	return (
		<Card className="w-full">
			<CardHeader className="relative">
				<img src={icons[idx]} className="absolute w-24 right-0 top-0" alt="icon" />
				<CardTitle className="text-lg uppercase font-bold text-black mb-4">{data.title}</CardTitle>
				<CardDescription className="text-base w-10/12 font-normal tracking-wider">{data.description}</CardDescription>
			</CardHeader>
		</Card>
	);
};
