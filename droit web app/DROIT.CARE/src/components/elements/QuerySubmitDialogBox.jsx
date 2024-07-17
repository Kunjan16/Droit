/* eslint-disable react/prop-types */
const QuerySubmitDialogBox = ({ title, message, type, onClose }) => {
	const bgColor = type === "error" ? "bg-red-500" : "bg-green-500";

	return (
		<div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center z-50">
			<div className={`${bgColor} bg-opacity-90 rounded-lg shadow-lg p-6 max-w-sm w-full`}>
				<div className="flex justify-between items-center">
					<svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2l4 -4"></path>
					</svg>
					<button className="text-white" onClick={onClose}>
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
						</svg>
					</button>
				</div>
				<div className="mt-4">
					<p className="text-white text-4xl font-bold">{title}</p>
					<p className="text-white text-xl">{message}</p>
				</div>
			</div>
		</div>
	);
};

export default QuerySubmitDialogBox;
