import { searchIcon } from "../../assets/images";
import SearchOverlay from "./SearchOverlay";
import { useAuth } from "@/contexts/AuthContext";

const SearchBar = () => {
	const { isOpen, setIsOpen } = useAuth();
	return (
		<section className="w-full mb-5 relative px-5 md:px-12 md:hidden">
			<button
				className="flex cursor-pointer shadow-none  hover:bg-white hover:shadow-none outline-none border-none bg-white items-center justify-between px-2 h-auto w-full pr-5 rounded-md"
				onClick={() => {
					setIsOpen(true);
				}}
			>
				<input
					type="text"
					placeholder="Search your needs... "
					disabled
					className="w-full cursor-pointer pointer-events-none h-full py-3 px-2  bg-white text-sm font-normal outline-none"
				/>
				<img src={searchIcon} className="h-6 w-9" alt="search icon" />
			</button>
			<SearchOverlay isOpen={isOpen} setIsOpen={setIsOpen} />
		</section>
	);
};

export default SearchBar;
