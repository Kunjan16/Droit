import { doctorPage1, polygon1 } from "@/assets/images";
import { doctorsPaginationData } from "@/assets/doctors";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMemo, useState } from "react";
import { Rating } from "react-simple-star-rating";
import { Link } from "react-router-dom";
import { ServiceFinder } from "@/components/elements";

const DoctorsList = () => {
	const itemsPerPage = 6;
	const [visibleItems, setVisibleItems] = useState(itemsPerPage); // Initial number of items to display
	const [activeTab, setActiveTab] = useState("doctor");

	const filteredData = useMemo(() => {
		if (activeTab === "all") return doctorsPaginationData;
		return doctorsPaginationData.filter((item) => item.type.toLowerCase().replace(/\s+/g, "") === activeTab.toLowerCase());
	}, [activeTab]);

	const handleTabChange = (value) => {
		setActiveTab(value);
		setVisibleItems(itemsPerPage); // Reset visible items count when the tab changes
	};

	const handleLoadMore = () => {
		setVisibleItems((prevVisibleItems) => prevVisibleItems + itemsPerPage);
	};

	return (
		<main>
			<section className="w-full px-5 mb-12">
				<div className="w-full bg-[#393E56] rounded-3xl pt-12 text-white md flex flex-col items-start justify-start md:flex-row md:items-center">
					<div className=" flex flex-col items-start justify-start md:mb-12 lg:mb-0 lg:gap-4 lg:pl-6">
						<h1 className="text-4xl px-6 sensation-bold md:text-4xl w-11/12 text-balance font-bold max-w-md  md:max-w-6xl lg:w-full lg:text-5xl lg:max-w-full lg:pr-0 lg:-mt-28">
							Personalized Nursing at Home
						</h1>
						<p className="text-lg px-6 font-medium mt-5 w-9/12 max-w-md md:max-w-6xl md:text-lg lg:max-w-full lg:text-xl">
							Experience professional, personalized nursing care right at your home
						</p>
					</div>

					<div className="relative mt-5 w-full md:w-2/3 md:self-end lg:w-[774px]">
						<img src={polygon1} alt="polygon2" className="absolute top-4 md:w-[56px] left-24" />
						<img src={polygon1} alt="polygon2" className="absolute -top-7 right-6" />
						<img src={doctorPage1} alt="doctor group" className="w-full" />
					</div>
				</div>
			</section>
			<h2 className="text-2xl my-3 font-bold px-5 md:text-5xl md:text-center sensation-bold">Find Our Experts</h2>
			<Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
				<TabsList className="flex items-center justify-start gap-2 px-5 bg-transparent w-full md:items-center md:justify-center ">
					<TabsTrigger
						className="text-base font-semibold data-[state=active]:whitespace-break-spaces whitespace-break-spaces data-[state=active]:bg-transparent data-[state=active]:shadow-none  data-[state=active]:underline md:text-xl"
						value="all"
					>
						ALL
					</TabsTrigger>
					<TabsTrigger
						className="text-base font-semibold data-[state=active]:whitespace-break-spaces whitespace-break-spaces  data-[state=active]:bg-transparent data-[state=active]:shadow-none   data-[state=active]:underline md:text-xl"
						value="doctor"
					>
						DOCTORS
					</TabsTrigger>
					<TabsTrigger
						className="text-base font-semibold data-[state=active]:whitespace-break-spaces whitespace-break-spaces  data-[state=active]:bg-transparent data-[state=active]:shadow-none   data-[state=active]:underline md:text-xl"
						value="nurse"
					>
						NURSES
					</TabsTrigger>
				</TabsList>
			</Tabs>

			<section className="mt-10 mb-12 px-5 w-full flex flex-col items-center justify-start sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
				{filteredData.slice(0, visibleItems).map((item, index) => (
					<Link target="_block" to={item?.url} key={index}>
						<Card
							key={index}
							className="overflow-hidden py-4 px-4 relative rounded-3xl flex flex-row items-start gap-4 min-w-[396px] max-w-[396px] sm:w-full"
						>
							<div className="w-1/3">
								<img src={item.imageUrl} alt={item?.name || "not found"} className="w-full h-32 rounded-md" />
							</div>
							<div className="w-2/3 flex flex-col items-start  justify-start gap-1 py-2">
								<h3 className="text-lg font-bold">{item?.name || ""}</h3>
								<h5 className="text-sm font-medium opacity-50">{item?.position || ""}</h5>
								<p>{item?.yoe} years experience overall</p>
								<div className="flex gap-2 items-center">
									<Rating
										iconsCount={5}
										initialValue={item?.ratings || 0}
										readonly={true}
										size={20}
										fillColor="red"
										SVGstrokeColor="yellow"
										className="w-full ratingss"
										allowFraction={true}
									/>
									<p>
										{item?.ratings || 0} ({item.totalRatings})
									</p>
								</div>
								<Link to={item?.url}>
									<button className="text-base font-bold py-2 px-7 blue-gradient rounded-3xl">Book Now</button>
								</Link>
							</div>
						</Card>
					</Link>
				))}
			</section>

			{visibleItems < filteredData.length && (
				<div className="flex justify-center items-center gap-4 mt-4 mb-12 select-none">
					<button onClick={handleLoadMore} className="text-base font-bold py-2 px-7 blue-gradient rounded-3xl">
						Load More
					</button>
				</div>
			)}
			<div className="hidden md:block mt-44">
				<ServiceFinder />
			</div>
		</main>
	);
};

export default DoctorsList;
