import { Loader as Loader2 } from "lucide-react";

const Loader = () => {
	return (
		<div className="h-screen fixed top-0 left-0 z-50 w-full bg-[#e4ebf2] flex items-center justify-center overflow-hidden">
			<Loader2 className="animate-spin h-16 w-16" />
		</div>
	);
};

export default Loader;
