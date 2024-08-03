// src/components/CitySelector.js
const popularCities = ["Bengaluru", "Delhi", "Mumbai", "Kolkata", "Chennai", "Hyderabad"];
const otherCities = [
  'Mysore','Pune'
];

import PropTypes from 'prop-types';

const ResidenceCity = ({ onChange }) => {
    return (
        <div className="w-[380px] h-[58px] mt-[18px] ml-[15px] bg-[#5f6375] text-white relative z-40 mr-[50px]">
          <select
            id="city"
            name="city"
            onChange={(e) => onChange(e.target.value)}
            className="block w-full p-4 border border-gray-300 bg-[#5f6375] rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Select a city</option>
            <optgroup label="Popular Cities">
              {popularCities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </optgroup>
            <optgroup label="Other Cities">
              {otherCities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </optgroup>
          </select>
        </div>
      );
};

ResidenceCity.propTypes = {
  onChange: PropTypes.func.isRequired,
};


export default ResidenceCity;