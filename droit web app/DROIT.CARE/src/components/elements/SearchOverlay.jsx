/* eslint-disable react/prop-types */
// import { cn } from "@/lib/utils";

import { Calculator, Calendar, Smile, User } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "../ui/command";

const SearchOverlay = ({ isOpen, setIsOpen }) => {
	// const handleClose = () => {
	// 	setIsOpen(false);
	// };

	return (
		<div className="absolute z-50 md:top-[125%] md:-left-[550%] w-full  md:w-[100px]  left-0 top-[110%] px-5">
			{/* Search Bar Button */}

			{/* Overlay */}
			{isOpen && (
				<Command className="rounded-lg border md:w-fit w-full shadow-md md:min-w-[350px]">
					<CommandInput placeholder="Type a command or search..." />
					<CommandList>
						<CommandEmpty>No results found.</CommandEmpty>
						<CommandGroup heading="Our Doctors">
							<CommandItem>
								<Calendar className="mr-2 h-4 w-4" />
								<span>Calendar</span>
							</CommandItem>
							<CommandItem>
								<Smile className="mr-2 h-4 w-4" />
								<span>Search Emoji</span>
							</CommandItem>
							<CommandItem disabled>
								<Calculator className="mr-2 h-4 w-4" />
								<span>Calculator</span>
							</CommandItem>
						</CommandGroup>
						<CommandSeparator />
						<CommandGroup heading="Our Services">
							<CommandItem>
								<User className="mr-2 h-4 w-4" />
								<span>Maternity</span>
								<CommandShortcut>⌘P</CommandShortcut>
							</CommandItem>
							<CommandItem>
								<User className="mr-2 h-4 w-4" />
								<span>Dermatology</span>
								<CommandShortcut>⌘P</CommandShortcut>
							</CommandItem>
						</CommandGroup>
						<CommandGroup heading="Settings">
							<CommandItem>
								<User className="mr-2 h-4 w-4" />
								<span>Profile</span>
								<CommandShortcut>⌘P</CommandShortcut>
							</CommandItem>
						</CommandGroup>
					</CommandList>
				</Command>
			)}
		</div>
	);
};

export default SearchOverlay;
