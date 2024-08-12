import PropTypes from "prop-types";

export default function StartScreen({ onStart }) {
	return (
		<div className="w-full flex flex-col items-center justify-center py-16 gap-10">
			<p className="w-full px-6 text-center text-cyan-300 text-[32px] sensation-bold font-bold sensation-bold leading-9">Quick Check-In</p>
			<p className="w-full text-center px-8 text-zinc-100 text-base font-semibold font-urbanist leading-snug">
				Help us tailor your healthcare experience by answering a few quick questions. Your information will help your doctor provide
				personalized care.
			</p>
			<div className="w-[240px] h-[30px] px-9 py-6 bg-slate-600 rounded-[30px] border border-zinc-500 justify-center items-center gap-2 inline-flex">
				<div className="text-center text-white text-sm font-bold font-urbanist leading-snug">It only takes less than 2 minutes</div>
			</div>
			<button className="w-[335px] h-[49px] sensation-bold bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl" onClick={onStart}>
				Start
			</button>
		</div>
	);
}

StartScreen.propTypes = {
	onStart: PropTypes.func.isRequired,
};
