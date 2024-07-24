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
	doc4,
	vector2,
	vector3,
	women2,
	polygon2,
	women1,
	women6,
	women7,
	women5,
	service2,
	doc6,
	leader1,
	leader2,
	team1,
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
			url: "/specialties/dermatology",
		},
		{
			title: "Maternity Care",
			description:
				"Comprehensive maternity support at your fingertips. From prenatal check-ups to postpartum care, our obstetricians guide you via video calls while our nurses provide hands-on care at home. Enjoy a safe and comfortable pregnancy journey.",
			img: service1,
			url: "/specialties/maternity",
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
			img: specialtiesimg1,
		},
		{
			heading: "Specialised Care, Delivered to You",
			description: "Expert Maternity and Dermatology Services in the Comfort of Your Home",
			btnUrl: "/contact",
		},
		{
			heading: "Specialised Care, Delivered to You",
			description: "Expert Maternity and Dermatology Services in the Comfort of Your Home",
			btnUrl: "/contact",
		},
		{
			heading: "Specialised Care, Delivered to You",
			description: "Expert Maternity and Dermatology Services in the Comfort of Your Home",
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
	],
	services: {
		dermatology: {
			heroSection: {
				heading: "Shine: Expert Skin Care at Your Doorstep",
				description:
					"From acne treatments to advanced skin therapies, our specialists ensure your skin health with personalised care in the comfort of your home.",
				btnText: "Book Now",
				btnAction: "/contact",
				img: service1,
			},
			serviceDetailsData: {
				heading: "Transform Your Skin with Shine at Home",
				description:
					"Experience revolutionary dermatological care with Droit Care's 'Shine' program. Our unique blend of online doctor consultations and in-home treatments brings professional skincare to your doorstep. Choose your preferred dermatologist for personalised advice, while our skilled nurses perform treatments in your living room. No travel, no waiting rooms – just expert care tailored to your schedule and space.",
				images: {
					img1: women6,
					img2: women7,
					img3: polygon2,
					img4: women5,
					img5: vector2,
					img6: vector3,
				},
			},
			whyChooseTherapy: {
				heading: "Why Choose Us?",
				cards: [
					{
						title: "Comfort",
						description:
							"Experience top-tier dermatological care without stepping out of your home. Our innovative approach brings expert treatments directly to your living room, saving you time and hassle",
						img: dp1,
					},
					{
						title: "Choice",
						description:
							"Take control of your skincare journey by selecting a dermatologist who aligns with your preferences and needs. Build a relationship with a specialist you trust, all through our user-friendly platform",
						img: dp1,
					},
					{
						title: "Verified, Skilled Nurses",
						description:
							"Rest easy knowing that all our in-home treatments are performed by thoroughly vetted, highly trained nurses. They bring clinical expertise right to your doorstep, ensuring safe and effective care",
						img: dp1,
					},
					{
						title: "Comprehensive",
						description:
							"Enjoy seamless, end-to-end skin care management. From initial online consultations to in-home treatments and follow-ups, we provide a holistic approach to your dermatological needs",
						img: dp1,
					},
				],
			},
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
		},

		maternity: {
			heroSection: {
				heading: "Maa: Comprehensive Maternity Care for Motherhood",
				description: "Expert prenatal and postnatal support, delivered with compassion in the comfort of your home",
				btnText: "Book Now",
				btnAction: "/contact",
				img: service1,
			},
			serviceDetailsData: {
				heading: "Experience Seamless Maternity Care with 'Maa",
				description:
					"Embrace motherhood with confidence through Droit Care's 'Maa' program. Our comprehensive package starts at 32 weeks of pregnancy and continues until your baby is 4 weeks old, ensuring continuous support during this crucial period. Enjoy the perfect blend of online consultations with experienced obstetricians and in-home visits from skilled nurses, bringing expert care directly to you.",
				images: {
					img1: women6,
					img2: women7,
					img3: polygon2,
					img4: women5,
					img5: vector2,
					img6: vector3,
				},
			},
			whyChooseTherapy: {
				heading: "Why Choose IV Therapy at Droit Care?",
				description: "IV Therapy is a cutting-edge treatment that can benefit your skin in multiple ways:",
				cards: [
					{
						title: "comfort",
						description:
							"Experience professional maternity care without the stress of travel or hospital wait times. Our services come directly to you, allowing you to relax in familiar surroundings. Enjoy expert care while maintaining your routine and conserving energy for the important moments ahead",
						img: dp1,
					},
					{
						title: "comprehensive care",
						description:
							"Receive complete prenatal and postnatal care with our extensive package. Enjoy 13 scheduled nurse visits in the comfort of your home, coupled with regular online consultations with experienced obstetricians. Our holistic approach ensures thorough monitoring and support throughout your journey.",
						img: dp1,
					},
					{
						title: "Personalised attention",
						description:
							"Enjoy a care plan meticulously tailored to your unique needs and preferences. With the flexibility to choose your healthcare providers, you can build a trusted relationship with your team. We adapt our approach to align with your birth plan and parenting philosophy.",
						img: dp1,
					},
					{
						title: "Continuous Support ",
						description:
							"From late pregnancy through the crucial first weeks of motherhood, our dedicated team is there to support you every step of the way. We provide round-the-clock access to expert advice, ensuring you never feel alone in your journey to motherhood.",
						img: dp1,
					},
				],
			},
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

export const aboutUsData = {
	howDroitWorks: {
		heading: "Your Droit Care Journey",
		description: "Droit Care offers comprehensive medical services tailored to our community's diverse needs.",
		btnText: "Know More",
		btnAction: "/contact",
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
				title: "Name of the person",
				position: "Co-Founder & CEO",
				img: leader1,
			},
			{
				title: "Name of the person",
				position: "Co-Founder & CEO",
				img: leader2,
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
	<div className="relative py-16 md:py-0 mx-auto max-w-md w-full">
		<img src={polygon3} className="absolute md:hidden top-0 right-28 h-10 w-10" alt="shape" />
		<img src={polygon3} className="absolute md:hidden  -top-4 -right-7 h-28 w-28" alt="shape" />
		<img src={ellipse1} className="absolute md:hidden -top-12 right-16 h-4 w-4" alt="shape" />
		<div className="w-full h-96 rounded-[26px] bg-[#393E56] relative">
			<img src={polygon1} className="absolute top-6 left-4 h-10 w-10" alt="shape" />
			<img src={doc1} className="absolute bottom-0 left-0 z-20" alt="doctor 1" />
			<img src={doc2} className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10" alt="doctor 2" />
			<img src={doc3} className="absolute bottom-0 right-0 z-0" alt="doctor 3" />
			<img src={vector1} className="absolute bottom-0 top-36 right-0 z-0 w-96" alt="doctor 3" />
			<div className="absolute w-full h-20 rounded-full -bottom-10 z-40  bg-[#ffffffbe] flex items-center justify-between px-3 py-2 gap-0">
				<div className="flex flex-col items-start  justify-center gap-0">
					<h4 className="text-base text-[#000A2D] tracking-tight font-medium">Satisfied Customer</h4>
					<div className="flex items-center justify-start gap-2">
						<div className="flex items-center justify-start gap-0">
							{[...Array(5)].map((_, index) => (
								<img key={index} src={star} className="h-6 w-3" alt="star svg" />
							))}
						</div>
						<p>
							4.9/5 <span className="sm:inline-block hidden">Review</span>
						</p>
					</div>
				</div>
				<div className="flex  items-center gap-3 justify-between">
					<div className="flex gap-1">
						{[dp1, dp2, dp3].map((dp, index) => (
							<div key={index} className={`p-[1px] ${index !== 0 ? "-ml-6" : ""} bg-white rounded-full`}>
								<img src={dp} className="h-12 w-12" alt={`dp ${index + 1}`} />
							</div>
						))}
					</div>
					<h5 className="text-3xl sm:visible block font-extrabold">180</h5>
					<div className="blue-gradient sm:block hidden p-2 rounded-full">
						<img src={plus} className="h-4 w-4" alt="plus icon" />
					</div>
				</div>
			</div>
		</div>
	</div>
);
