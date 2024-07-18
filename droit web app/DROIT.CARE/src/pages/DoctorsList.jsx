import { buildingbg, doc7, ellipse1, vector1 } from "@/assets/images";

const DoctorsList = () => {
	return (
		<main>
			<section className="w-full px-5 mb-12">
				<div className="w-full bg-[#393E56] rounded-3xl pt-12 text-white">
					<h1 className="text-4xl px-6 w-11/12 text-balance font-bold ">Personalized Nursing at Home</h1>
					<p className="text-lg px-6 font-medium mt-5 w-9/12">Experience professional, personalized nursing care right at your home</p>

					<div className="relative mt-5 w-full">
						<img src={ellipse1} alt="polygon2" className="absolute -top-7 right-6" />
						<img src={buildingbg} alt="doctor group" className="w-full" />
						<div className="absolute bottom-0 right-0">
							<img src={doc7} alt="doctor" />
							<img src={vector1} alt="polygon2" className=" absolute bottom-16 right-12 w-44" />
						</div>
					</div>
				</div>
			</section>
		</main>
	);
};

export default DoctorsList;
