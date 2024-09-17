import { email, instagram, location, logo, phone } from "@/assets/images";
import { FaLinkedin, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
	return (
		<footer className="bg-white py-12">
			<div className="py-4 px-8 md:flex md:items-start md:justify-between w-full md:gap-4">
				<div className="md:w-1/2 xl:w-[40%]">
					<img src={logo} alt="image not found" className="w-36 mb-4 " />
					<p className="text-[#7C7C7C] text-xs font-normal mb-8 leading-[17px] max-w-sm mt-[12px]">
						Droit is revolutionising healthcare delivery by bringing expert medical care to your doorstep. Our innovative approach
						combines the expertise of top doctors via video consultations with the hands-on care of skilled nurses in your home.
						We&apos;re committed to making quality healthcare accessible, comfortable, and personalised for every patient
					</p>
					<div className="flex item-center justify-start gap-3">
						<Link target="_blank" className="md:w-[50px] md:h-[50px]" to="https://www.instagram.com/droit_care?igsh=NXY4enRhMjF1amNr">
							<img src={instagram} alt="" className=" md:w-[50px] md:h-[50px]" />
						</Link>
						<button
							className="w-[34px] md:w-[50px] md:h-[50px] h-[34px] rounded-full bg-[#0fb1e320] flex items-center justify-center"
							onClick={() => {
								window.open("https://wa.me/+919880891675?text=Hii", "_blank");
							}}
						>
							<FaWhatsapp className="text-lg md:text-2xl" />
						</button>
						<button
							className="w-[34px] md:w-[50px] md:h-[50px] h-[34px] rounded-full bg-[#0fb1e320] flex items-center justify-center"
							onClick={() => {
								window.open("https://www.linkedin.com/company/droitcare/", "_blank");
							}}
						>
							<FaLinkedin className="text-lg md:text-2xl" />
						</button>
						<button
							className="w-[34px] md:w-[50px] md:h-[50px] h-[34px] rounded-full bg-[#0fb1e320] flex items-center justify-center"
							onClick={() => {
								window.open("https://youtube.com/@droitcare?si=FkfRMuZVSj-PLeF2", "_blank");
							}}
						>
							<FaYoutube className="text-lg md:text-2xl" />
						</button>
						{/* <img src={linkedin} alt="" className="" /> */}
						{/* <img src={facebook} alt="" className="" /> */}
					</div>
				</div>
				<div className="md:w-1/2 mt-6 md:mt-0 xl:w-[60%] ">
					<h5 className="text-[#1F2B5B] text-lg mb-4 font-bold sensation-bold capitalize">Links</h5>
					<ul className="flex md:flex-col lg:flex-row pb-4 gap-4 lg:gap-4 items-start  justify-start flex-wrap md:gap-y-1  font-semibold text-neutral-400 text-lg capitalize">
						<ul className="flex flex-col md:flex-row gap-4 items-start justify-start">
							<Link to="/about">
								<li className="text-[#9B9B9C] font-normal md:text-base  text-sm">About Us</li>
							</Link>
							<Link to="/contact">
								<li className="text-[#9B9B9C] font-normal md:text-base text-sm">Contact us</li>
							</Link>
							<Link to="/specialities">
								<li className="text-[#9B9B9C] font-normal md:text-base text-sm">Specialties</li>
							</Link>
						</ul>
						<ul className="flex flex-col md:flex-row gap-4 items-start justify-start">
							<Link to="resource">
								<li className="text-[#9B9B9C] font-normal md:text-base text-sm">Resources</li>
							</Link>
							<Link to="/testinomials">
								<li className="text-[#9B9B9C] font-normal md:text-base text-sm">Testimonials</li>
							</Link>
						</ul>
					</ul>
					<h5 className="text-blue-950 text-lg font-bold font-['Sansation'] capitalize mt-2 mb-3 md:mb-3 ">Contact</h5>
					<ul className="justify-start w-full  flex items-start flex-col md:flex-row md:flex-wrap md:items-start gap-5 xl:gap-4 text-neutral-400 text-lg capitalize font-medium">
						<li className="flex items-start gap-1">
							<img src={phone} alt="" className="h-6 w-6 mr-2" />
							<span className="text-[#9B9B9C] text-sm font-normal">+91 9880891675</span>
						</li>
						<li className="flex items-start gap-1">
							<img src={email} alt="" className="h-6 w-6 mr-2" />
							<span className="text-[#9B9B9C] text-sm font-normal">hello@droit.care</span>
						</li>
						<li className="flex items-start gap-1 xl:max-w-[390px] ">
							<img src={location} alt="" className="h-6 w-6 mr-2" />
							<span className="text-[#9B9B9C] text-sm font-normal w-11/12 xl:w-full ">
								<strong className=" text-[#9B9B9C] text-sm font-normal">Apratim Healthcare Private Limited</strong> <br />
								<strong className="text-black">CIN</strong> U86909KA2024PTC189045 <br /> <strong className="text-black">GST:</strong>{" "}
								29ABACA7711Q1Z7
							</span>
						</li>
					</ul>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
