import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, Alert } from 'react-native';

export const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
  
    if (email.trim() && password.trim()) {
      navigation.replace('MainTabs'); 
    } else {
      Alert.alert("Error", "Please enter email and password");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.content}
      >
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>iB</Text>
          </View>
          <Text style={styles.appName}>iBuy Market</Text>
          <Text style={styles.tagline}>Your favorite items in one place</Text>
        </View>

        <View style={styles.form}>
          <TextInput 
            placeholder="Email Address" 
            style={styles.input} 
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput 
            placeholder="Password" 
            style={styles.input} 
            value={password}
            onChangeText={setPassword}
            secureTextEntry 
          />
          
          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginBtnText}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.forgotPass}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity>
            <Text style={styles.signUpText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, paddingHorizontal: 30, justifyContent: 'center' },
  logoContainer: { alignItems: 'center', marginBottom: 50 },
  logoCircle: { width: 80, height: 80, borderRadius: 20, backgroundColor: '#f39c12', justifyContent: 'center', alignItems: 'center' },
  logoText: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  appName: { fontSize: 28, fontWeight: 'bold', marginTop: 15, color: '#333' },
  tagline: { fontSize: 14, color: '#999', marginTop: 5 },
  form: { width: '100%' },
  input: { backgroundColor: '#f9f9f9', height: 55, borderRadius: 15, paddingHorizontal: 20, marginBottom: 15, borderWidth: 1, borderColor: '#eee' },
  loginBtn: { backgroundColor: '#f39c12', height: 55, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginTop: 10, elevation: 3 },
  loginBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  forgotPass: { alignSelf: 'center', marginTop: 20 },
  forgotText: { color: '#f39c12', fontWeight: '600' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 40 },
  footerText: { color: '#999' },
  signUpText: { color: '#333', fontWeight: 'bold' }
});