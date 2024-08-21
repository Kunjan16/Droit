import { amita, ann, doctor1, nurse_amrita, nurse_anindita, prashant, shrayansh, sunil } from "./images";

export const doctorsPaginationData = [
	{
		type: "doctor",
		name: "Dr. Amita Bahl",
		position: "General Medicine",
		yoe: 40,
		city: "Delhi",
		imageUrl: amita,
		ratings: 5,
		education: "MBBS",
		totalRatings: 29,
		id: "101",
		url: "https://consult.droit.care/widget/65b88e8c39cb795650a90704/dr-amita-bahl-general%20medicine",
	},
	{
		type: "doctor",
		name: "Dr. Ann Joma Job",
		city: "Bengaluru",
		education: "M.Phil, M.Sc, B.Sc",
		position: "Psychologist",
		yoe: 5,
		imageUrl: ann,
		ratings: 5,
		totalRatings: 18,
		id: "101",
		url: "https://consult.droit.care/widget/65b88e8c39cb795650a90704/dr-ann%20joma-job-psychologist",
	},
	{
		type: "doctor",
		name: "Dr. Prashant Bharti",
		position: "Dermatologist",
		yoe: 5,
		imageUrl: prashant,
		city: "Delhi",
		education: "MD, MBBS",
		ratings: 5,
		totalRatings: 16,
		id: "101",
		url: "https://consult.droit.care/widget/65b88e8c39cb795650a90704/dr-prashant-bharti-dermatologist",
	},
	{
		type: "doctor",
		name: "Dr. Sunil Kumar",
		position: "Dermatologist",
		yoe: 20,
		city: "Delhi",
		education: "MD, MBBS",
		imageUrl: sunil,
		ratings: 5,
		totalRatings: 32,
		id: "101",
		url: "https://consult.droit.care/widget/65b88e8c39cb795650a90704/dr-sunil-kumar-dermatologist",
	},
	{
		type: "doctor",
		name: "Ms Sharanya Menon",
		position: "Nutrition-Dietetics",
		yoe: 5,
		city: "Bengaluru",
		education: "MSc Food and Nutritional Sciences",
		imageUrl: shrayansh,
		ratings: 5,
		totalRatings: 26,
		id: "101",
		url: "https://consult.droit.care/widget/65b88e8c39cb795650a90704/mssharanya-menon-nutrition-dietetics",
	},
	{
		type: "nurse",
		name: "Anindita Dey",
		position: "Maternity care, Aesthetics, Skin care, Hair PRP",
		yoe: 2,
		imageUrl: nurse_anindita,
		ratings: 5,
		totalRatings: 8,
		id: "101",
		url: "https://consult.droit.care",
	},
	{
		type: "nurse",
		name: "Amrita Kumari",
		position: "Maternity care, Aesthetics, Skin care",
		yoe: 1,
		imageUrl: nurse_amrita,
		ratings: 5,
		totalRatings: 9,
		id: "102",
		url: "https://consult.droit.care",
	},
];

export const doctorData = {
	name: "Dr. Sarah Thompson",
	type: "doctor", // doctor or nurse
	position: "dermatologist | Mercy Hospital",
	yoe: 28,
	imageUrl: doctor1,
	ratings: 5,
	totalRatings: 32,
	surgeriesCount: 20,
	about: "Dr. Sarah Thompson is a highly respected Dermatology Specialist at Droit Care, renowned for her expertise in treating a wide range of skin conditions. With over 15 years of experience in the field, Dr. Thompson has dedicated her career to helping patients achieve healthy, radiant skin through personalized care and advanced treatments.",
	education:
		"Dr. Thompson earned her medical degree from the prestigious Harvard Medical School, where she developed a strong foundation in dermatological sciences. She completed her residency in Dermatology at the Mayo Clinic, gaining extensive experience in diagnosing and treating complex skin conditions.",
	professionalAffiliation:
		"Dr. Thompson is a member of several professional organizations, including the American Academy of Dermatology (AAD) and the American Society for Dermatologic Surgery (ASDS). She regularly attends national and international conferences to stay updated on the latest advancements in dermatology.",
	patientPhilosphy:
		"Dr. Thompson believes in a holistic approach to skincare, focusing not only on treating skin conditions but also on educating patients about preventive care and healthy lifestyle choices. She is dedicated to building strong patient-doctor relationships based on trust, compassion, and open communication.",
	experiences: [
		{
			title: "Acne Treatment",
			description:
				"Specializes in creating tailored treatment plans for patients suffering from mild to severe acne, utilizing the latest therapies and medications.",
		},
		{
			title: "Cosmetic Procedures",
			description:
				"Skilled in performing cosmetic procedures such as Botox, fillers, and laser therapy to enhance skin appearance and address signs of aging.",
		},
		{
			title: "Acne Scar Treatment",
			description:
				"Utilizes cutting-edge techniques, laser therapy and microneedling, to reduce the appearance of acne scars and improve skin texture.",
		},
		{
			title: "Skin Cancer Screening",
			description:
				"Expert in early detection and treatment of skin cancer, offering advanced surgical and non-surgical options to ensure optimal care.",
		},
	],
	faq: [
		{
			title: "What conditions do dermatologists treat?",
			content:
				"Dermatologists treat a wide range of skin, hair, and nail conditions, including acne, eczema, psoriasis, skin infections, hair loss, and skin cancer.",
		},
		{
			title: "How often should I see a dermatologist?",
			content:
				"Dermatologists treat a wide range of skin, hair, and nail conditions, including acne, eczema, psoriasis, skin infections, hair loss, and skin cancer.",
		},
		{
			title: "What should I expect during my first dermatology visit?",
			content:
				"Dermatologists treat a wide range of skin, hair, and nail conditions, including acne, eczema, psoriasis, skin infections, hair loss, and skin cancer.",
		},
		{
			title: "How long does it take to see results from acne treatment?",
			content:
				"Dermatologists treat a wide range of skin, hair, and nail conditions, including acne, eczema, psoriasis, skin infections, hair loss, and skin cancer.",
		},
		{
			title: "What treatments are available for psoriasis?",
			content:
				"Dermatologists treat a wide range of skin, hair, and nail conditions, including acne, eczema, psoriasis, skin infections, hair loss, and skin cancer.",
		},
		{
			title: "Can personalized skincare regimens help with aging skin?",
			content:
				"Dermatologists treat a wide range of skin, hair, and nail conditions, including acne, eczema, psoriasis, skin infections, hair loss, and skin cancer.",
		},
	],
};
