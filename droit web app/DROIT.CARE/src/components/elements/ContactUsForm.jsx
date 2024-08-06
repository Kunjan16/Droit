import { useState } from "react";
import { QuerySubmitDialogBox, submitQueryForm } from ".";
import { FaAngleDown } from "react-icons/fa6";

const ContactUsForm = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [name, setFullName] = useState("");
	const [nameError, setNameError] = useState("");

	const [email, setEmail] = useState("");
	const [emailError, setEmailError] = useState("");

	const [phone, setPhoneNumber] = useState("");
	const [phoneError, setPhoneError] = useState("");

	const [type_of_service, setServiceType] = useState("");
	const [serviceTypeError, setServiceTypeError] = useState("");

	const [description, setDescription] = useState("");
	const [descriptionError, setDescriptionError] = useState("");

	const [medical_histor, setMedicalHistory] = useState("");

	const [dialogVisible, setDialogVisible] = useState(false);
	const [dialogContent, setDialogContent] = useState({ title: "", message: "", type: "" });

	const showDialog = (title, message, type) => {
		setDialogContent({ title, message, type });
		setDialogVisible(true);
	};

	const handleClose = () => {
		setDialogVisible(false);
	};

	const validateEmail = (value) => {
		// Regex for basic email validation
		const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return regex.test(value);
	};

	const validatePhone = (value) => {
		// Regex for basic phone number validation (10 digits)
		const regex = /^[0-9]{10}$/;
		return regex.test(value);
	};

	const validateForm = () => {
		let valid = true;

		if (name.trim() === "") {
			setNameError("Name cannot be empty");
			valid = false;
		} else {
			setNameError("");
		}

		if (email.trim() === "" || !validateEmail(email)) {
			setEmailError("Enter a valid email address");
			valid = false;
		} else {
			setEmailError("");
		}

		if (phone.trim() === "" || !validatePhone(phone)) {
			setPhoneError("Enter a valid 10-digit phone number");
			valid = false;
		} else {
			setPhoneError("");
		}

		if (type_of_service.trim() === "") {
			setServiceTypeError("Select a service type");
			valid = false;
		} else {
			setServiceTypeError("");
		}

		if (description.trim() === "") {
			setDescriptionError("Description cannot be empty");
			valid = false;
		} else {
			setDescriptionError("");
		}

		return valid;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!validateForm()) {
			return;
		}

		var items = { name, email, phone, type_of_service, description, medical_histor };
		const res = await submitQueryForm(items);

		if (res.status === "success") {
			showDialog(
				"Thank You for Reaching Out!",
				"We've successfully received your information. Our team of healthcare professionals is reviewing your details and will contact you within 24hrs\nWe look forward to helping you on your journey to better health!",
				"success"
			);
		} else if (res.status === "error") {
			showDialog("Error", res.message, "error");
		} else {
			showDialog("Error", "Something went wrong.\nPlease Try again later", "error");
		}
	};

	return (
		<div className="w-full lg:w-3/5 px-5 mx-auto mt-8 lg:mt-4">
			<form onSubmit={handleSubmit} className="pt-6 pb-8 mb-4">
				<div className="w-full flex flex-col md:flex-row md:gap-6">
					<div className="mb-4 w-full">
						<label className="block text-[#494949] text-sm mb-1 font-normal" htmlFor="fullName">
							Full Name
						</label>
						<input
							className={`shadow-md appearance-none border-none outline-none rounded-[8px] w-full py-4 px-4 placeholder:text-gray-400 text-black text-base font-medium  ${
								nameError ? "border-red-500 font-bold" : ""
							}`}
							id="fullName"
							type="text"
							placeholder="Full Name"
							value={name}
							onChange={(e) => setFullName(e.target.value)}
							required
						/>
						{nameError && <p className="text-red-500 text-xs italic">{nameError}</p>}
					</div>
					<div className="mb-4 w-full">
						<label className="block text-[#494949] text-sm mb-1 font-normal" htmlFor="email">
							Email Address
						</label>
						<input
							className={`shadow-md appearance-none border-none outline-none rounded-[8px] w-full py-4 px-4 placeholder:text-gray-400 text-black text-base font-medium ${
								emailError ? "border-red-500 font-bold" : ""
							}`}
							id="email"
							type="email"
							placeholder="Email Address"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
						/>
						{emailError && <p className="text-red-500 text-xs italic">{emailError}</p>}
					</div>
				</div>
				<div className="w-full flex flex-col md:flex-row md:gap-6">
					<div className="mb-4 w-full">
						<label className="block text-[#494949] text-base mb-1 font-normal" htmlFor="phoneNumber">
							Phone Number
						</label>
						<input
							className={`shadow-md appearance-none border-none outline-none rounded-[8px] w-full py-4 px-4 placeholder:text-gray-400 text-black text-base font-medium ${
								phoneError ? "border-red-500 font-bold" : ""
							}`}
							id="phoneNumber"
							type="tel"
							placeholder="Phone Number"
							value={phone}
							onChange={(e) => setPhoneNumber(e.target.value)}
							required
						/>
						{phoneError && <p className="text-red-500 text-xs italic">{phoneError}</p>}
					</div>
					<div className="mb-4 w-full">
						<label className="block text-[#494949] text-base mb-1 font-normal" htmlFor="serviceType">
							Type of Service Needed
						</label>
						<div className="relative w-full" onClick={() => setIsOpen(!isOpen)}>
							<FaAngleDown
								className={`absolute top-1/2 right-6 transform origin-center  transition-transform duration-300 pointer-events-none`}
								style={isOpen ? { transform: "translateY(-50%) rotate(180deg)" } : { transform: "translateY(-50%)" }}
							/>
							<select
								className={`shadow-md appearance-none border-none outline-none rounded-[8px] w-full py-4 px-4 placeholder:text-gray-400 text-gray-400 text-base font-medium ${
									serviceTypeError ? "border-red-500 font-bold" : ""
								}`}
								id="serviceType"
								value={type_of_service}
								onChange={(e) => setServiceType(e.target.value)}
								required
							>
								<option style={{ padding: "24px" }} value="">
									Select Type of Service
								</option>
								<option value="Maternity Care">Maternity Care</option>
								<option value="Vaccination">Vaccination</option>
								<option value="Critical Care">Critical Care</option>
								<option value="Dermatology">Dermatology</option>
								<option value="General consultation">General consultation</option>
							</select>
						</div>
						{serviceTypeError && <p className="text-red-500 text-xs italic">{serviceTypeError}</p>}
					</div>
				</div>
				<div className="w-full flex flex-col lg:flex-row lg:gap-6">
					<div className="mb-4 w-full">
						<label className="block text-[#494949] text-base  mb-1 font-normal" htmlFor="description">
							Description (Brief Description of Health Concern)
						</label>
						<textarea
							className={`shadow-md appearance-none border-none outline-none rounded-lg w-full py-2 px-3 placeholder:text-gray-400 text-black text-base  focus:outline-none ${
								descriptionError ? "border-red-500 font-bold" : ""
							}`}
							id="description"
							placeholder="Description"
							value={description}
							onChange={(e) => setDescription(e.target.value)}
							rows="4"
							required
						/>
						{descriptionError && <p className="text-red-500 text-xs italic">{descriptionError}</p>}
					</div>
					<div className="mb-4 w-full">
						<label className="block text-[#494949] text-base mb-1 font-normal" htmlFor="medicalHistory">
							Any Previous Medical History or Ongoing Treatments (optional)
						</label>
						<textarea
							className="shadow-md appearance-none border-none outline-none rounded-lg w-full py-2 px-3 placeholder:text-gray-400 text-black text-base  focus:outline-none"
							id="medicalHistory"
							placeholder="Medical History"
							value={medical_histor}
							onChange={(e) => setMedicalHistory(e.target.value)}
							rows="4"
						/>
					</div>
				</div>
				<div className="flex items-center w-full justify-between">
					<button className="w-full blue-gradient py-3 px-6  rounded-3xl text-center text-white text-xl font-bold " type="submit">
						Submit
					</button>
				</div>
			</form>
			{dialogVisible && (
				<QuerySubmitDialogBox title={dialogContent.title} message={dialogContent.message} type={dialogContent.type} onClose={handleClose} />
			)}
		</div>
	);
};

export default ContactUsForm;
