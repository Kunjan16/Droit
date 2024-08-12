import { useState } from "react";

const AddBlog = () => {
	const [formData, setFormData] = useState({
		heading: "",
		desc1: "",
		img: null,
		subSections: [],
	});

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleFileChange = (e) => {
		const { name, files } = e.target;
		setFormData((prev) => ({ ...prev, [name]: files[0] }));
	};

	const handleAddSection = () => {
		if (formData.subSections.length < 8) {
			setFormData((prev) => ({
				...prev,
				subSections: [...prev.subSections, { title: "", description: "", img: null }],
			}));
		}
	};

	const handleSectionChange = (index, e) => {
		const { name, value } = e.target;
		const updatedSections = formData.subSections.map((section, i) => (i === index ? { ...section, [name]: value } : section));
		setFormData((prev) => ({ ...prev, subSections: updatedSections }));
	};

	const handleSectionFileChange = (index, e) => {
		const { name, files } = e.target;
		const updatedSections = formData.subSections.map((section, i) => (i === index ? { ...section, [name]: files[0] } : section));
		setFormData((prev) => ({ ...prev, subSections: updatedSections }));
	};

	const handleDeleteSection = (index) => {
		const updatedSections = formData.subSections.filter((_, i) => i !== index);
		setFormData((prev) => ({ ...prev, subSections: updatedSections }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log(formData);
	};

	return (
		<div className="container mx-auto p-4">
			<form onSubmit={handleSubmit}>
				<div className="mb-4">
					<label className="block text-gray-700 text-sm font-bold mb-2">Heading</label>
					<input
						type="text"
						name="heading"
						value={formData.heading}
						onChange={handleInputChange}
						className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
					/>
				</div>

				<div className="mb-4">
					<label className="block text-gray-700 text-sm font-bold mb-2">Description</label>
					<textarea
						name="desc1"
						value={formData.desc1}
						onChange={handleInputChange}
						className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 h-52 leading-tight focus:outline-none focus:shadow-outline"
					/>
				</div>

				<div className="mb-4">
					<label className="block text-gray-700 text-sm font-bold mb-2">Main Image</label>
					<input
						type="file"
						name="img"
						onChange={handleFileChange}
						className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
					/>
				</div>

				{formData.subSections.map((section, index) => (
					<div key={index} className="mb-4 border p-4 rounded">
						<h3 className="text-lg font-bold mb-2">Section {index + 1}</h3>
						<div className="mb-2">
							<label className="block text-gray-700 text-sm font-bold mb-2">Title</label>
							<input
								type="text"
								name="title"
								value={section.title}
								onChange={(e) => handleSectionChange(index, e)}
								className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							/>
						</div>
						<div className="mb-2">
							<label className="block text-gray-700 text-sm font-bold mb-2">Description</label>
							<textarea
								name="description"
								value={section.description}
								onChange={(e) => handleSectionChange(index, e)}
								className="shadow appearance-none border rounded w-full py-2 px-3 h-52 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							/>
						</div>
						<div className="mb-2">
							<label className="block text-gray-700 text-sm font-bold mb-2">Image</label>
							<input
								type="file"
								name="img"
								onChange={(e) => handleSectionFileChange(index, e)}
								className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							/>
						</div>
						<button
							type="button"
							onClick={() => handleDeleteSection(index)}
							className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
						>
							Delete Section
						</button>
					</div>
				))}

				<button
					type="button"
					onClick={handleAddSection}
					className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mb-4 mr-4"
					disabled={formData.subSections.length >= 8}
				>
					Add Section
				</button>

				<button
					type="submit"
					className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
				>
					Generate Article
				</button>
			</form>

			<div className="mt-10">
				<h1 className="text-[32px] sensation-bold font-bold">{formData.heading}</h1>
				<p className="text-base font-normal my-6">{formData.desc1}</p>
				{formData.img && <img src={URL.createObjectURL(formData.img)} alt="Main" className="w-full mb-12" />}
				{formData.subSections.map((section, index) => {
					const paragraphs =
						section.description.length > 300
							? [section.description.slice(0, 300), section.description.slice(300)]
							: [section.description];
					const isLongDescription = section.description.length > 300;

					return (
						<div key={index}>
							<h2 className="mt-12 mb-8 text-2xl font-semibold">{section.title}</h2>
							{isLongDescription && section.img && (
								<img src={URL.createObjectURL(section.img)} alt="Subsection" className="w-full my-8" />
							)}
							{paragraphs.map((paragraph, idx) => (
								<p key={idx} className="text-base font-normal my-6">
									{paragraph}
								</p>
							))}
							{!isLongDescription && section.img && (
								<img src={URL.createObjectURL(section.img)} alt="Subsection" className="w-full my-8" />
							)}
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default AddBlog;
