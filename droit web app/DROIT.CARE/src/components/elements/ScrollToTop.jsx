// src/components/ScrollToTopButton.js
import { useState, useEffect } from "react";
import { RiScrollToBottomLine } from "react-icons/ri";

const ScrollToTopButton = () => {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const toggleVisibility = () => {
			const windowHeight = window.innerHeight;
			const documentHeight = document.documentElement.scrollHeight - 100;
			const scrolled = window.scrollY;
			console.log(windowHeight + scrolled >= documentHeight);
			if (windowHeight + scrolled >= documentHeight) {
				setIsVisible(true);
			} else {
				setIsVisible(false);
			}
		};

		window.addEventListener("scroll", toggleVisibility);

		return () => {
			window.removeEventListener("scroll", toggleVisibility);
		};
	}, []);

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth",
		});
	};

	return (
		<div className="fixed bottom-24 animate-bounce right-8 z-50" title="Scroll to top">
			{isVisible && (
				<button
					onClick={scrollToTop}
					className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-2 rounded-full shadow-lg transition-opacity duration-300 ease-in-out"
				>
					<RiScrollToBottomLine className="text-3xl rotate-180" />
				</button>
			)}
		</div>
	);
};

export default ScrollToTopButton;
