import { calling, contact1, contactUs2, emailus, locateus } from "@/assets/images";
import { ContactUsForm } from "@/components/elements";
import { useEffect } from "react";

const Contact = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<main>
			<div className="w-full md:px-8 flex flex-col lg:flex-row lg:items-start">
				<section className="px-5 lg:w-2/5">
					<h2 className="text-[32px] sensation-bold font-bold mb-4 mt-3">Get in Touch</h2>
					<p className="text-[#636463] text-base max-w-lg font-medium w-11/12">
						Your health and satisfaction are our top priorities. Reach out to us today, and let us know how we can assist you on your
						journey to better health.
					</p>
					<img src={contact1} alt="Image Not Found" className="w-full max-w-md mt-10" />
				</section>
				<ContactUsForm />
			</div>
			<div className="w-full md:px-8 flex flex-col md:flex-row md:items-start">
				<section className="px-5 md:w-3/5 ">
					<h2 className="text-[32px] sensation-bold font-bold mb-4 mt-3">Discover US</h2>
					<p className="text-sm font-normal w-11/12 max-w-sm">
						We are here to help you;
						<br className="md:hidden" />
						Our experts are available to answer any questions you might have.
					</p>
					<div className="my-8 w-full flex flex-col md:flex-row items-start justify-start gap-8 md:gap-4 lg:gap-4">
						<div className="flex items-center justify-start gap-5 md:flex-col md:items-start">
							<div className="flex items-center justify-center w-16 h-16 md:w-12 md:h-12 lg:w-20 lg:h-20 bg-white rounded-full">
								<img src={calling} alt="call us" className="w-16 h-16 md:w-12 md:h-12 lg:w-20 lg:h-20" />
							</div>
							<div className="flex flex-col items-start justify-center gap-1">
								<h4 className="text-lg md:text-base lg:text-2xl sensation-bold font-bold tracking-wider">CALL US</h4>
								<p className="text-black text-sm lg:text-base font-normal lowercase leading-none">+91 9880891675</p>
							</div>
						</div>
						<div className="flex items-center justify-start gap-5 md:flex-col md:items-start">
							<div className="flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 bg-white rounded-full md:w-12 md:h-12">
								<img src={emailus} alt="Mail us" className="w-10 h-10 md:w-8 md:h-8 lg:w-16 lg:h-16" />
							</div>
							<div className="flex flex-col items-start justify-center gap-1">
								<h4 className="text-lg md:text-base lg:text-2xl sensation-bold font-bold tracking-wider">MAIL US</h4>
								<p className="text-black text-sm lg:text-base font-normal lowercase leading-none">hello@droit.care</p>
							</div>
						</div>
						<div className="flex items-start justify-start gap-5 md:flex-col md:items-start">
							<div className="flex-shrink-0 flex items-center justify-center w-16 h-16 bg-white rounded-full md:w-12 md:h-12 lg:w-20 lg:h-20">
								<img src={locateus} alt="Mail us" className="w-10 h-10 md:w-8 md:h-8 lg:w-16 lg:h-16" />
							</div>
							<div className="flex flex-col items-start justify-center gap-1 flex-grow">
								<h4 className="text-lg md:text-base lg:text-2xl sensation-bold font-bold tracking-wider">LOCATION</h4>
								<p className="text-black max-w-sm text-sm lg:text-base font-normal lowercase leading-5">
									Apratim Healthcare Private Limited <br /> CIN U86909KA2024PTC189045 <br /> GST: 29ABACA7711Q1Z7 <br /> No 849,
									SESHNAG, 5th Main 14th Cross Mahalakshmipuram Layout Bangalore KA 560086 IN
								</p>
							</div>
						</div>
					</div>
				</section>
				<section className="relative w-full md:w-2/5 mt-12 px-5">
					<img src={contactUs2} alt="" className="w-full rounded-[20px]" />
				</section>
			</div>
			<iframe
				src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d485.93039444639993!2d77.5460972!3d13.0074274!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d5b98a6ffe1%3A0x583cbfdb486bdfcd!2sMuniraju%20S%20Enterprises!5e0!3m2!1sen!2sin!4v1722530224165!5m2!1sen!2sin"
				width="600"
				height="450"
				style={{}}
				className="w-full mt-20"
				allowFullScreen="true"
				loading="lazy"
				referrerPolicy="no-referrer-when-downgrade"
			></iframe>
		</main>
	);
};

export default Contact;
