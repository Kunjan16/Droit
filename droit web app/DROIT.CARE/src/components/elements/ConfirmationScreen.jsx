/* eslint-disable react/prop-types */
import { useEffect } from "react";

const ConfirmationScreen = ({ message, subtitle, onTimeout, duration }) => {
	useEffect(() => {
		const timer = setTimeout(() => {
			onTimeout();
		}, duration);

		return () => clearTimeout(timer);
	}, [onTimeout]);

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75 z-50">
			<div className="bg-white p-6 rounded-lg text-center">
				<div className="flex items-center justify-center mb-4">
					<span className="text-4xl">✔️</span>
				</div>
				<h2 className="text-xl font-semibold mb-2">{message}</h2>
				<p className="text-sm">{subtitle}</p>
				<button onClick={onTimeout} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md">
					Go back
				</button>
			</div>
		</div>
	);
};

export default ConfirmationScreen;
