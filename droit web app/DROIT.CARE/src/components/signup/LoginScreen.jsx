import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/loginService";
import { jwtDecode } from "jwt-decode";
import { checkUserDetails } from "../../services/userDetailsServices";
import { userData } from "../../services/userService";
import { getOtpForVerification } from "../../services/otpService";
import { useAuth0 } from "@auth0/auth0-react";
import { loginbanner } from "@/assets/images";
import { eyeClosed, eyeOpened, googleLogo, lightBlueCircles, logo, vector } from "@/assets/signinimages";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "react-toastify";

export default function Login() {
	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});
	const { loginWithPopup } = useAuth0();
	const [errors, setErrors] = useState({});
	const [showPassword, setShowPassword] = useState(false);
	const navigate = useNavigate();
	const { setUser } = useAuth();

	const useLogin = async () => {
		try {
			await loginWithPopup();
			navigate("/google-check");
		} catch (error) {
			console.error("Login failed", error);
		}
	};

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
			case "password":
				if (!value) {
					newErrors.password = "Password is required";
				} else {
					newErrors.password = "";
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
					password: formData.password,
				};

				// console.log(items);
				const response = await loginUser(items);
				console.log(response["accessToken"]);
				localStorage.setItem("token", response["accessToken"]);
				const token = jwtDecode(response["accessToken"]);
				// console.log(token);
				const userId = token.id;
				const user = await userData(token.email);
				console.log(user);
				if (user.status == true) {
					console.log(user.data);
					if (user.data?.is_verified) {
						const userData = {
							id: userId,
							email: user?.data?.email,
							name: user?.data?.name,
						};
						setUser(userData);
						localStorage.setItem("user", JSON.stringify(userData));
						// console.log("12344");
						const res = await checkUserDetails(userId);
						console.log(res);
						console.log(res);
						if (res.status == true) {
							toast.success("✔️ Logged in successfully");
							navigate("/", { state: { isGoogleLogin: false } });
						} else {
							navigate("/user-details", { state: { id: userId, isGoogleLogin: false } });
						}
					} else {
						const data = {
							email: token.email,
							id: userId,
						};
						var res = await getOtpForVerification(data);
						if (res.status == true) {
							toast.info("OTP sent to your email for verification");
							navigate("/otp-verify", { state: { user: { email: token.email, id: userId } } });
						}
					}
				}
			} catch (error) {
				console.error(error);
				toast.error("⚠️ Invalid Credentials! Try Again!");
			}
		} else {
			setErrors(validationErrors);
		}
	};

	return (
		<div className="relative w-full px-6 sm:px-0  lg:pr-12 lg:flex lg:items-start lg:justify-between sm:max-w-full flex  mx-auto overflow-hidden bg-[#3D425B]">
			<div className="py-6 hidden lg:block px-12 w-3/5">
				<img src={loginbanner} alt="login banner" />
			</div>
			<div className="w-full  sm:w-2/3 lg:w-2/5 md:w-1/2 flex flex-col items-start sm:items-center mx-auto justify-center">
				<Link to="/">
					<img src={logo} alt="Logo" className=" w-[125px] h-[30.09px] mt-[49px] " />
				</Link>
				<img src={vector} alt="Vector" className="absolute top-0 right-0" />
				<img src={lightBlueCircles} alt="Light Blue Circle" className="absolute bottom-0 left-0" />

				<div className="w-full place-content-start">
					<div className="text-left sm:text-center py-6">
						<p className="text-cyan-300  text-[32px] sensation-bold font-bold font-sansation leading-9">Sign In</p>
						<p className="w-full mt-[9px] text-zinc-100 text-lg font-semibold font-urbanist capitalize leading-snug">
							Login to Droit to Book Your Appointment Today!
						</p>
					</div>
					<div className="py-2 w-full flex flex-col items-center justify-start gap-4">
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
						{errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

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
								<img src={showPassword ? eyeClosed : eyeOpened} alt="Toggle Password Visibility" className="w-full" />
							</div>
						</div>
						{errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}
						<p
							onClick={() => {
								navigate("/forget-password");
							}}
							className="text-[#f4f4f4] text-sm font-semibold font-urbanist capitalize leading-snug ml-[60%] cursor-pointer mt-[16px] mr-[0%] relative z-40"
						>
							Forgot Password?
						</p>
						<button
							className="px-4 py-4 mt-5 sensation-bold w-10/12 bg-gradient-to-r from-cyan-300 to-sky-700 rounded-full relative z-40 text-white text-base font-bold font-urbanist text-center"
							onClick={handleSubmit}
						>
							Login
						</button>
						<div className="flex items-center gap-[5px] mt-[15px]">
							<div className="flex-grow border-t border-white/50"></div>
							<span className="text-white text-base font-normal">Or</span>
							<div className="flex-grow border-t border-white/50"></div>
						</div>
						<div
							className="w-10/12 px-6 py-2 cursor-pointer relative bg-white rounded-full flex items-center justify-center gap-2"
							onClick={useLogin}
						>
							<span className="text-black text-base font-bold font-sansation">Google</span>
							<img className="w-12" src={googleLogo} alt="Google" />
						</div>

						<p className="text-center mb-[22px] relative z-40">
							<span className="text-white text-sm font-medium font-['Poppins']">Don’t have an account?</span>
							<span
								className="text-[#5fd7ed] text-sm font-medium font-['Poppins'] cursor-pointer"
								onClick={() => {
									navigate("/sign-up");
								}}
							>
								{" "}
								Sign up
							</span>
						</p>
					</div>
				</div>
				<div className="w-[305px] h-[305px] bg-cyan-300 pointer-events-none opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />
			</div>
		</div>
	);
}
