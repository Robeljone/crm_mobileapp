import { addCustomer, getCustomer } from '@/api/auth';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';
import React, { useEffect, useState } from "react";
import { FlatList, Modal, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import RNPickerSelect from 'react-native-picker-select';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [citylist, setCityList] = useState([]);
  const [customer, setCustomer] = useState([]);
  const [search, setSearch] = useState("");
  const city_list = [];
  type Customer = {
  id: string;
  name: string;
  city: string;
};
  const listData = async () => {
    const res = await getCustomer()
    const formatted = res?.data?.city?.map((item: { Name: any; id: any; }) => ({
      label: item.Name,
      value: item.id
    }));
    const custom = res?.data?.data?.map((item: any) => ({
      id: item.id,
      name: item.Name,
      email: item.Email,
      city: item.city_name.name,
      phone: item.Phone
    }));
    setCityList(formatted)
    setCustomer(custom)
  }
  const filtered = customer.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );
  const saveCustomer = async () => {
    try {
      const resp = addCustomer(name, email, phone, city, area)
      console.log(resp)
    } catch (error) {
      console.log(error)
    } finally {
      ``
      setModalVisible(false)
    }
    alert("Save Success")
  }
  useEffect(() => {
    listData()
  }, [])
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/logo_img.jpg')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Customer</ThemedText>
        <TouchableOpacity
          style={styles.openButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </ThemedView>
        <FlatList 
          data={filtered}
          contentContainerStyle={{ paddingBottom: hp("10%") }}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <>
              <Text style={styles.title}>Search</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Search customer..."
                value={search}
                onChangeText={setSearch}
              />
            </>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.city}>{item.city}</Text>
                <Text style={styles.name}>{item.email}</Text>
                <Text style={styles.name}>{item.phone}</Text>
              </View>
              <Pressable
                style={styles.plusButton}
              >
                <Text>New Task</Text>
              </Pressable>
            </View>
          )}
        />
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>New Customer</Text>
            <TextInput
              placeholder="Name"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
            <TextInput
              placeholder="Email"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />
            <RNPickerSelect
              placeholder={"Please Select City"}
              onValueChange={(value) => setCity(value)}
              items={citylist}
              value={city}
            />
            <TextInput
              placeholder="Area"
              style={styles.input}
              value={area}
              onChangeText={setArea}
            />
            <TextInput
              placeholder="Phone"
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
            />

            {/* Submit Button */}
            <TouchableOpacity
              style={styles.saveButton}
              onPress={saveCustomer}
            >
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>

            {/* Close Button */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.buttonText}>Close</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 250,
    width: 360,
    bottom: 0,
    left: 0,
    position: 'relative',
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  openButton: {
    backgroundColor: "#000",
    padding: 10,
    borderRadius: 8,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContent: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 6,
    marginBottom: 15,
  },
  saveButton: {
    backgroundColor: "green",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  closeButton: {
    backgroundColor: "red",
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: wp("4%"),
    borderRadius: 12,
    marginBottom: hp("1.5%"),
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  name: {
    fontSize: wp("4.5%"),
    fontWeight: "600",
  },
  city: {
    fontSize: wp("3.5%"),
    color: "#6B7280",
  },
  plusButton: {
    backgroundColor: "#2563EB",
    padding: wp("2.5%"),
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  viewcontainer: {
    flex: 1,
    paddingHorizontal: wp("1%"),
    paddingTop: hp("2%"),
  },
    title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
});
