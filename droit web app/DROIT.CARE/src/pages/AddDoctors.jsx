import { ConfirmationScreen } from "@/components/elements";
import { useState } from "react";

const AddDoctors = () => {
	const [formData, setFormData] = useState({
		name: "",
		type: "doctor", // default to doctor
		position: "",
		yoe: "",
		imageFile: null, // File object for image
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

	const [imagePreview, setImagePreview] = useState(""); // For image preview
	const [showConfirmation, setShowConfirmation] = useState(false);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData({
			...formData,
			[name]: value,
		});
	};

	const handleFileChange = (e) => {
		const file = e.target.files[0];
		setFormData({ ...formData, imageFile: file });

		// Create a preview URL
		if (file) {
			const previewUrl = URL.createObjectURL(file);
			setImagePreview(previewUrl);
		} else {
			setImagePreview("");
		}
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

		// Create a FormData object for file uploads
		const formDataToSubmit = new FormData();
		for (const key in formData) {
			if (Object.prototype.hasOwnProperty.call(formData, key)) {
				if (key === "imageFile" && formData.imageFile) {
					formDataToSubmit.append("imageFile", formData.imageFile);
				} else {
					formDataToSubmit.append(key, formData[key]);
				}
			}
		}

		// Example of sending data to an API
		// fetch('YOUR_API_ENDPOINT', {
		//   method: 'POST',
		//   body: formDataToSubmit,
		// })
		// .then(response => response.json())
		// .then(data => console.log(data))
		// .catch(error => console.error('Error:', error));

		console.log("Form Data:", formDataToSubmit);
		setShowConfirmation(true); // Show confirmation screen on form submission
	};

	const handleTimeout = () => {
		setShowConfirmation(false);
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
							<label className="block text-gray-700 text-sm font-bold mb-2">Type:</label>
							<select
								name="type"
								value={formData.type}
								onChange={handleChange}
								className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							>
								<option value="doctor">Doctor</option>
								<option value="nurse">Nurse</option>
							</select>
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
							<label className="block text-gray-700 text-sm font-bold mb-2">Image:</label>
							<input
								type="file"
								name="imageFile"
								accept="image/*" // Allows jpg, png, and other image formats
								onChange={handleFileChange}
								className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							/>
							{imagePreview && (
								<div className="mt-4">
									<img src={imagePreview} alt="Doctor" className="max-w-full h-auto rounded-md" />
								</div>
							)}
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
							placeholder="Enter professional affiliation details"
							className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24"
						/>
					</div>
					<div>
						<label className="block text-gray-700 text-sm font-bold mb-2">Patient Philosophy:</label>
						<textarea
							name="patientPhilosphy"
							value={formData.patientPhilosphy}
							onChange={handleChange}
							placeholder="Enter patient philosophy details"
							className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24"
						/>
					</div>
					<div>
						<label className="block text-gray-700 text-sm font-bold mb-2">Experience:</label>
						{formData.experiences.map((experience, index) => (
							<div key={index} className="mb-4">
								<input
									type="text"
									name="title"
									value={experience.title}
									onChange={(e) => handleExperienceChange(index, e)}
									placeholder="Title"
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-2"
								/>
								<textarea
									name="description"
									value={experience.description}
									onChange={(e) => handleExperienceChange(index, e)}
									placeholder="Description"
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24"
								/>
							</div>
						))}
						<button type="button" onClick={addExperience} className="bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-blue-700">
							Add Experience
						</button>
					</div>
					<div>
						<label className="block text-gray-700 text-sm font-bold mb-2">FAQ:</label>
						{formData.faq.map((faqItem, index) => (
							<div key={index} className="mb-4">
								<input
									type="text"
									name="title"
									value={faqItem.title}
									onChange={(e) => handleFaqChange(index, e)}
									placeholder="Title"
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-2"
								/>
								<textarea
									name="content"
									value={faqItem.content}
									onChange={(e) => handleFaqChange(index, e)}
									placeholder="Content"
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24"
								/>
							</div>
						))}
						<button type="button" onClick={addFaq} className="bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-blue-700">
							Add FAQ
						</button>
					</div>
					<div className="text-center">
						<button type="submit" className="bg-green-500 text-white px-6 py-2 rounded shadow hover:bg-green-700">
							Submit
						</button>
					</div>
				</form>
				{showConfirmation && (
					<ConfirmationScreen
						message="Form submitted successfully!"
						duration={2000}
						subtitle="Doctors are added to the database"
						onTimeout={handleTimeout}
					/>
				)}
			</div>
		</div>
	);
};

export default AddDoctors;
