import React, { useState } from "react";
import { useRouter } from "expo-router";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";

export default function Login() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");

  const sendOtp = async () => {
    if (mobile.length !== 10) {
      Alert.alert("Error", "Enter valid 10 digit mobile number");
      return;
    }

    try {
      const res = await fetch(
        "https://api.harzo.in/api/otp/send-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ phone: mobile }),
        }
      );

      const data = await res.json();

      if (data.success) {
        Alert.alert("Success", "OTP Sent");

        router.replace({
          pathname: "/otp",
          params: { phone: mobile },
        });
      } else {
        Alert.alert("Error", data.message || "Unable to send OTP");
      }
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Server Error");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            paddingHorizontal: 30,
            paddingVertical: 25,
          }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <Text
            style={{
              fontSize: 42,
              fontWeight: "bold",
              textAlign: "center",
              color: "#00B7A8",
              letterSpacing: 2,
            }}
          >
            HomeDrop
          </Text>

          <Text
            style={{
              textAlign: "center",
              color: "#666",
              fontSize: 14,
              marginTop: 10,
            }}
          >
            Enter your mobile number to continue
          </Text>

          <Text
            style={{
              marginTop: 35,
              marginBottom: 8,
              color: "#444",
              fontWeight: "600",
            }}
          >
            Mobile Number
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#E5E7EB",
              borderRadius: 15,
              backgroundColor: "#F9FAFB",
              height: 55,
              paddingHorizontal: 15,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "600", color: "#333" }}>
              +91
            </Text>

            <View
              style={{
                width: 1,
                height: 25,
                backgroundColor: "#DDD",
                marginHorizontal: 10,
              }}
            />

            <TextInput
              placeholder="Enter Mobile Number"
              keyboardType="phone-pad"
              maxLength={10}
              value={mobile}
              onChangeText={setMobile}
              style={{
                flex: 1,
                fontSize: 16,
                backgroundColor: "transparent",
              }}
            />
          </View>

          <TouchableOpacity
            onPress={sendOtp}
            style={{
              backgroundColor: "#00B7A8",
              height: 55,
              borderRadius: 15,
              justifyContent: "center",
              alignItems: "center",
              marginTop: 25,
              elevation: 8,
            }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "bold" }}>
              Continue
            </Text>
          </TouchableOpacity>

          <Text
            style={{
              textAlign: "center",
              marginTop: 25,
              color: "#888",
              fontSize: 13,
            }}
          >
            By continuing, you agree to our Terms & Privacy Policy
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}