import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createNewUser, userData } from "../../services/userService";
import { useAuth0 } from "@auth0/auth0-react";
import { loginbanner } from "@/assets/images";

export default function SignUp() {
	const { loginWithPopup } = useAuth0();
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		password: "",
		confirmPassword: "",
	});

	const [errors, setErrors] = useState({});
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const [passwordConditions, setPasswordConditions] = useState({
		length: false,
		uppercase: false,
		specialChar: false,
		number: false,
	});

	const [hasStartedTypingPassword, setHasStartedTypingPassword] = useState(false);

	const navigate = useNavigate();

	const handleSignup = async () => {
		try {
			await loginWithPopup({
				screen_hint: "signup",
			});
			navigate("/google-check-signup");
		} catch (error) {
			console.error("Signup failed", error);
			alert("Signup failed", error);
		}
	};

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[name]: value,
		}));
		validateField(name, value);

		if (name === "password") {
			setHasStartedTypingPassword(true);
		}
	};

	const validateField = (name, value) => {
		let newErrors = { ...errors };

		switch (name) {
			case "name":
				newErrors.name = !value ? "Full Name is required" : "";
				break;
			case "email":
				if (!value) {
					newErrors.email = "Email is required";
				} else if (!isValidEmail(value)) {
					newErrors.email = "Invalid email format";
				} else {
					newErrors.email = "";
				}
				break;
			case "password":
				validatePassword(value);
				newErrors.password = !value ? "Password is required" : "";
				break;
			case "confirmPassword":
				if (!value) {
					newErrors.confirmPassword = "Confirm Password is required";
				} else if (value !== formData.password) {
					newErrors.confirmPassword = "Passwords do not match";
				} else {
					newErrors.confirmPassword = "";
				}
				break;
			default:
				break;
		}

		setErrors(newErrors);
	};

	const validatePassword = (password) => {
		const length = password.length >= 8;
		const uppercase = /[A-Z]/.test(password);
		const specialChar = /[@$!%*?&]/.test(password);
		const number = /\d/.test(password);

		setPasswordConditions({ length, uppercase, specialChar, number });
	};

	const isValidEmail = (email) => {
		const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
		return emailRegex.test(email);
	};

	const handleSubmit = async () => {
		console.log("signing up");
		const validationErrors = {};

		// Validate required fields
		Object.keys(formData).forEach((key) => {
			if (!formData[key]) {
				validationErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
			}
		});

		// Validate password conditions
		if (!Object.values(passwordConditions).every(Boolean)) {
			validationErrors.password = "Password does not meet all requirements";
		}

		// Validate password match
		if (formData.password !== formData.confirmPassword) {
			validationErrors.confirmPassword = "Passwords do not match";
		}

		// If there are validation errors, set them and return
		if (Object.keys(validationErrors).length > 0) {
			setErrors(validationErrors);
			return;
		}

		// Proceed with API calls if no validation errors
		try {
			const res = await userData(formData.email);

			// Check if user already exists
			if (!res.status) {
				const items = {
					name: formData.name,
					email: formData.email,
					password: formData.password,
				};
				const response = await createNewUser(items);

				if (response.status) {
					navigate("/otp-verify", { state: { email: formData.email, user: response.user, isGoogleLogin: false } });
				} else {
					alert("User creation failed. Please try again.");
				}
			} else {
				alert("User already exists.");
			}
		} catch (error) {
			console.error(error);
			alert("An error occurred while creating the user. Please try again.");
		}
	};

	return (
		<div className="relative max-w-md lg:pr-12 lg:flex lg:items-start lg:justify-between sm:max-w-full flex  w-full mx-auto overflow-hidden bg-[#3D425B]">
			<div className="py-6 hidden lg:block px-12 w-3/5">
				<img src={loginbanner} alt="login banner" />
			</div>
			<div className="w-full sm:w-2/3 lg:w-2/5 md:w-1/2 flex flex-col items-start mx-auto justify-center">
				<Link to="/">
					<img src="src/assets/signinimages/logo.png" alt="Logo" className="w-[125px] h-[30.09px] mt-[49px] mr-[21px] ml-[30px]" />
				</Link>
				<img src="src/assets/signinimages/Vector.png" alt="Vector" className="absolute top-0 right-0" />
				<img src="src/assets/signinimages/light-blue-circle.png" alt="Light Blue Circle" className="absolute bottom-0 left-0" />

				<div className="w-full place-content-start">
					<div className="w-full text-left mt-[36.91px] ml-[20px]">
						<p className="text-cyan-300 text-[32px] sensation-bold font-bold font-sansation leading-9">Sign Up</p>
						<p className="w-[287px] mt-[9px] text-zinc-100 text-lg font-semibold font-urbanist capitalize leading-snug">
							Create Your Account and Book Your Appointment Today!
						</p>
					</div>
					<div className="w-full py-6 px-4 flex flex-col items-center justify-start gap-4">
						<input
							type="text"
							name="name"
							value={formData.name}
							onChange={handleChange}
							placeholder="Full Name"
							className={`w-full px-3 py-4 text-white placeholder:text-white ${
								errors.name ? "border-red-500" : "border-white/opacity-40"
							} bg-[#5f6375] rounded-lg backdrop-blur-sm border text-sm font-normal`}
						/>
						{errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
						<input
							type="text"
							name="email"
							value={formData.email}
							onChange={handleChange}
							placeholder="Email"
							className={`w-full px-3 py-4 text-white placeholder:text-white ${
								errors.email ? "border-red-500" : "border-white/opacity-40"
							} bg-[#5f6375] rounded-lg backdrop-blur-sm border text-sm font-normal`}
						/>
						{errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}

						<div className="relative w-full">
							<input
								type={showPassword ? "text" : "password"}
								name="password"
								value={formData.password}
								onChange={handleChange}
								placeholder="Password"
								className={`w-full px-3 py-4 text-white ${
									errors.password ? "border-red-500" : "border-white/opacity-40"
								} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm placeholder:text-white font-normal`}
							/>
							<div
								className=" w-6 flex items-center justify-center absolute right-4 top-1/2 transform -translate-y-1/2"
								onClick={() => setShowPassword(!showPassword)}
							>
								<img
									src={showPassword ? "src/assets/signinimages/eye-closed.png" : "src/assets/signinimages/eye-open.png"}
									alt="Toggle Password Visibility"
								/>
							</div>
						</div>
						{errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password}</p>}

						{hasStartedTypingPassword && (
							<div className="mt-2  w-full p-3 bg-gray-800 rounded-lg border border-gray-700">
								<p className="text-sm font-semibold text-gray-300 mb-1">Password must meet the following requirements:</p>
								<ul className="list-disc pl-4">
									<li className={`text-sm ${passwordConditions.length ? "text-green-400" : "text-red-400"}`}>
										At least 8 characters
									</li>
									<li className={`text-sm ${passwordConditions.uppercase ? "text-green-400" : "text-red-400"}`}>
										At least one uppercase letter
									</li>
									<li className={`text-sm ${passwordConditions.specialChar ? "text-green-400" : "text-red-400"}`}>
										At least one special character
									</li>
									<li className={`text-sm ${passwordConditions.number ? "text-green-400" : "text-red-400"}`}>
										At least one number
									</li>
								</ul>
							</div>
						)}

						<div className="relative w-full">
							<input
								type={showConfirmPassword ? "text" : "password"}
								name="confirmPassword"
								value={formData.confirmPassword}
								onChange={handleChange}
								placeholder="Confirm Password"
								className={`w-full px-3 py-4 text-white ${
									errors.confirmPassword ? "border-red-500" : "border-white/opacity-40"
								} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm placeholder:text-white font-normal`}
							/>
							<div
								className=" w-6 flex items-center justify-center absolute right-4 top-1/2 transform -translate-y-1/2"
								onClick={() => setShowConfirmPassword(!showConfirmPassword)}
							>
								<img
									src={showConfirmPassword ? "src/assets/signinimages/eye-closed.png" : "src/assets/signinimages/eye-open.png"}
									alt="Toggle Password Visibility"
								/>
							</div>
						</div>
						{errors.confirmPassword && <p className="text-red-500 text-xs mt-1 font-medium">{errors.confirmPassword}</p>}
					</div>
					<div className="p-2 flex items-center gap-[5px] mt-[7px]">
						<div className="flex-grow border-t border-white/50"></div>
						<span className="text-white text-base font-normal font-['Poppins']">Or</span>
						<div className="flex-grow border-t border-white/50"></div>
					</div>
					<div
						className="w-10/12 mx-auto px-6 py-1 mt-3 cursor-pointer relative bg-white rounded-full flex items-center justify-center gap-2"
						onClick={handleSignup}
					>
						<span className="text-black text-base font-bold font-sansation">Sign Up Google</span>
						<img className="w-12" src="src/assets/signinimages/google-logo.png" alt="Google" />
					</div>
					<button
						onClick={handleSubmit}
						className="mx-auto py-4 block mt-10 sensation-bold w-10/12 bg-gradient-to-r from-cyan-300 to-sky-700 rounded-full relative z-40 text-white text-base font-bold font-urbanist text-center"
					>
						Sign Up
					</button>
					<p className="text-center mb-5 mt-5">
						<span className="text-white text-sm font-medium font-['Poppins']">Already have an account?</span>
						<span
							onClick={() => {
								navigate("/login");
							}}
							className="text-[#5fd7ed] text-sm font-medium font-['Poppins'] cursor-pointer relative z-40"
						>
							{" "}
							Sign In
						</span>
					</p>
				</div>
				<div className="w-[305px] h-[305px] bg-cyan-300/opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />
			</div>
		</div>
	);
}
