import { useState } from 'react';
import PropTypes from 'prop-types';
import CitySelector from './CitySelector'; // Adjust the path if needed

export default function Screen1({ onStart, updateFormData }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        dob: '',
        residence: '',
        language: '',
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
        validateField(name, value);
        updateFormData(name, value);
    };

    const handleCityChange = (value) => {
        setFormData({
            ...formData,
            residence: value,
        });
        validateField('residence', value);
        updateFormData('residence', value);
    };

    const validateField = (name, value) => {
        let newErrors = { ...errors };

        switch (name) {
            case 'name':
                if (!value) {
                    newErrors.name = 'Full Name is required';
                } else {
                    delete newErrors.name;
                }
                break;
            case 'email':
                if (!value) {
                    newErrors.email = 'Email is required';
                } else if (!isValidEmail(value)) {
                    newErrors.email = 'Invalid email format';
                } else {
                    delete newErrors.email;
                }
                break;
            case 'phone':
                if (!value) {
                    newErrors.phone = 'Mobile Number is required';
                } else if (!/^\d{10}$/.test(value)) {
                    newErrors.phone = 'Invalid Mobile Number';
                } else {
                    delete newErrors.phone;
                }
                break;
            case 'dob':
                if (!value) {
                    newErrors.dob = 'Date of Birth is required';
                } else {
                    const dob = new Date(value);
                    var age = new Date().getFullYear() - dob.getFullYear();
                    const monthDiff = new Date().getMonth() - dob.getMonth();
                    if (monthDiff < 0 || (monthDiff === 0 && new Date().getDate() < dob.getDate())) {
                        age--;
                    }
                    if (age < 18) {
                        newErrors.dob = 'You must be at least 18 years old';
                    } else {
                        delete newErrors.dob;
                    }
                }
                break;
            case 'residence':
                if (!value) {
                    newErrors.residence = 'City of Residence is required';
                } else {
                    delete newErrors.residence;
                }
                break;
            case 'language':
                if (!value) {
                    newErrors.language = 'Preferred Language is required';
                } else {
                    delete newErrors.language;
                }
                break;
            default:
                break;
        }

        setErrors(newErrors);
    };

    const isValidEmail = (email) => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    };

    const handleSubmit = () => {
        if (Object.keys(errors).length === 0 && Object.keys(formData).every((key) => formData[key])) {
            onStart(formData);
            console.log(formData);
        } else {
            const validationErrors = {};
            Object.keys(formData).forEach((key) => {
                if (!formData[key]) {
                    validationErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
                }
            });
            setErrors(validationErrors);
        }
    };

    return (
        <div className='flex flex-col justify-center px-14 text-white'>
            <p className="text-zinc-100 text-lg font-semibold pt-[100px] font-['Urbanist'] capitalize leading-snug">
                Provide the details of the patients
            </p>
            <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className={`w-[335px] h-[58px] p-2 mt-[16px] ${errors.name ? 'border-red-500' : 'border-white/opacity-40'} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins']`}
            />
            {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
            <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className={`w-[335px] h-[58px] mt-[16px] p-2 ${errors.email ? 'border-red-500' : 'border-white/opacity-40'} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins']`}
            />
            {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
            <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Mobile Number"
                className={`w-[335px] mt-[18px] h-[58px] p-2 ${errors.phone ? 'border-red-500' : 'border-white/opacity-40'} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins']`}
            />
            {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
            <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                placeholder="DOB"
                className={`w-[335px] h-[58px] mt-[18px] p-2 ${errors.dob ? 'border-red-500' : 'border-white/opacity-40'} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins']`}
            />
            {errors.dob && <p className="text-red-500 text-xs">{errors.dob}</p>}

            <CitySelector onChange={handleCityChange} />
            {errors.residence && <p className="text-red-500 text-xs">{errors.residence}</p>}
            
            <select
                name="language"
                value={formData.language}
                onChange={handleChange}
                className={`w-[335px] h-[58px] mt-[18px] p-2 ${errors.language ? 'border-red-500' : 'border-white/opacity-40'} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins'] leading-loose`}
            >
                <option value="">Preferred Language for Consultation</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Kannada">Kannada</option>
                <option value="Telugu">Telugu</option>
                <option value="Tamil">Tamil</option>
                <option value="Malayalam">Malayalam</option>
            </select>
            {errors.language && <p className="text-red-500 text-xs">{errors.language}</p>}
            <button
                className="w-[335px] h-[49px] mt-[300px] mb-[27px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl"
                onClick={handleSubmit}
            >
                Next
            </button>
        </div>
        
    );
}

Screen1.propTypes = {
    onStart: PropTypes.func.isRequired,
    updateFormData: PropTypes.func.isRequired,
};
