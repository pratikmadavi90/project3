import React, { useState } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";

import { useRouter, useLocalSearchParams } from "expo-router";
import { OtpInput } from "react-native-otp-entry";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function OtpScreen() {
  const router = useRouter();
  const { phone } = useLocalSearchParams();

  const [otp, setOtp] = useState("");

  const verifyOtp = async () => {
    if (otp.length !== 6) {
      Alert.alert("Error", "Please enter 6 digit OTP");
      return;
    }

    try {
      const res = await fetch(
        "https://api.harzo.in/api/otp/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            phone,
            otp,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
const userData = {
  ...data.user,
  phone: data.user.phone || phone,
  village: data.user.city || "",
  landmark: "",
};

await AsyncStorage.setItem(
  "user",
  JSON.stringify(userData)
);

        Alert.alert("Success", "Login Successful");

        router.replace("/(tabs)");
      } else {
        Alert.alert("Error", data.message || "Invalid OTP");
      }
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "OTP Verification Failed");
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
      }}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            paddingHorizontal: 25,
            paddingVertical: 30,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >


{/* Back Button */}
<TouchableOpacity
  onPress={() => router.replace("/login")}
  style={{
    alignSelf: "flex-start",
    marginBottom: 25,
    padding: 8,
  }}
>
  <Text
    style={{
      fontSize: 18,
      color: "#111827",
      fontWeight: "bold",
    }}
  >
    ← Back
  </Text>
</TouchableOpacity>

          {/* Logo */}
          <Text
            style={{
              fontSize: 40,
              fontWeight: "bold",
              textAlign: "center",
              color: "#00B7A8",
              marginBottom: 15,
            }}
          >
            HomeDrop
          </Text>

          {/* Heading */}
          <Text
            style={{
              fontSize: 30,
              fontWeight: "bold",
              textAlign: "center",
              color: "#111827",
            }}
          >
            Verify OTP
          </Text>

          {/* Mobile Number */}
          <Text
            style={{
              textAlign: "center",
              color: "#6B7280",
              marginTop: 10,
              marginBottom: 35,
              fontSize: 15,
            }}
          >
            Code sent to +91 {phone}
          </Text>

          {/* OTP Boxes */}
          <OtpInput
            numberOfDigits={6}
            onTextChange={(text) => setOtp(text)}
            focusColor="#00B7A8"
            theme={{
              pinCodeContainerStyle: {
                width: 48,
                height: 58,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#D1D5DB",
              },
              pinCodeTextStyle: {
                fontSize: 22,
                fontWeight: "bold",
              },
            }}
          />

          {/* Verify Button */}
          <TouchableOpacity
            onPress={verifyOtp}
            style={{
              backgroundColor: "#00B7A8",
              height: 55,
              borderRadius: 15,
              justifyContent: "center",
              alignItems: "center",
              marginTop: 35,
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 18,
                fontWeight: "bold",
              }}
            >
              Verify OTP
            </Text>
          </TouchableOpacity>

          {/* Resend */}
          <TouchableOpacity
            style={{
              marginTop: 25,
              alignItems: "center",
              paddingBottom: 20,
            }}
          >
            <Text
              style={{
                color: "#6B7280",
                fontSize: 15,
              }}
            >
              
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}