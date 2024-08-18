/* eslint-disable react-hooks/exhaustive-deps */
import { GalleryCorousel } from "@/components/elements";
import { ResourcesData } from "@/constants";
import { resourcesPaginationData } from "@/assets/resource";
import { useState, useMemo, useRef, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { arrowLink, arrowright } from "@/assets/images";
import { Link } from "react-router-dom";

const Resource = () => {
	const itemsPerPage = 6;
	const [currentPage, setCurrentPage] = useState(1);
	const [activeTab, setActiveTab] = useState("all");
	const sectionRef = useRef(null);

	const filteredData = useMemo(() => {
		if (activeTab === "all") return resourcesPaginationData;
		return resourcesPaginationData.filter((item) => item.type.toLowerCase().replace(/\s+/g, "") === activeTab.toLowerCase());
	}, [activeTab]);

	const pageCount = Math.ceil(filteredData.length / itemsPerPage);

	const paginatedData = useMemo(() => {
		const startIndex = (currentPage - 1) * itemsPerPage;
		return filteredData.slice(startIndex, startIndex + itemsPerPage);
	}, [currentPage, filteredData]);

	const handlePageChange = (newPage) => {
		setCurrentPage(newPage);
	};

	const handleTabChange = (value) => {
		setActiveTab(value);
		setCurrentPage(1);
	};

	useEffect(() => {
		if (sectionRef.current) {
			sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	}, [currentPage]);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	useEffect(() => {
		window.scrollTo(0, 0);
		document.title = "Droit | Resources";
	}, [window.on]);

	return (
		<main className="w-full">
			<GalleryCorousel data={ResourcesData.corouselData} />
			<section className="px-5 md:px-10 flex flex-col items-center w-full justify-start gap-5 mt-20 ">
				<h2 className="text-[32px] sensation-bold md:text-5xl leading-[50px] sensation-bold max-w-sm md:max-w-lg text-center text-balance">
					Explore Our Resources for Better Living
				</h2>
				<p className="text-base w-4/5 text-center text-balance">
					Discover our expert-written articles and blog posts for the latest health trends, medical advancements, and wellness tips.
				</p>
			</section>
			<Tabs value={activeTab} ref={sectionRef} onValueChange={handleTabChange} className="w-full mt-10 max-w-[550px] mx-auto">
				<TabsList className="flex items-center justify-center gap-4 bg-transparent">
					<TabsTrigger
						className="text-base font-semibold data-[state=active]:whitespace-break-spaces whitespace-break-spaces data-[state=active]:bg-transparent data-[state=active]:shadow-none  data-[state=active]:underline "
						value="all"
					>
						ALL
					</TabsTrigger>
					<TabsTrigger
						className="text-base font-semibold data-[state=active]:whitespace-break-spaces whitespace-break-spaces  data-[state=active]:bg-transparent data-[state=active]:shadow-none   data-[state=active]:underline "
						value="blogs"
					>
						BLOGS
					</TabsTrigger>
					<TabsTrigger
						className="text-base font-semibold data-[state=active]:whitespace-break-spaces whitespace-break-spaces  data-[state=active]:bg-transparent data-[state=active]:shadow-none   data-[state=active]:underline "
						value="articles"
					>
						ARTICLES
					</TabsTrigger>
					<TabsTrigger
						className="text-base font-semibold data-[state=active]:whitespace-break-spaces whitespace-break-spaces  data-[state=active]:bg-transparent data-[state=active]:shadow-none   data-[state=active]:underline "
						value="news&media"
					>
						NEWS & MEDIA
					</TabsTrigger>
				</TabsList>
			</Tabs>

			<section className="mt-10 mb-12 px-5 w-full select-none flex flex-col items-center justify-start md:flex-row md:flex-wrap md:justify-center gap-6">
				{paginatedData.length > 0 ? (
					paginatedData.map((item, index) => (
						<Link to={`/resource/${item?.id}`} key={index}>
							<Card className="overflow-hidden py-4 px-4 lg:py-2 lg:px-2 relative rounded-2xl max-w-sm">
								<CardHeader className="p-0">
									<img src={item.imageUrl} alt={item.title} className="w-full  rounded-2xl object-cover" />
								</CardHeader>
								<CardContent className="p-4">
									<CardTitle className="text-sm font-normal bg-gray-200 inline-block px-2 py-1 rounded">{item.type}</CardTitle>
									<h3 className="text-lg font-semibold mt-2">{item.title}</h3>
									<p className="text-sm text-gray-600 mt-1">{item.description}</p>
								</CardContent>
								<Link to={`/resource/${item?.id}`}>
									<div className="p-3 flex items-center scale-125 float-right blue-gradient w-fit rounded-full">
										<img src={arrowLink} alt="link" />
									</div>
								</Link>
							</Card>
						</Link>
					))
				) : (
					<div className="flex flex-col items-center justify-center w-full py-20">
						<div className="text-6xl mb-4">🚀</div>
						<h3 className="text-3xl font-bold text-[#5FD7ED] mb-2">Coming Soon!</h3>
						<p className="text-xl text-gray-600 text-center max-w-md">
							We&apos;re working on bringing you amazing content for better living. Stay tuned for updates!
						</p>
					</div>
				)}
			</section>

			{pageCount > 1 && (
				<div className="flex justify-between px-8 items-center gap-4 mt-4 mb-12 select-none">
					<div>
						<h2 className="text-2xl font-semibold text-[#5FD7ED]">
							{currentPage < 10 ? "0" + currentPage : currentPage} <span className="text-black font-medium">/ {pageCount}</span>
						</h2>
					</div>
					<div className="flex items-center justify-center gap-2">
						<button
							onClick={() => handlePageChange(currentPage - 1)}
							disabled={currentPage === 1}
							className="p-4 border-2 border-slate-400 hover:border-black flex items-center justify-center hover:scale-105 duration-300 rounded-full transition-all cursor-pointer"
						>
							<img src={arrowright} alt="previous page" className="w-6 rotate-180" />
						</button>
						<button
							onClick={() => handlePageChange(currentPage + 1)}
							disabled={currentPage === pageCount}
							className="p-4 border-2 border-slate-400 hover:border-black flex items-center justify-center hover:scale-105 duration-300 rounded-full transition-all cursor-pointer"
						>
							<img src={arrowright} alt="next page" className="w-6" />
						</button>
					</div>
				</div>
			)}
		</main>
	);
};

export default Resource;
