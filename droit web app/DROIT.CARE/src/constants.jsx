/* eslint-disable react-refresh/only-export-components */
import {
	doc1,
	polygon3,
	service1,
	ellipse1,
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
	// women3,
	// women4,
	// meditatingWomen1,
	reviewimg1,
	wellness1,
	specialtiesimg1,
	doc4,
	vector2,
	vector3,
	women2,
	polygon2,
	women1,
	service2,
	doc6,
	leader1,
	leader2,
	team1,
	Homepage1,
	Homepage2,
	Homepage4,
	maternity2,
	dermatology2,
	dermatology3,
	dermatologyIcon1,
	dermatologyIcon2,
	dermatologyIcon4,
	specialities2,
	specialities3,
	specialities1,
	maternityIcon2,
	maternityIcon1,
	maternityIcon3,
	maternityIcon4,
	maternity3,
	dermatologyIcon3,
	dermatology1,
	maternity1,
	ivrs,
	chemicalpeel,
	prp,
	prenetal,
	labourprep,
	postnetal,
	newborn,
	documentation,
} from "@/assets/images";

export const homeData = {
	heroSection: {
		heading: "Your Wellness, Our Priority - Expert Care at Your Doorstep",
		description: "Expert Care, Anytime, Anywhere. Your Journey to Better Health Starts Here.",
		btnText: "Explore Specialties",
		btnAction: "/specialities",
	},
	howDroitWorks: {
		heading: "Your Droit Care Journey",
		description: "Droit Care offers comprehensive medical services tailored to our community's diverse needs.",
		btnText: "Know More",
		btnAction: "/about",
		images: {
			img1: women1,
			img2: women2,
			img3: polygon2,
			img4: doc4,
			img5: vector2,
			img6: vector3,
		},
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
				"Our mission is to provide compassionate, patient-centered healthcare and empower optimal health through innovative treatments and personalized care.",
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
			img: Homepage4,
			url: "/specialties/dermatology",
		},
		{
			title: "Maternity Care",
			description:
				"Comprehensive maternity support at your fingertips. From prenatal check-ups to postpartum care, our obstetricians guide you via video calls while our nurses provide hands-on care at home. Enjoy a safe and comfortable pregnancy journey.",
			img: maternity2,
			url: "/specialties/maternity",
		},
	],

	servicesIncluded: [
		{
			name: "Eczema and Psoriasis Management",
			img: service2,
		},
		{
			name: "Acne Treatment",
			img: service2,
		},
		{
			name: "Eczema and Psoriasis Management",
			img: service2,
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
		// img: {
		// 	1: women3,
		// 	2: women4,
		// 	3: meditatingWomen1,
		// },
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
				btnUrl: "/resource",
			},
			{
				heading: "Top 10 Tips for Healthy Skin",
				description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments...",
				img: wellness1,
				btnUrl: "/resource",
			},
			{
				heading: "Top 10 Tips for Healthy Skin",
				description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments...",
				img: wellness1,
				btnUrl: "/resource",
			},
		],
	},
};

export const maternityFAQs = [
	{ question: "What is prenatal care?", answer: "Prenatal care involves medical checkups and screenings during pregnancy." },
	{ question: "What are the signs of labor?", answer: "Signs of labor include contractions, water breaking, and back pain." },
	{ question: "How to prepare for delivery?", answer: "Preparation includes packing a hospital bag and knowing the route to the hospital." },
	{ question: "What is postpartum care?", answer: "Postpartum care involves recovery and health checkups after childbirth." },
	{ question: "What are common pregnancy symptoms?", answer: "Common symptoms include nausea, fatigue, and frequent urination." },
];

export const dermatologyFAQs = [
	{ question: "What is acne?", answer: "Acne is a skin condition that occurs when hair follicles are clogged with oil and dead skin cells." },
	{ question: "How to treat eczema?", answer: "Eczema can be treated with moisturizers, topical steroids, and avoiding irritants." },
	{ question: "What are skin cancer symptoms?", answer: "Symptoms include new or changing moles, growths, or lesions." },
	{ question: "How to prevent sunburn?", answer: "Prevent sunburn by wearing sunscreen, protective clothing, and avoiding peak sun hours." },
	{ question: "What is psoriasis?", answer: "Psoriasis is a chronic skin condition that causes red, scaly patches on the skin." },
];

export const SpecialtiesData = {
	corouselData: [
		{
			heading: "Specialised Care, Delivered to You",
			description: "Expert Maternity and Dermatology Services in the Comfort of Your Home",
			btnUrl: "/contact",
			btnText: "Book Appointment",
			img: specialities1,
		},
		{
			heading: "Specialised Care, Delivered to You",
			description: "Expert Maternity and Dermatology Services in the Comfort of Your Home",
			btnUrl: "/contact",
			btnText: "Book Appointment",
			img: specialities1,
		},
		{
			heading: "Specialised Care, Delivered to You",
			description: "Expert Maternity and Dermatology Services in the Comfort of Your Home",
			btnUrl: "/contact",
			btnText: "Book Appointment",
			img: specialities1,
		},
		{
			heading: "Specialised Care, Delivered to You",
			description: "Expert Maternity and Dermatology Services in the Comfort of Your Home",
			btnUrl: "/contact",
			btnText: "Book Appointment",
			img: specialities1,
		},
	],
	serviceOptionsData: [
		{
			title: "Dermatology",
			description:
				"Transform your skin and hair health with our innovative dermatology services. Address the root cause of dermatology issues with expert care tailored to you. Choose your preferred doctor for online consultations, and receive treatments from skilled nurses at home or at the nearest empanelled clinic. No travel, no waiting rooms - just effective, professional skincare at your convenience and comfort. Avail these services to see real results in your skin and hair health.",
			btnUrl: "/specialties/dermatology",
			img: specialities2,
		},
		{
			title: "Maternity Care",
			description:
				"Experience seamless, empathetic maternity care from the comfort of your home. Our comprehensive package begins at 32 weeks of pregnancy and continues until your baby is 4 weeks old, including 13 nurse visits and regular online consultations with experienced obstetricians. Receive essential support with lactation, NST tests, post-delivery improvement for mother and baby, nutritional guidance, and emotional support. Ensure you and your baby get the best care during this crucial period.",
			btnUrl: "/specialties/maternity",
			img: specialities3,
		},
	],
	services: {
		dermatology: {
			topHeader: {
				heading: "SHINE",
				para: (
					<p className="absolute pl-6 pr-12  top-28 left-base text-white text-base leading-6 font-medium">
						No travel, no waiting rooms -<br />
						just effective, professional skincare
					</p>
				),
				spara: (
					<p className="absolute pl-6 pr-6  top-28 left-sm text-white leading-6 font-medium">
						No travel,no waiting rooms - just effective, professional skincare
					</p>
				),
				link: "/specialties/dermatology",
				img: dermatology1,
			},
			heroSection: {
				heading: "Expert Skin Care at Your Doorstep",
				description:
					"Transform your skin and hair health with our innovative dermatology services. Address the root cause of dermatology issues with expert care tailored to you.",
				btnText: "Book Now",
				btnAction: "/contact",
				img: dermatology2,
			},
			serviceDetailsData: {
				heading: "Transform Your Skin with Shine at Home",
				description:
					"Experience revolutionary dermatological care with Droit Care's 'Shine' program. Our unique blend of online doctor consultations and in-home treatments brings professional skincare to your doorstep. Choose your preferred dermatologist for personalised advice, while our skilled nurses perform treatments in your living room. No travel, no waiting rooms - just expert care tailored to your schedule and space.",
				img: dermatology3,
			},
			whyChooseTherapy: {
				heading: "Why Choose Us?",
				cards: [
					{
						title: "Expert Care",
						description: [
							"All our dermatologists hold Master's degrees in Dermatology, ensuring top-tier expertise.",
							"Our treatments are meticulously curated for effective, result-oriented outcomes.",
						],
						img: dermatologyIcon1,
					},
					{
						title: "Convenience and Comfort",
						description: [
							"Experience transformative dermatological care without leaving your home.",
							"We bring advanced treatments, including IV therapy, PRP, and chemical peels, directly to you, ensuring comfort and privacy.",
						],
						img: dermatologyIcon2,
					},
					{
						title: "Proven Results",
						description: [
							"See real change with our cutting-edge treatments, proven to enhance skin health and detoxify your body safely.",
							"Our clients are consistently impressed with their results. We can provide testimonials to showcase the transformation and 100% client satisfaction.",
						],
						img: dermatologyIcon3,
					},
					{
						title: "Personalized Approach",
						description: [
							"After a consultation, our doctors will recommend tests to determine the best treatment for you.",
							"Based on test results, you can choose to receive treatment at home or visit one of our partnered clinics.",
						],
						img: dermatologyIcon4,
					},
					{
						title: "Guaranteed Effectiveness",
						description: [
							"We guarantee that our treatments will help you achieve better skin and overall wellness, offering both immediate and long-term benefits.",
						],
						img: dermatologyIcon4,
					},
					{
						title: "Next Steps",
						description: [
							"Consult with our experts to get started. Choose between at-home care or visiting a partnered clinic for your treatments.",
						],
						img: dermatologyIcon4,
					},
				],
			},
			servicesIncluded: [
				{
					name: "IV Therapy",
					desc: "Boost your skin's health from within. Our nutrient-rich Glutathione IV treatment hydrates, detoxifies, and rejuvenates your skin for a radiant glow.",
					img: ivrs,
				},
				{
					name: "Chemical Peels",
					desc: "Reveal fresher, younger-looking skin with our professionally administered chemical peels, tailored to your skin type and concerns.",
					img: chemicalpeel,
				},
				{
					name: "PRP Injection",
					desc: "Harness your body's natural healing powers to promote hair growth and skin rejuvenation with Platelet-Rich Plasma therapy.",
					img: prp,
				},
			],
		},

		maternity: {
			topHeader: {
				heading: "MAA",
				para: (
					<p className="absolute pl-6 break-words  top-28 left-1 text-white text-base leading-6 font-medium">
						Seamless, empathetic maternity care from the comfort of your home.
					</p>
				),
				spara: (
					<p className="absolute pl-6 pr-6  top-28 left-sm text-white leading-6 font-medium">
						Seamless, empathetic maternity care from the comfort of your home.
					</p>
				),
				link: "/specialties/maternity",
				img: maternity1,
			},
			heroSection: {
				heading: "Comprehensive Maternity Care for Motherhood",
				description: "Expert prenatal and postnatal support, delivered with compassion in the comfort of your home",
				btnText: "Book Now",
				btnAction: "/contact",
				img: service1,
			},
			serviceDetailsData: {
				heading: "Experience Seamless Maternity Care with 'Maa",
				description:
					"Our comprehensive package begins at 32 weeks of pregnancy and continues until your baby is 4 weeks old, including 13 nurse visits and regular online consultations with experienced obstetricians. Receive essential support with lactation, NST tests, post-delivery improvement for mother and baby, nutritional guidance, and emotional support. Ensure you and your baby get the best care during this crucial period.",
				img: maternity3,
			},
			whyChooseTherapy: {
				heading: "Why Choose IV Therapy at Droit Care?",
				description: "IV Therapy is a cutting-edge treatment that can benefit your skin in multiple ways:",
				cards: [
					{
						title: "comfort",
						description: [
							"Receive professional maternity care at home, avoiding travel and hospital wait times.",
							"Relax in familiar surroundings while maintaining your routine and conserving energy.",
						],
						img: maternityIcon1,
					},
					{
						title: "comprehensive care",
						description: [
							"Benefit from 13 in-home nurse visits and regular online consultations with obstetricians.",
							"Our holistic approach ensures thorough prenatal and postnatal support.",
						],
						img: maternityIcon2,
					},
					{
						title: "Personalised attention",
						description: [
							"Enjoy a care plan tailored to your needs with the flexibility to choose your healthcare providers.",
							"We align our care with your birth plan and parenting philosophy.",
						],
						img: maternityIcon3,
					},
					{
						title: "Continuous Support ",
						description: [
							"From late pregnancy through the first weeks of motherhood, our team offers round-the-clock expert advice.",
							"We provide continuous support to ensure you never feel alone.",
						],
						img: maternityIcon4,
					},
				],
			},
			servicesIncluded: [
				{
					name: "Prenatal Check-ups",
					desc: " Regular health assessments and monitoring of your pregnancy progress, all from the comfort of your home.",
					img: prenetal,
				},
				{
					name: "Labor Preparation",
					desc: "Expert guidance and support to prepare you for childbirth, including birthing classes and pain management techniques.",
					img: labourprep,
				},
				{
					name: "Postnatal Care",
					desc: "Comprehensive postpartum support, including breastfeeding assistance, newborn care guidance, and maternal health monitoring.",
					img: postnetal,
				},
				{
					name: "Newborn Care",
					desc: "Expert advice and hands-on support for caring for your newborn, including health check-ups and developmental assessments.",
					img: newborn,
				},
				{
					name: "Documentation",
					desc: "Aadhar and birth certificate services",
					img: documentation,
				},
			],
		},

		ourPartnersCards: [
			{
				name: "Jennifer Miller",
				position: "dermatologist | Mercy Hospital",
				img: doc1,
				description:
					"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sd do eiusmod tempor incididunt ut labore et dolore magna aliqhyqhouqyuua Lorem .",
			},
			{
				name: "Jennifer Miller",
				position: "dermatologist | Mercy Hospital",
				img: doc1,
				description:
					"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sd do eiusmod tempor incididunt ut labore et dolore magna aliqhyqhouqyuua Lorem .",
			},
			{
				name: "Jennifer Miller",
				position: "dermatologist | Mercy Hospital",
				img: doc1,
				description:
					"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sd do eiusmod tempor incididunt ut labore et dolore magna aliqhyqhouqyuua Lorem .",
			},
		],
	},
};

export const ResourcesData = {
	corouselData: [
		{
			heading: "Top 10 Tips for Healthy Skin",
			description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments...",
			btnText: "Know More",
			btnUrl: "/resource/101",
			img: specialtiesimg1,
			tags: ["Blogs"],
		},
		{
			heading: "Top 10 Tips for Healthy Skin",
			description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments...",
			btnText: "Know More",
			btnUrl: "/resource/101",
			img: specialtiesimg1,
			tags: ["Blogs"],
		},
		{
			heading: "Top 10 Tips for Healthy Skin",
			description: "We offer comprehensive healthcare services, from routine check-ups to specialized treatments...",
			btnText: "Know More",
			btnUrl: "/resource/101",
			img: specialtiesimg1,
			tags: ["Blogs"],
		},
	],
};

export const aboutUsData = {
	howDroitWorks: {
		heading: "Your Droit Care Journey",
		description: "Droit Care offers comprehensive medical services tailored to our community's diverse needs.",
		btnText: "Know More",
		btnAction: "/specialities",
		images: {
			img1: women1,
			img2: women2,
			img3: polygon2,
			img4: doc6,
			img5: vector2,
			img6: vector3,
		},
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
	leadershipTeam: {
		heading: "Guiding Our Vision",
		description:
			"Our leadership team at Droit Care is committed to our mission of providing exceptional healthcare. With extensive experience and a dedication to excellence, they guide our organization with integrity and innovation, ensuring the highest standards of patient care.",
		teamCards: [
			{
				title: "Arun Patre",
				position: "Co-Founder & CEO",
				img: leader2,
			},
			{
				title: "Swetha Priya",
				position: "Co-Founder & CSO",
				img: leader1,
			},
		],
	},
	teamData: {
		data: [
			{
				name: "Name of the person",
				designation: "designation",
				img: team1,
			},
			{
				name: "Name of the person",
				designation: "designation",
				img: team1,
			},
			{
				name: "Name of the person",
				designation: "designation",
				img: team1,
			},
		],
	},
};

export const HeroSectionImage = () => (
	<div className="relative pt-8 py-16 mx-auto w-full">
		<img src={polygon3} className="absolute top-0 right-28 h-10 w-10 md:hidden" alt="shape" />
		<img src={polygon3} className="absolute -top-4 -right-7 h-28 w-28 md:top-16 md:-left-20" alt="shape" />
		<img src={ellipse1} className="absolute -top-12 right-16 h-4 w-4 md:top-5 md:right-10" alt="shape" />
		<div className="w-full rounded-[26px] bg-[#393E56] relative">
			<div className="relative overflow-hidden">
				{/* Overflow-hidden applied here */}
				<img src={Homepage1} className="w-full scale-125 translate-y-6 -translate-x-3" alt="shape" />
			</div>
			<img src={Homepage2} className="w-full absolute -bottom-12 md:-left-1/4 md:top-1/3 md:w-3/5" alt="shape" />
		</div>
	</div>
);
