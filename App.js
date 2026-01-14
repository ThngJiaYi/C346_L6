//C346_L17
import React, { useState, useEffect } from "react";
import {
  FlatList,
  StatusBar,
  Text,
  TextInput,
  View,
  Image,
} from "react-native";

let originalData = []; // Exercise 1C

export default function App() {
  const [myData, setMyData] = useState([]);

  const myurl = "https://onlinecardappwebservice-rtm0.onrender.com/allcards";

  // Exercise 1B – Fetch once
  useEffect(() => {
    fetch(myurl)
      .then((response) => response.json())
      .then((myJson) => {
        if (Array.isArray(myJson)) {
          setMyData(myJson);
          originalData = myJson;
        } else {
          setMyData([]);
          originalData = [];
        }
      })
      .catch((err) => console.error(err));
  }, []);

  // Exercise 1C + 1D – Case-insensitive filter
  const FilterData = (text) => {
    if (text !== "") {
      let myFilteredData = originalData.filter((item) =>
        item.card_name
          .toLowerCase()
          .includes(text.toLowerCase())
      );
      setMyData(myFilteredData);
    } else {
      setMyData(originalData);
    }
  };

  // Display card name + picture (PDF layout)
  const renderItem = ({ item }) => {
    return (
      <View
        style={{
          flexDirection: "row",
          borderWidth: 1,
          padding: 10,
          margin: 10,
          alignItems: "center",
        }}
      >
        {/* Card Image */}
        <Image
          source={{ uri: item.card_pic }}
          style={{ width: 100, height: 140, marginRight: 15 }}
          resizeMode="contain"
        />

        {/* Card Name */}
        <Text style={{ fontWeight: "bold", flex: 1 }}>
          {item.card_name}
        </Text>
      </View>
    );
  };

  return (
    <View>
      <StatusBar />
      <Text>Search:</Text>

      <TextInput
        style={{ borderWidth: 1, margin: 10, padding: 8 }}
        onChangeText={(text) => FilterData(text)}
      />

      <FlatList
        data={myData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
}
