import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { getData } from "./api/index";
import { useState } from "react";

const Home = () => {
  const [searchCity, setSearchCity] = useState("");
  const [data, setData] = useState(null);

  const weatherData = async (city) => {
    return await getData(city);
  };

  const handleSearch = async () => {
    const result = await weatherData(searchCity);
    setData(result);
  };

  return (
    <View>
      <View style={{ flex: 1, alignItems: "center" }}>
        <Text style={{ fontSize: 24, fontWeight: "600" }}>Weather App</Text>
        <TextInput
          placeholder="Search city here ...."
          value={searchCity}
          onChangeText={(val) => setSearchCity(val)}
          style={{
            borderWidth: 1,
            width: "100%",
            marginTop: 10,
            paddingHorizontal: 12,
            fontSize: 16,
            fontWeight: "600",
            borderRadius: 50,
          }}
        />
        <TouchableOpacity
          style={{
            marginTop: 10,
            backgroundColor: "lightblue",
            width: 100,
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 10,
          }}
          onPress={handleSearch}
        >
          <Text style={{ textAlign: "center" }}>Search</Text>
        </TouchableOpacity>
      </View>
      <View
        style={{
          marginTop: 20,
        }}
      >
        {data && data.location ? (
          <View style={{ gap: 5 }}>
            <Text style={{ fontSize: 18, fontWeight: "700" }}>
              Name : {data.location.name}, {data.location.region}
            </Text>
            <Text style={{ fontSize: 18, fontWeight: "700" }}>
              Country : {data.location.country}
            </Text>
            <Text style={{ fontSize: 18, fontWeight: "700" }}>
              Date : {data.location.localtime}
            </Text>
            <Text style={{ fontSize: 18, fontWeight: "700" }}>
              Temprature : {data.current.temp_c}.C
            </Text>
            <Text style={{ fontSize: 18, fontWeight: "700" }}>
              Condition : {data.current.condition.text}
            </Text>
          </View>
        ) : (
          <Text>No data found</Text>
        )}
      </View>
    </View>
  );
};

export default Home;
