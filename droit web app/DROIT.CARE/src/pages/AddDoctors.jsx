import { ConfirmationScreen } from "@/components/elements";
import { useState } from "react";

const AddDoctors = () => {
	const [formData, setFormData] = useState({
		name: "",
		position: "",
		yoe: "",
		imageUrl: "",
		ratings: "",
		totalRatings: "",
		surgeriesCount: "",
		about: "",
		education: "",
		professionalAffiliation: "",
		patientPhilosphy: "",
		experiences: [{ title: "", description: "" }],
		faq: [{ title: "", content: "" }],
	});

	const [showConfirmation, setShowConfirmation] = useState(false);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData({
			...formData,
			[name]: value,
		});
	};

	const handleExperienceChange = (index, e) => {
		const { name, value } = e.target;
		const updatedExperiences = formData.experiences.map((exp, i) => (i === index ? { ...exp, [name]: value } : exp));
		setFormData({ ...formData, experiences: updatedExperiences });
	};

	const handleFaqChange = (index, e) => {
		const { name, value } = e.target;
		const updatedFaq = formData.faq.map((faq, i) => (i === index ? { ...faq, [name]: value } : faq));
		setFormData({ ...formData, faq: updatedFaq });
	};

	const addExperience = () => {
		setFormData({ ...formData, experiences: [...formData.experiences, { title: "", description: "" }] });
	};

	const addFaq = () => {
		setFormData({ ...formData, faq: [...formData.faq, { title: "", content: "" }] });
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log(formData);
		setShowConfirmation(true); // Show confirmation screen on form submission
	};

	const handleTimeout = () => {
		setShowConfirmation(false); // Hide confirmation screen
		// You can add additional logic here if needed, e.g., redirecting to another page
	};

	return (
		<div className="container mx-auto p-4">
			<div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md">
				<h1 className="text-2xl font-bold mb-8 text-center">Add New Doctor</h1>
				<form onSubmit={handleSubmit} className="space-y-6">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label className="block text-gray-700 text-sm font-bold mb-2">Doctor&apos;s Name:</label>
							<input
								type="text"
								name="name"
								value={formData.name}
								onChange={handleChange}
								placeholder="Enter doctor's name"
								className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							/>
						</div>
						<div>
							<label className="block text-gray-700 text-sm font-bold mb-2">Position:</label>
							<input
								type="text"
								name="position"
								value={formData.position}
								onChange={handleChange}
								placeholder="Enter position"
								className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							/>
						</div>
						<div>
							<label className="block text-gray-700 text-sm font-bold mb-2">Years of Experience:</label>
							<input
								type="number"
								name="yoe"
								value={formData.yoe}
								onChange={handleChange}
								placeholder="Enter years of experience"
								className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							/>
						</div>
						<div>
							<label className="block text-gray-700 text-sm font-bold mb-2">Image URL:</label>
							<input
								type="text"
								name="imageUrl"
								value={formData.imageUrl}
								onChange={handleChange}
								placeholder="Enter image URL"
								className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							/>
						</div>
						<div>
							<label className="block text-gray-700 text-sm font-bold mb-2">Ratings:</label>
							<input
								type="number"
								name="ratings"
								step="0.1"
								value={formData.ratings}
								onChange={handleChange}
								placeholder="Enter ratings"
								className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							/>
						</div>
						<div>
							<label className="block text-gray-700 text-sm font-bold mb-2">Total Ratings:</label>
							<input
								type="number"
								name="totalRatings"
								value={formData.totalRatings}
								onChange={handleChange}
								placeholder="Enter total ratings"
								className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							/>
						</div>
						<div>
							<label className="block text-gray-700 text-sm font-bold mb-2">Surgeries Count:</label>
							<input
								type="number"
								name="surgeriesCount"
								value={formData.surgeriesCount}
								onChange={handleChange}
								placeholder="Enter surgeries count"
								className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							/>
						</div>
					</div>
					<div>
						<label className="block text-gray-700 text-sm font-bold mb-2">About:</label>
						<textarea
							name="about"
							value={formData.about}
							onChange={handleChange}
							placeholder="Write a brief about the doctor"
							className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24"
						/>
					</div>
					<div>
						<label className="block text-gray-700 text-sm font-bold mb-2">Education:</label>
						<textarea
							name="education"
							value={formData.education}
							onChange={handleChange}
							placeholder="Enter education details"
							className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24"
						/>
					</div>
					<div>
						<label className="block text-gray-700 text-sm font-bold mb-2">Professional Affiliation:</label>
						<textarea
							name="professionalAffiliation"
							value={formData.professionalAffiliation}
							onChange={handleChange}
							placeholder="Enter professional affiliations"
							className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24"
						/>
					</div>
					<div>
						<label className="block text-gray-700 text-sm font-bold mb-2">Patient Philosophy:</label>
						<textarea
							name="patientPhilosphy"
							value={formData.patientPhilosphy}
							onChange={handleChange}
							placeholder="Enter patient philosophy"
							className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24"
						/>
					</div>
					<div>
						<label className="block text-gray-700 text-sm font-bold mb-2">Experiences:</label>
						{formData.experiences.map((exp, index) => (
							<div key={index} className="mb-4 border p-4 rounded-md">
								<div className="mb-2">
									<label className="block text-gray-700 text-sm font-bold mb-1">Title:</label>
									<input
										type="text"
										name="title"
										value={exp.title}
										onChange={(e) => handleExperienceChange(index, e)}
										placeholder="Title"
										className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
									/>
								</div>
								<div className="mb-2">
									<label className="block text-gray-700 text-sm font-bold mb-1">Description:</label>
									<textarea
										name="description"
										value={exp.description}
										onChange={(e) => handleExperienceChange(index, e)}
										placeholder="Description"
										className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24"
									/>
								</div>
							</div>
						))}
						<button
							type="button"
							onClick={addExperience}
							className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
						>
							Add Experience
						</button>
					</div>
					<div>
						<label className="block text-gray-700 text-sm font-bold mb-2">FAQ:</label>
						{formData.faq.map((faq, index) => (
							<div key={index} className="mb-4 border p-4 rounded-md">
								<div className="mb-2">
									<label className="block text-gray-700 text-sm font-bold mb-1">Title:</label>
									<input
										type="text"
										name="title"
										value={faq.title}
										onChange={(e) => handleFaqChange(index, e)}
										placeholder="Title"
										className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
									/>
								</div>
								<div className="mb-2">
									<label className="block text-gray-700 text-sm font-bold mb-1">Content:</label>
									<textarea
										name="content"
										value={faq.content}
										onChange={(e) => handleFaqChange(index, e)}
										placeholder="Content"
										className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24"
									/>
								</div>
							</div>
						))}
						<button
							type="button"
							onClick={addFaq}
							className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
						>
							Add FAQ
						</button>
					</div>
					<div className="text-center">
						<button
							type="submit"
							className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
						>
							Add Doctor
						</button>
					</div>
				</form>
			</div>
			{showConfirmation && (
				<ConfirmationScreen
					message={{ title: "Doctor Added", subtitle: "The doctor's details have been successfully added." }}
					onTimeout={handleTimeout}
				/>
			)}
		</div>
	);
};

export default AddDoctors;
