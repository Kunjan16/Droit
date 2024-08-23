import { useNavigate } from "react-router-dom";
import { searchIcon } from "../../assets/images";

const SearchBar = () => {
	const navigate = useNavigate();
	return (
		<section className="w-full mb-5 relative px-5 md:px-12 md:hidden">
			<button
				className="flex cursor-pointer shadow-none  hover:bg-white hover:shadow-none outline-none border-none bg-white items-center justify-between px-2 h-auto w-full pr-5 rounded-md"
				onClick={() => {
					navigate("/search");
				}}
			>
				<input
					type="text"
					placeholder="Search your needs... "
					className="w-full cursor-pointer pointer-events-none h-full py-3 px-2  bg-white text-sm font-normal outline-none"
					disabled
				/>
				<img src={searchIcon} className="h-6 w-9" alt="search icon" />
			</button>
		</section>
	);
};

export default SearchBar;
