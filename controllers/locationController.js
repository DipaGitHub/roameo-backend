const { Country, State, City } = require('country-state-city');

// Get all countries
const getCountries = (req, res) => {
  try {
    const countries = Country.getAllCountries();
    // Return a simplified list (name, isoCode, phonecode, currency, etc.)
    const formattedCountries = countries.map(country => ({
      name: country.name,
      isoCode: country.isoCode,
      phonecode: country.phonecode,
      currency: country.currency,
      flag: country.flag
    }));
    res.status(200).json({ success: true, data: formattedCountries });
  } catch (error) {
    console.error('Error fetching countries:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// Get states for a specific country by country ISO Code
const getStatesByCountry = (req, res) => {
  try {
    const { countryCode } = req.params;
    if (!countryCode) {
      return res.status(400).json({ success: false, message: 'Country code is required' });
    }
    const states = State.getStatesOfCountry(countryCode.toUpperCase());
    
    const formattedStates = states.map(state => ({
      name: state.name,
      isoCode: state.isoCode,
      countryCode: state.countryCode
    }));

    res.status(200).json({ success: true, data: formattedStates });
  } catch (error) {
    console.error('Error fetching states:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// Get cities for a specific state by country ISO Code and state ISO Code
const getCitiesByState = (req, res) => {
  try {
    const { countryCode, stateCode } = req.params;
    if (!countryCode || !stateCode) {
      return res.status(400).json({ success: false, message: 'Country code and State code are required' });
    }
    const cities = City.getCitiesOfState(countryCode.toUpperCase(), stateCode.toUpperCase());
    
    const formattedCities = cities.map(city => ({
      name: city.name,
      countryCode: city.countryCode,
      stateCode: city.stateCode
    }));

    res.status(200).json({ success: true, data: formattedCities });
  } catch (error) {
    console.error('Error fetching cities:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

module.exports = {
  getCountries,
  getStatesByCountry,
  getCitiesByState
};
