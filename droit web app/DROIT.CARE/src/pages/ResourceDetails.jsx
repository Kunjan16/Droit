import { useParams } from "react-router-dom";
import { blogsdata } from "@/assets/resource";
import { useEffect, useState } from "react";

const ResourceDetails = () => {
	const [data, setData] = useState({});
	const params = useParams();

	useEffect(() => {
		setData(blogsdata[parseInt(params.id)]);
	}, [params.id]);

	const randomIndex = Math.floor(Math.random() * (data?.subHeading?.length || 0));

	const splitParagraph = (text) => {
		if (text.length <= 100) return [text];
		const splitIndex = text.lastIndexOf(".", 100) + 1;
		return [text.slice(0, splitIndex).trim(), text.slice(splitIndex).trim()];
	};

	return (
		<main className="w-full">
			<section className="px-5 mt-10 mb-8 w-full">
				<h1 className="text-3xl font-bold">{data?.heading || ""}</h1>
				<p className="text-base font-normal w-11/12 my-6">{data?.desc1 || ""}</p>
				<img src={data?.img1} alt="blog img" className="w-full mb-12" />
				{data?.subHeading?.map((item, idx) => {
					const desc = data?.subDesc[idx];
					const paragraphs = splitParagraph(desc || "");
					return (
						<div key={idx}>
							<h1 className="mt-12 mb-8 text-2xl font-semibold">{item}</h1>
							{paragraphs.map((paragraph, pIdx) => (
								<p key={pIdx} className="text-base font-normal my-6">
									{paragraph}
								</p>
							))}
							{idx === randomIndex && <img src={data?.img2} alt="additional blog img" className="w-full my-8" />}
						</div>
					);
				})}
			</section>
		</main>
	);
};

export default ResourceDetails;
