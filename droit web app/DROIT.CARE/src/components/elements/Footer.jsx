import { email, instagram, location, logo, phone } from "@/assets/images";
import { FaWhatsapp } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
	return (
		<footer className="bg-white py-12">
			<div className="p-4">
				<img src={logo} alt="image not found" className="w-36 mb-8 " />
				<p className="text-neutral-500 text-sm font-normal mb-4 leading-[17px] tracking-widest mt-[12px]">
					Droit is revolutionising healthcare delivery by bringing expert medical care to your doorstep. Our innovative approach combines
					the expertise of top doctors via video consultations with the hands-on care of skilled nurses in your home. We&apos;re committed
					to making quality healthcare accessible, comfortable, and personalised for every patient
				</p>

				<div className="mt-[12px] flex item-center justify-start gap-3">
					<Link target="_blank" to="https://www.instagram.com/droit_care?igsh=NXY4enRhMjF1amNr">
						<img src={instagram} alt="" className="" />
					</Link>
					<button
						className="w-[34px] h-[34px] rounded-full bg-[#0fb1e320] flex items-center justify-center"
						onClick={() => {
							window.open("https://wa.me/+919880891675?text=Hii", "_blank");
						}}
					>
						<FaWhatsapp className="w-[18px]" />
					</button>
					{/* <img src={linkedin} alt="" className="" /> */}
					{/* <img src={facebook} alt="" className="" /> */}
				</div>
				<h5 className="text-blue-950 text-lg font-bold font-['Sansation'] capitalize mt-4">Links</h5>
				<ul className="grid grid-cols-2  font-semibold text-neutral-400 text-lg capitalize">
					<ul>
						<Link to="/about">
							<li className="text-custom-grey mt-2">About Us</li>
						</Link>
						<Link to="/contact">
							<li className="text-custom-grey mt-2">Contact us</li>
						</Link>
						<Link to="/specialities">
							<li className="text-custom-grey mt-2">Specialties</li>
						</Link>
					</ul>
					<ul>
						<Link to="resource">
							<li className="text-custom-grey mt-2">Resources</li>
						</Link>
						<Link to="/testinomials">
							<li className="text-custom-grey mt-2">Testimonials</li>
						</Link>
					</ul>
				</ul>
				<h5 className="text-blue-950 text-lg font-bold font-['Sansation'] capitalize mt-[44px] ">Contact</h5>
				<ul className="justify-start flex items-start flex-col gap-5 text-neutral-400 text-lg capitalize font-medium">
					<li className="flex items-start mt-3 gap-1">
						<img src={phone} alt="" className="h-6 w-6 mr-2" />
						<span className="text-custom-grey">+91 9880891675</span>
					</li>
					<li className="flex items-start gap-1">
						<img src={email} alt="" className="h-6 w-6 mr-2" />
						<span className="text-custom-grey">hello@droit.care</span>
					</li>
					<li className="flex items-start gap-1">
						<img src={location} alt="" className="h-6 w-6 mr-2" />
						<span className="text-custom-grey w-10/12">
							Apratim Healthcare Private Limited | CIN U86909KA2024PTC189045 | GST: 29ABACA7711Q1Z7 | <br /> No 849, SESHNAG, 5th Main
							14th Cross Mahalakshmipuram Layout Bangalore KA 560086 IN
						</span>
					</li>
				</ul>
			</div>
		</footer>
	);
};

export default Footer;
