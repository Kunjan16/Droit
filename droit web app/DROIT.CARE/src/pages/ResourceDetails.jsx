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
			<section className="px-5 mt-10 mb-8 w-full">
				<h1 className="text-[32px] font-bold">{data?.heading || ""}</h1>
				<p className="text-base font-normal w-11/12 my-6">{data?.desc1 || ""}</p>
				{data?.img && <img src={data.img} alt="blog img" className="w-full mb-12" />}
				{data?.subSection?.map((item, idx) => {
					const paragraphs = splitParagraph(item?.description || "");
					const isLongDescription = (item?.description || "").length > 300;

					return (
						<div key={idx}>
							<h1 className="mt-12 mb-8 text-2xl font-semibold">{item?.title}</h1>
							{item?.img && isLongDescription && <img src={item.img} alt="subsection img" className="w-full my-8" />}
							{paragraphs.map((paragraph, pIdx) => (
								<p key={pIdx} className="text-base font-normal my-6">
									{paragraph}
								</p>
							))}
							{item?.img && !isLongDescription && <img src={item.img} alt="subsection img" className="w-full my-8" />}
						</div>
					);
				})}
			</section>
		</main>
	);
};

export default ResourceDetails;
