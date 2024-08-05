import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import StartScreen from "./StartScreen";
import Screen1 from "./Screen1";
import Screen2 from "./Screen2";
import Screen3 from "./Screen3";
import Screen4 from "./Screen4";
import Screen5 from "./Screen5";
import Screen6 from "./Screen6";
import SubmitHealthForm from "@/services/submitHealthForm";

export default function Carousel() {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    phone: 0,
    email: "",
    dob: "",
    residence: "",
    language: "",
    currentStatus: "",
    months: 0,
    expected_date_delivery: null,
    consulting_doctor: "",
    hospital_name: "",
    medical_history: [],
    additional_comments: "",
  });

  const navigate = useNavigate();

  const handleFinish = async () => {
    try {
      const res = await SubmitHealthForm(formData);
      if (res.status === "success") {
        navigate("/form-submitted");
      } else {
        alert(res.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const updateFormData = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
    console.log(formData);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    swipe: false,
    beforeChange: (current, next) => setCurrentSlide(next),
  };

  // Calculate progress percentage
  const progress = Math.round((currentSlide / 6) * 100); // Assuming there are 6 screens

  const handleStart = () => {
    if (sliderRef.current) {
      sliderRef.current.slickNext();
    }
  };

  const handlePrev = () => {
    if (sliderRef.current) {
      if (currentSlide === 4 && formData.currentStatus !== "Carrying the baby") {
        setCurrentSlide(2);
        sliderRef.current.slickGoTo(2); // Go to Screen2
      } else if (currentSlide === 0) {
        setCurrentSlide(0);
        sliderRef.current.slickGoTo(0);
      } else {
        sliderRef.current.slickPrev();
      }
    }
  };

  const handleConditionalNext = (selectedOption) => {
    if (sliderRef.current) {
      if (selectedOption === "Carrying the baby") {
        setCurrentSlide(3);
        sliderRef.current.slickGoTo(3); // Go to Screen3
      } else {
        setCurrentSlide(4);
        sliderRef.current.slickGoTo(4); // Skip to Screen4
      }
    }
  };

  return (
    <div>
      <div className="relative max-w-md w-full overflow-hidden bg-[#3D425B]">
        <div className="flex items-center justify-start gap-7 py-6 px-6">
          <img src="src/assets/signinimages/arrow-back.png" alt="" className="w-6 h-6 cursor-pointer relative" onClick={handlePrev} />
          <img src="src/assets/signinimages/logo.png" alt="Logo" className="w-[125px] h-[30.09px]" />
        </div>
        <img src="src/assets/signinimages/Vector.png" alt="Vector" className="absolute top-0 right-0" />
        <img src="src/assets/signinimages/light-blue-circle.png" alt="Light Blue Circle" className="absolute bottom-0 left-0" />

        {currentSlide >= 1 ? (
          <div className="ml-[30px] mr-[18px] mt-[38px]">
            <p className="text-white text-center text-base font-light font-['Poppins'] uppercase leading-loose">{progress}%</p>
            <div className="progress-bar border w-[375px] h-[15px] bg-gray-800 rounded-[60px]">
              <div
                className="progress h-[11px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-[60px]"
                style={{ width: `${progress}%`, marginTop: 1, marginLeft: 1, marginRight: 1 }}
              ></div>
            </div>
          </div>
        ) : (
          <></>
        )}
        <Slider ref={sliderRef} {...settings} style={{ height: '40%' }}>
          <StartScreen onStart={handleStart} />
          <Screen1 onStart={handleStart} updateFormData={updateFormData} />
          <Screen2 onStart={handleConditionalNext} updateFormData={updateFormData} />
          <Screen3 onStart={handleStart} updateFormData={updateFormData} />
          <Screen4 onStart={handleStart} updateFormData={updateFormData} />
          <Screen5 onNext={handleStart} updateFormData={updateFormData} />
          <Screen6 onStart={handleStart} updateFormData={updateFormData} handleSubmit={handleFinish} />
        </Slider>
      </div>
      <div className="w-[305px] bg-cyan-300 opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />
    </div>
  );
}
