import { Button } from "../ui/button";
import searchIcon from "../../assets/images/searchIcon.svg";

const SearchBar = () => {
	return (
		<section className="w-full mb-5 px-5 md:px-12 md:hidden">
			<Button
				variant="outline"
				className="flex shadow-none hover:bg-white hover:shadow-none outline-none border-none bg-white items-center justify-between px-2 h-auto w-full pr-5 "
			>
				<input
					type="text"
					placeholder="Search your needs... "
					className="w-full h-full py-1 px-2  bg-white text-sm font-normal outline-none"
				/>
				<img src={searchIcon} className="h-6 w-9" alt="search icon" />
			</Button>
		</section>
	);
};

export default SearchBar;
