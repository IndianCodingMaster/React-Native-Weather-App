export const getData = async (city) => {
  const url = `https://api.weatherapi.com/v1/current.json?key=fd4128f0ccc74964aa974631251509&q=${city}&aqi=yes`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    return result;
  } catch (error) {
    console.error(error.message);
    return null;
  }
};
