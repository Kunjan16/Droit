/* eslint-disable react/prop-types */
import { logo } from "@/assets/images";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format, parse } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { IoIosClose } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "react-toastify";
import { Loader } from "@/components/elements";
import axios from "axios";
import { serverUrl } from "@/services/apiUrlConstants";

function Profile() {
	const { isAuthenticated, user } = useAuth();
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		gender: user?.gender,
		name: user?.name,
		email: user?.email,
		contact: Number(user?.contact),
		dob: user?.dob,
		city: user?.city,
	});

	const updateProfile = async (item) => {
		try {
			setLoading(true);
			const data = await axios.put(`${serverUrl}update-profile/${item._id}`, item, {
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${localStorage.getItem("token")}`,
				},
			});
			console.log(data);
			toast.success("Profile Updated ✔️");
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		document.title = "Droit | Profile";
	}, []);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[name]: value,
		}));
	};

	const handleDateChange = (date) => {
		setFormData((prevData) => ({
			...prevData,
			dob: date,
		}));
	};

	const validateEmail = (email) => {
		const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return re.test(String(email).toLowerCase());
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		// Check if all fields are filled
		const { gender, name, email, contact, dob, city } = formData;
		if (!gender || !name || !email || !contact || !dob || !city) {
			toast.error("All fields are required!");
			return;
		}

		// Email validation
		if (!validateEmail(email)) {
			toast.error("Please enter a valid email address!");
			return;
		}

		// Contact validation
		if (contact.toString().length != 10 || isNaN(contact)) {
			toast.error("Please enter a valid 10-digit mobile number!");
			return;
		}

		// Submit form data
		// console.log("Form Data Submitted:", formData);
		const profile = {
			dob: formData.dob,
			cityOfResidence: formData.city,
			gender: formData.gender,
			name: formData.name,
			email: formData.email,
			_id: user.userId,
		};
		console.log(profile);
		updateProfile(profile);
	};

	if (!isAuthenticated) {
		return <Loader />;
	}

	return (
		<main className="w-full min-h-screen bg-[#e4ebf2] relative flex items-center justify-center">
			<IoIosClose
				onClick={() => {
					navigate(-1);
				}}
				className="text-5xl fixed top-5 cursor-pointer right-5"
			/>
			<section className="max-w-xl px-6 w-full h-96 flex flex-col items-center justify-center gap-10">
				<img
					src={logo}
					alt="Logo"
					className="w-52 cursor-pointer"
					onClick={() => {
						navigate(-1);
					}}
				/>
				<form className="flex w-full flex-col items-center gap-4" onSubmit={handleSubmit}>
					{/* Gender and Name Fields */}
					<div className="w-full flex items-center gap-4 justify-center">
						<div className="w-1/2 flex flex-col items-start justify-start gap-2">
							<p className="text-base font-semibold">Gender</p>
							<div className="flex items-center justify-start gap-4">
								<span className="flex items-center justify-start gap-2">
									<input
										type="radio"
										name="gender"
										id="male"
										value="male"
										checked={formData.gender === "male"}
										onChange={handleChange}
									/>
									<label htmlFor="male">Male</label>
								</span>
								<span className="flex items-center justify-start gap-2">
									<input
										type="radio"
										name="gender"
										id="female"
										value="female"
										checked={formData.gender === "female"}
										onChange={handleChange}
									/>
									<label htmlFor="female">Female</label>
								</span>
							</div>
						</div>
						<div className="w-1/2 bg-[#D9D9D9] border-[1px] border-black rounded-md flex flex-col items-start gap-1">
							<label htmlFor="name" className="pl-3 pt-1 text-xs font-light">
								Full Name
							</label>
							<input
								type="text"
								id="name"
								name="name"
								value={formData.name}
								onChange={handleChange}
								className="bg-transparent w-full rounded-b-md autofill:bg-transparent placeholder:text-gray-400 text-black text-base font-semibold px-3 pb-1 focus:outline-none outline-none"
								placeholder="Your name here.."
							/>
						</div>
					</div>

					{/* Email and Mobile Fields */}
					<div className="w-full flex items-center gap-4 justify-center">
						<div className="w-1/2 bg-[#D9D9D9] border-[1px] border-black rounded-md flex flex-col items-start gap-1">
							<label htmlFor="email" className="pl-3 pt-1 text-xs font-light">
								Email Id
							</label>
							<input
								type="email"
								id="email"
								name="email"
								disabled
								title="email can't be edited"
								value={formData.email}
								onChange={handleChange}
								className="bg-transparent w-full rounded-b-md autofill:bg-transparent placeholder:text-gray-400 text-black text-base font-semibold px-3 pb-1 focus:outline-none outline-none"
								placeholder="xyz@gmail.com"
							/>
						</div>
						<div className="w-1/2 bg-[#D9D9D9] border-[1px] border-black rounded-md flex flex-col items-start gap-1">
							<label htmlFor="contact" className="pl-3 pt-1 text-xs font-light">
								Mobile Number
							</label>
							<input
								type="number"
								id="contact"
								name="contact"
								value={formData.contact}
								onChange={handleChange}
								className="bg-transparent w-full rounded-b-md autofill:bg-transparent placeholder:text-gray-400 text-black text-base font-semibold px-3 pb-1 focus:outline-none outline-none"
								placeholder="7456352672"
							/>
						</div>
					</div>

					{/* DOB and City Fields */}
					<div className="w-full flex items-center gap-4 justify-center">
						<div className="w-1/2 bg-[#D9D9D9] border-[1px] border-black rounded-md flex flex-col items-start gap-1">
							<label htmlFor="dob" className="pl-3 pt-1 text-xs font-light">
								DOB
							</label>
							<DatePicker date={formData.dob} onDateChange={handleDateChange} />
						</div>
						<div className="w-1/2 bg-[#D9D9D9] border-[1px] border-black rounded-md flex flex-col items-start gap-1 relative">
							<label htmlFor="city" className="pl-3 pt-1 text-xs font-light">
								City Of Residence
							</label>
							<input
								type="text"
								id="city"
								name="city"
								value={formData.city}
								onChange={handleChange}
								className="bg-transparent w-full rounded-b-md placeholder:text-gray-400 text-black text-base font-semibold px-3 pb-1 focus:outline-none outline-none"
								placeholder="city of residence"
							/>
						</div>
					</div>
					<button
						disabled={loading}
						className="py-3 px-6 text-white rounded-full mt-4 text-xl sensation-bold bg-gradient-to-tr from-[#5FD7ED] to-[#2369A9]"
					>
						{loading ? "Loading..." : "Save Changes"}
					</button>
				</form>
			</section>
		</main>
	);
}

export default Profile;

const DatePicker = ({ date, onDateChange }) => {
	const [inputValue, setInputValue] = useState(date ? format(date, "dd-MM-yyyy") : "");

	// Handle input change
	const handleInputChange = (e) => {
		const inputDate = e.target.value;
		setInputValue(inputDate);

		// Parse the input date
		const parsedDate = parse(inputDate, "dd-MM-yyyy", new Date());
		if (!isNaN(parsedDate)) {
			onDateChange(parsedDate);
		}
	};

	// Handle calendar date selection
	const handleDateSelect = (selectedDate) => {
		const formattedDate = format(selectedDate, "dd-MM-yyyy");
		setInputValue(formattedDate);
		onDateChange(selectedDate);
	};

	return (
		<Popover className="w-full bg-transparent">
			<PopoverTrigger asChild className="bg-gray-600">
				<div className="relative w-full bg-gray-600 hover:outline-none focus:outline-none">
					<input
						type="text"
						value={inputValue}
						onChange={handleInputChange}
						placeholder="dd-mm-yyyy"
						className="w-full px-4 py-2 rounded-b-md focus:outline-none bg-[#D9D9D9]  focus:border-none"
					/>
					<CalendarIcon className="absolute top-2 right-3 h-5 w-5 text-gray-500" />
				</div>
			</PopoverTrigger>
			<PopoverContent className="w-full p-0">
				<Calendar mode="single" selected={date} onSelect={handleDateSelect} initialFocus />
			</PopoverContent>
		</Popover>
	);
};
