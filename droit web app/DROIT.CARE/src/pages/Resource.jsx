import { GalleryCorousel } from "@/components/elements";
import { ResourcesData } from "@/constants";

const Resource = () => {
	return (
		<main className="w-full">
			<GalleryCorousel data={ResourcesData.corouselData} />
		</main>
	);
};

export default Resource;
