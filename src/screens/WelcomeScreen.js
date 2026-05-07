import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { RadioButton } from "react-native-paper";

export default function WelcomeScreen() {
  const navigation = useNavigation();
  const [isLogin, setIsLogin] = useState(true); // Trạng thái chuyển đổi giữa đăng nhập và đăng ký
  const [formData, setFormData] = useState({
    nickname: "",
    birthday: "",
    gender: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const handleInputChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleConfirmDate = (date) => {
    const formattedDate = date.toLocaleDateString("vi-VN");
    setFormData({ ...formData, birthday: formattedDate });
    setDatePickerVisibility(false);
  };

  const handleRegister = () => {
    // Xác thực
    if (
      !formData.nickname ||
      !formData.birthday ||
      !formData.gender ||
      !formData.phone ||
      !formData.email ||
      !formData.password ||
      formData.password !== formData.confirmPassword
    ) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin");
      return;
    }

    // Logic đăng ký
    Alert.alert("Thành công", "Đăng ký thành công", [
      { text: "OK", onPress: () => setIsLogin(true) },
    ]);
  };

  const handleLogin = () => {
    // Logic đăng nhập
    if (!formData.email || !formData.password) {
      Alert.alert("Lỗi", "Vui lòng nhập email và mật khẩu");
      return;
    }

    navigation.navigate("HomeTab");
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/welcome.png")}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      <StatusBar style="light" />

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.titleContainer}>
          <Image
            source={require("../../assets/images/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.subTitleText}>TAD FILM</Text>
          <Text style={styles.descriptionText}>
            Tìm Kiếm Những Bộ Phim Giúp Bạn Lấy Lại Tâm Trạng
          </Text>
        </View>

        {isLogin ? (
          <View style={styles.formContainer}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={formData.email}
              onChangeText={(text) => handleInputChange("email", text)}
              keyboardType="email-address"
              placeholderTextColor="#aaa"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={formData.password}
              onChangeText={(text) => handleInputChange("password", text)}
              secureTextEntry
              placeholderTextColor="#aaa"
            />
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Đăng Nhập</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsLogin(false)}>
              <Text style={styles.switchText}>
                Không có tài khoản - Đăng ký
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formContainer}>
            <TextInput
              style={styles.input}
              placeholder="Tên đăng nhập"
              value={formData.nickname}
              onChangeText={(text) => handleInputChange("nickname", text)}
              placeholderTextColor="#aaa"
            />
            <TextInput
              style={styles.input}
              placeholder="Ngày sinh"
              value={formData.birthday}
              onChangeText={(text) => handleInputChange("birthday", text)}
              placeholderTextColor="#aaa"
            />
            {/* Chọn Giới tính */}
            <View style={styles.genderContainer}>
              <RadioButton.Group
                onValueChange={(value) => handleInputChange("gender", value)}
                value={formData.gender}
              >
                <View style={styles.genderOption}>
                  <RadioButton value="Nam" />
                  <Text style={styles.genderText}>Nam</Text>
                </View>
                <View style={styles.genderOption}>
                  <RadioButton value="Nữ" />
                  <Text style={styles.genderText}>Nữ</Text>
                </View>
                <View style={styles.genderOption}>
                  <RadioButton value="Khác" />
                  <Text style={styles.genderText}>Khác</Text>
                </View>
              </RadioButton.Group>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Số điện thoại"
              value={formData.phone}
              onChangeText={(text) => handleInputChange("phone", text)}
              keyboardType="phone-pad"
              placeholderTextColor="#aaa"
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={formData.email}
              onChangeText={(text) => handleInputChange("email", text)}
              keyboardType="email-address"
              placeholderTextColor="#aaa"
            />
            <TextInput
              style={styles.input}
              placeholder="Mật khẩu"
              value={formData.password}
              onChangeText={(text) => handleInputChange("password", text)}
              secureTextEntry
              placeholderTextColor="#aaa"
            />
            <TextInput
              style={styles.input}
              placeholder="Xác nhận mật khẩu"
              value={formData.confirmPassword}
              onChangeText={(text) =>
                handleInputChange("confirmPassword", text)
              }
              secureTextEntry
              placeholderTextColor="#aaa"
            />
            <TouchableOpacity style={styles.button} onPress={handleRegister}>
              <Text style={styles.buttonText}>Đăng ký</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsLogin(true)}>
              <Text style={styles.switchText}>Đã có tài khoản - Đăng nhập</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  backgroundImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    width: 150,
    height: 150,
  },
  subTitleText: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
  },
  descriptionText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
  formContainer: {
    width: "80%",
    alignItems: "center",
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    color: "#000",
  },
  dateInput: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  dateText: {
    color: "#aaa",
  },
  genderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  genderOption: {
    flexDirection: "row",
    alignItems: "center",
  },
  genderText: {
    color: "#fff",
    marginLeft: 5,
  },
  button: {
    backgroundColor: "#ff0000",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 10,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  switchText: {
    color: "#fff",
    marginTop: 10,
  },
});
