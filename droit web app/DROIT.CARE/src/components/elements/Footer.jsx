import { email, facebook, instagram, linkedin, location, logo, phone, x } from "@/assets/images";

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

				<div className="mt-[12px] flex item-center justify-start gap-6">
					<img src={facebook} alt="" className="" />
					<img src={x} alt="" className="" />
					<img src={linkedin} alt="" className="" />
					<img src={instagram} alt="" className="" />
				</div>
				<h5 className="text-blue-950 text-lg font-bold font-['Sansation'] capitalize mt-4">Links</h5>
				<ul className="grid grid-cols-2  font-semibold text-neutral-400 text-lg capitalize">
					<ul>
						<li className="text-custom-grey mt-2">About Us</li>
						<li className="text-custom-grey mt-2">Contact us</li>
						<li className="text-custom-grey mt-2">Specialties</li>
					</ul>
					<ul>
						<li className="text-custom-grey mt-2">Resources</li>
						<li className="text-custom-grey mt-2">Testimonials</li>
					</ul>
				</ul>
				<h5 className="text-blue-950 text-lg font-bold font-['Sansation'] capitalize mt-[44px] ">Contact</h5>
				<ul className="justify-start flex items-start flex-col gap-4 text-neutral-400 text-lg capitalize font-medium">
					<li className="flex items-center mt-3">
						<img src={phone} alt="" className="h-6 w-6 mr-2" />
						<span className="text-custom-grey">123-456-7890</span>
					</li>
					<li className="flex items-center">
						<img src={email} alt="" className="h-6 w-6 mr-2" />
						<span className="text-custom-grey">hey@droit.com</span>
					</li>
					<li className="flex items-center">
						<img src={location} alt="" className="h-6 w-6 mr-2" />
						<span className="text-custom-grey">123, Main Street, New York, USA</span>
					</li>
				</ul>
			</div>
		</footer>
	);
};

export default Footer;
