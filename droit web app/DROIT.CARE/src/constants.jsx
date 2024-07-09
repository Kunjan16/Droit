/* eslint-disable react-refresh/only-export-components */
import {
	doc1,
	doc2,
	doc3,
	polygon1,
	polygon3,
	service1,
	ellipse1,
	vector1,
	dp1,
	dp2,
	dp3,
	plus,
	star,
	union1,
	union2,
	union3,
	union4,
	mission,
	vision,
	values,
	why1,
	why2,
	why3,
	why4,
	women3,
	women4,
	meditatingWomen1,
	reviewimg1,
	wellness1,
	specialtiesimg1,
	specialtiesimg2,
	dp11,
	dp12,
	specialtiesimg3,
	dp21,
	dp22,
	dp31,
	dp32,
	specialtiesimg4,
} from "@/assets/images";

export const homeData = {
	heroSection: {
		heading: "Your Wellness, Our Priority - Expert Care at Your Doorstep",
		description: "Expert Care, Anytime, Anywhere. Your Journey to Better Health Starts Here.",
		btnText: "Book Now",
		btnAction: "/contact",
	},
	howDroitWorks: {
		heading: "Your Droit Care Journey",
		description: "Droit Care offers comprehensive medical services tailored to our community's diverse needs.",
		btnText: "Know More",
		btnAction: "/contact",
	},
	droitCardData: [
		{
			title: "Book a Consultation",
			description: "Schedule a video consultation with our expert healthcare providers for personalised medical advice and treatment plans.",
			icon: union1,
		},
		{
			title: "Nurse Home Visit",
			description:
				"Our qualified nurses visit your home with necessary equipment, ready to assist during your video consultation with the doctor.",
			icon: union2,
		},
		{
			title: "Receive Care",
			description:
				"Experience seamless healthcare as our doctor guides the nurse to perform examinations, treatments, or procedures in real-time",
			icon: union3,
		},
		{
			title: "Follow-Up Support",
			description: "Enjoy ongoing care with easy follow-up consultations and home visits as needed for your recovery and well-being.",
			icon: union4,
		},
	],
	ourMissionData: [
		{
			title: "Our Mission",
			description:
				"Our mission is to transform healthcare accessibility by providing high-quality, patient-centered care in the comfort of your own home. We aim to combine medical expertise, technology, and compassionate service to enhance health outcomes and patient experiences.",
			icon: mission,
		},
		{
			title: "OUR VISION",
			description:
				"We envision a world where exceptional healthcare is accessible to all, fostering healthier communities and elevating wellness everywhere.",
			icon: vision,
		},
		{
			title: "OUR VALUES",
			description:
				"Our values at Droit drive our unwavering commitment to exceptional healthcare: Compassion, Integrity, Innovation, and Professionalism.",
			icon: values,
		},
	],

	ourSpecialityData: [
		{
			title: "Dermatology",
			description:
				"Expert skin care from the comfort of your home. Our dermatologists offer video consultations while skilled nurses provide in-person treatments for acne, eczema, psoriasis, and more. Experience comprehensive skincare without leaving your house.",
			img: service1,
			url: "/contact",
		},
		{
			title: "Maternity Care",
			description:
				"Comprehensive maternity support at your fingertips. From prenatal check-ups to postpartum care, our obstetricians guide you via video calls while our nurses provide hands-on care at home. Enjoy a safe and comfortable pregnancy journey.",
			img: service1,
			url: "/contact",
		},
		{
			title: "Critical Care",
			description:
				"Advanced critical care in your own space. Our specialists monitor and treat complex conditions through video consultations, while on-site nurses provide immediate care and operate necessary equipment. Receive hospital-grade care with the comfort of home.",
			img: service1,
			url: "/contact",
		},
	],

	whyDroitData: {
		data: [
			{
				title: "Convenient At-Home Care",
				description: "Quality medical care at home. No travel or clinic wait, choose your preferred doctor.",
				img: why1,
			},
			{
				title: "Effortless Experience",
				description: "Seamless healthcare with easy booking, professional doorstep service.",
				img: why2,
			},
			{
				title: "Wide Range of Services",
				description: "Access a wide range of healthcare services, from routine check-ups to specialised treatments..",
				img: why3,
			},
			{
				title: "Comprehensive Services",
				description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments.",
				img: why4,
			},
		],
		img: {
			1: women3,
			2: women4,
			3: meditatingWomen1,
		},
	},

	reviewCorousel: {
		data: [
			{
				name: "Jenifer Josh",
				location: "Kanpur, India",
				description:
					"Droit Care has been a lifesaver for my family. The staff is incredibly compassionate and knowledgeable.  received excellent care during my pregnancy. The doctors and nurses were always there to support me",
				img: reviewimg1,
			},
			{
				name: "Jenifer Josh",
				location: "Kanpur, India",
				description:
					"Droit Care has been a lifesaver for my family. The staff is incredibly compassionate and knowledgeable.  received excellent care during my pregnancy. The doctors and nurses were always there to support me",
				img: reviewimg1,
			},
			{
				name: "Jenifer Josh",
				location: "Kanpur, India",
				description:
					"Droit Care has been a lifesaver for my family. The staff is incredibly compassionate and knowledgeable.  received excellent care during my pregnancy. The doctors and nurses were always there to support me",
				img: reviewimg1,
			},
			{
				name: "Jenifer Josh",
				location: "Kanpur, India",
				description:
					"Droit Care has been a lifesaver for my family. The staff is incredibly compassionate and knowledgeable.  received excellent care during my pregnancy. The doctors and nurses were always there to support me",
				img: reviewimg1,
			},
			{
				name: "Jenifer Josh",
				location: "Kanpur, India",
				description:
					"Droit Care has been a lifesaver for my family. The staff is incredibly compassionate and knowledgeable.  received excellent care during my pregnancy. The doctors and nurses were always there to support me",
				img: reviewimg1,
			},
			{
				name: "Jenifer Josh",
				location: "Kanpur, India",
				description:
					"Droit Care has been a lifesaver for my family. The staff is incredibly compassionate and knowledgeable.  received excellent care during my pregnancy. The doctors and nurses were always there to support me",
				img: reviewimg1,
			},
		],
	},
	wellnessCorousel: {
		data: [
			{
				heading: "Top 10 Tips for Healthy Skin",
				description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments...",
				img: wellness1,
				btnUrl: "/contact",
			},
			{
				heading: "Top 10 Tips for Healthy Skin",
				description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments...",
				img: wellness1,
				btnUrl: "/contact",
			},
			{
				heading: "Top 10 Tips for Healthy Skin",
				description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments...",
				img: wellness1,
				btnUrl: "/contact",
			},
		],
	},
};

export const HeroSectionImage = () => (
	<div className="relative py-16 w-full">
		<img src={polygon3} className="absolute top-0 right-28 h-10 w-10" alt="shape" />
		<img src={polygon3} className="absolute -top-4 -right-7 h-28 w-28" alt="shape" />
		<img src={ellipse1} className="absolute -top-12 right-16 h-4 w-4" alt="shape" />
		<div className="w-full h-96 rounded-[26px] bg-[#393E56] relative">
			<img src={polygon1} className="absolute top-6 left-4 h-10 w-10" alt="shape" />
			<img src={doc1} className="absolute bottom-0 left-0 z-20" alt="doctor 1" />
			<img src={doc2} className="absolute bottom-0 left-28 z-10" alt="doctor 2" />
			<img src={doc3} className="absolute bottom-0 right-0 z-0" alt="doctor 3" />
			<img src={vector1} className="absolute bottom-0 top-36 right-0 z-0 w-96" alt="doctor 3" />
			<div className="absolute w-full h-20 rounded-full -bottom-10 z-40  bg-[#ffffffbe] flex items-center justify-between px-4 py-2 gap-2">
				<div className="flex flex-col items-start justify-center gap-0">
					<h4 className="text-base text-[#000A2D] font-bold tracking-widest">Satisfied Customer</h4>
					<div className="flex items-center justify-start gap-1">
						<div className="flex items-center justify-start gap-1">
							{[...Array(5)].map((_, index) => (
								<img key={index} src={star} className="h-6 w-3" alt="star svg" />
							))}
						</div>
						<p>4.9/5 Review</p>
					</div>
				</div>
				<div className="flex flex-1 items-center justify-between">
					<div className="flex">
						{[dp1, dp2, dp3].map((dp, index) => (
							<div key={index} className={`p-[1px] ${index !== 0 ? "-ml-6" : ""} bg-white rounded-full`}>
								<img src={dp} className="h-12 w-12" alt={`dp ${index + 1}`} />
							</div>
						))}
					</div>
					<h5 className="text-3xl font-extrabold">180</h5>
					<div className="blue-gradient p-2 rounded-full">
						<img src={plus} className="h-4 w-4" alt="plus icon" />
					</div>
				</div>
			</div>
		</div>
	</div>
);

export const SpecialtiesData = {
	corouselData: [
		{
			heading: "Expert Care in Every Specialty",
			description: "Comprehensive Services for Your Unique Health Needs",
			btnText: "Discover Our Specialties",
			btnUrl: "/contact",
			img: specialtiesimg1,
		},
		{
			heading: "Expert Care in Every Specialty",
			description: "Comprehensive Services for Your Unique Health Needs",
			btnText: "Discover Our Specialties",
			btnUrl: "/contact",
		},
		{
			heading: "Expert Care in Every Specialty",
			description: "Comprehensive Services for Your Unique Health Needs",
			btnText: "Discover Our Specialties",
			btnUrl: "/contact",
		},
		{
			heading: "Expert Care in Every Specialty",
			description: "Comprehensive Services for Your Unique Health Needs",
			btnText: "Discover Our Specialties",
			btnUrl: "/contact",
		},
	],
	serviceOptionsData: [
		{
			title: "Dermatology",
			description:
				"Experience comprehensive skin care solutions at Droit Care. Our expert dermatologists provide treatments for acne, eczema, psoriasis, and skin cancer, alongside cosmetic procedures and personalized skincare regimens. Whether you need routine skincare or advanced treatments, we are here to help you achieve healthy, radiant skin.",
			btnUrl: "/specialties/dermatology",
			img: specialtiesimg2,
			dpimg: [dp11, dp12],
		},
		{
			title: "Maternity Care",
			description:
				"From prenatal care to postpartum support, Droit Care offers compassionate care for expectant mothers. Our services include prenatal screenings, labor and delivery support, breastfeeding assistance, and educational classes. We prioritize your comfort and safety throughout every stage of your pregnancy journey.",
			btnUrl: "/specialties/maternitycare",
			img: specialtiesimg3,
			dpimg: [dp21, dp22],
		},
		{
			title: "Critical Care",
			description:
				"Trust Droit Care for expert critical care services. Our intensive care unit (ICU) provides 24/7 monitoring, advanced life support, and management of complex medical conditions with a multidisciplinary approach to patient care. Our dedicated team ensures prompt and effective intervention for critical health situations, focusing on your recovery and well-being.",
			btnUrl: "/specialties/criticalcare",
			img: specialtiesimg4,
			dpimg: [dp31, dp32],
		},
	],
};

export const ResourcesData = {
	corouselData: [
		{
			heading: "Top 10 Tips for Healthy Skin",
			description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments...",
			btnText: "Know More",
			btnUrl: "/contact",
			img: specialtiesimg1,
			tags: ["Blogs"],
		},
		{
			heading: "Top 10 Tips for Healthy Skin",
			description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments...",
			btnText: "Know More",
			btnUrl: "/contact",
			img: specialtiesimg1,
			tags: ["Blogs"],
		},
		{
			heading: "Top 10 Tips for Healthy Skin",
			description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments...",
			btnText: "Know More",
			btnUrl: "/contact",
			img: specialtiesimg1,
			tags: ["Blogs"],
		},
	],
};
