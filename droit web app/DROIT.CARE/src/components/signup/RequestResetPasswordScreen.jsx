import { useState } from "react";
import { requestPasswordLink } from "../../services/resetPasswordServices";
import { loginbanner } from "@/assets/images";
import { lightBlueCircles, logo, vector } from "@/assets/signinimages";

export default function RequestResetPassword() {
	const [formData, setFormData] = useState({
		email: "",
	});

	const [errors, setErrors] = useState({});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[name]: value,
		}));
		validateField(name, value);
	};

	const validateField = (name, value) => {
		let newErrors = { ...errors };

		switch (name) {
			case "email":
				if (!value) {
					newErrors.email = "Email is required";
				} else if (!isValidEmail(value)) {
					newErrors.email = "Invalid email format";
				} else {
					newErrors.email = "";
				}
				break;
			default:
				break;
		}

		setErrors(newErrors);
	};

	const isValidEmail = (email) => {
		const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
		return emailRegex.test(email);
	};

	const handleSubmit = async () => {
		const validationErrors = {};

		Object.keys(formData).forEach((key) => {
			if (!formData[key]) {
				validationErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
			}
		});

		if (Object.keys(validationErrors).length === 0) {
			try {
				const items = {
					email: formData.email,
				};

				console.log(items);
				const response = await requestPasswordLink(items);
				alert(`${response}`);
			} catch (error) {
				alert("An error occurred while resetting the password. Please try again.");
			}
		} else {
			setErrors(validationErrors);
		}
	};

	return (
		<div className="relative min-h-screen sm:px-0 px-6 lg:pr-12 lg:flex lg:items-center lg:justify-between sm:max-w-full flex  w-full mx-auto overflow-hidden bg-[#3D425B]">
			<div className="py-6 hidden lg:block px-12 w-3/5">
				<img src={loginbanner} alt="login banner" />
			</div>
			<div className="w-full sm:w-2/3 lg:w-2/5 md:w-1/2 flex flex-col items-start sm:items-center mx-auto justify-center">
				<img src={logo} alt="Logo" className="w-[125px] pointer-events-none h-[30.09px] mt-[49px] " />
				<img src={vector} alt="Vector" className="absolute pointer-events-none top-0 right-0" />
				<img src={lightBlueCircles} alt="Light Blue Circle" className="absolute pointer-events-none bottom-0 left-0" />

				<div className="w-full place-content-start">
					<div className="text-left sm:text-center py-6">
						<p className="text-cyan-300 text-[32px] sensation-bold font-bold font-sansation leading-9">Forget Password?</p>
						<p className="w-full mt-10 text-zinc-100 text-lg font-semibold font-urbanist capitalize leading-snug">
							Enter the email ID you used to log in. A password reset link will be sent to that email ID.
						</p>
					</div>
					<div className="mt-8 w-full">
						<input
							type="text"
							name="email"
							value={formData.email}
							onChange={handleChange}
							placeholder="Email"
							className={`w-full h-[58px]  px-3 py-4 text-white ${
								errors.email ? "border-red-500" : "border-white/opacity-40"
							} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins']`}
						/>
						{errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

						<button
							className="w-full  mt-16 py-4 bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl relative z-40 text-white text-xl font-bold font-urbanist text-center"
							onClick={handleSubmit}
						>
							Send Link
						</button>
					</div>
				</div>
				<div className="w-[305px] h-[305px] bg-cyan-300 pointer-events-none opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />
			</div>
		</div>
	);
}
