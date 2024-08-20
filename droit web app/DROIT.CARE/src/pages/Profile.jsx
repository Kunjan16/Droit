/* eslint-disable react/prop-types */
import { logo } from "@/assets/images";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { IoIosClose } from "react-icons/io";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "react-toastify";

function Profile() {
	const { user } = useAuth();
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		gender: user?.gender,
		name: user?.name,
		email: user?.email,
		contact: Number(user?.contact),
		dob: user?.dob,
		city: user?.city,
	});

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

		toast.success("Profile Updated ✔️");

		// Submit form data
		console.log("Form Data Submitted:", formData);
		// Handle form submission logic here
	};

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
					<button className="py-3 px-6 text-white rounded-full mt-4 text-xl sensation-bold bg-gradient-to-tr from-[#5FD7ED] to-[#2369A9]">
						Save Changes
					</button>
				</form>
			</section>
		</main>
	);
}

export default Profile;

const DatePicker = ({ date, onDateChange }) => {
	return (
		<Popover className="bg-transparent">
			<PopoverTrigger asChild>
				<Button
					variant={"primary"}
					className={cn(
						"w-full m-0 text-base justify-start text-left font-semibold py-0 bg-transparent outline-none border-none",
						!date && "text-muted-foreground"
					)}
				>
					{date ? format(date, "PPP") : <span>Pick a date</span>}
					<CalendarIcon className=" ml-auto mr-2 h-4 w-4" />
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-auto p-0">
				<Calendar mode="single" selected={date} onSelect={onDateChange} initialFocus />
			</PopoverContent>
		</Popover>
	);
};
