import { useParams } from "react-router-dom";
import { blogsdata } from "@/assets/resource";
import { useEffect, useState } from "react";

const ResourceDetails = () => {
	const [data, setData] = useState({});
	const params = useParams();

	useEffect(() => {
		setData(blogsdata[parseInt(params.id)]);
	}, [params.id]);

	const splitParagraph = (text) => {
		if (text.length <= 300) return [text];
		const splitIndex = text.lastIndexOf(".", 300) + 1;
		return [text.slice(0, splitIndex).trim(), text.slice(splitIndex).trim()];
	};

	return (
		<main className="w-full">
			<section className="px-5 mt-10 sm:mt-2 mb-8 w-full md:px-10">
				<div className="flex flex-col items-start justify-start sm:items-center md:flex-row md:justify-between sm:pb-6">
					<h2 className="text-[32px] sensation-bold max-w-md md:text-4xl font-bold sm:text-center sm:max-w-xl sm:text-balance md:text-left">
						{data?.heading || ""}
					</h2>
					<p className="text-base font-normal w-11/12 my-6 sm:max-w-md sm:text-center md:text-left">{data?.desc1 || ""}</p>
				</div>
				{data?.img && <img src={data.img} alt="blog img" className="w-full sm:mx-auto max-w-md mb-12 md:max-w-full md:max-h-[508px]" />}
				<div className="w-full md:max-w-2xl md:mx-auto">
					{data?.subSection?.map((item, idx) => {
						const paragraphs = splitParagraph(item?.description || "");
						const isLongDescription = (item?.description || "").length > 300;

						return (
							<div key={idx}>
								<h1 className="mt-12 mb-8 text-2xl text-balance font-semibold">{item?.title}</h1>
								{item?.img && isLongDescription && <img src={item.img} alt="subsection img" className="w-full max-w-md my-8" />}
								{paragraphs.map((paragraph, pIdx) => (
									<p key={pIdx} className="text-sm font-normal my-6">
										{paragraph}
									</p>
								))}
								{item?.img && !isLongDescription && <img src={item.img} alt="subsection img" className="w-full max-w-md my-8" />}
							</div>
						);
					})}
				</div>
			</section>
		</main>
	);
};

export default ResourceDetails;
