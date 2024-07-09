import { GalleryCorousel } from "@/components/elements";
import { SpecialtiesData } from "@/constants";

const Specialties = () => {
	return (
		<main className="w-full">
			<GalleryCorousel data={SpecialtiesData.corouselData} />
		</main>
	);
};

export default Specialties;
