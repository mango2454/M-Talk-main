import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const MentorLogin = () => {
  const navigation = useNavigation();
  const [login, setLogin] = useState({ email: '', password: '' });

  const handleChange = (name, value) =>
    setLogin(prev => ({ ...prev, [name]: value }));

  const handleLogin = () => {
    // 백엔드 연동 제거, 버튼 클릭 시 MentorList로 이동
    navigation.navigate('MentorList');
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        alignItems: 'center',
        paddingTop: 50,
      }}
    >
      <Text
        style={{
          fontSize: 50,
          fontWeight: 'bold',
          color: '#1A60BC',
          textAlign: 'center',
        }}
      >
        Get Start
      </Text>
      <Text
        style={{
          fontSize: 25,
          fontWeight: 'bold',
          color: '#1F4E8B',
          textAlign: 'center',
          marginTop: 10,
        }}
      >
        로그인하여 시작하세요
      </Text>

      <View style={{ marginTop: 30, width: 350 }}>
        <Text>Email</Text>
        <TextInput
          style={styles.input}
          value={login.email}
          onChangeText={text => handleChange('email', text)}
        />

        <Text>Password</Text>
        <TextInput
          style={styles.input}
          secureTextEntry
          value={login.password}
          onChangeText={text => handleChange('password', text)}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={{ color: 'white', fontSize: 20 }}>로그인</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    backgroundColor: '#FAFAFA',
  },
  button: {
    backgroundColor: '#4472C4',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
});

export default MentorLogin;
