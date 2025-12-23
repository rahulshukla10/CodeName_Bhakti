import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../stores/authStore';
import { useTranslation } from 'react-i18next';

export default function OtpVerificationScreen() {
  const [otp, setOtp] = useState('');
  const router = useRouter();
  const { verifyOtp, phoneNumber } = useAuthStore();
  const { t } = useTranslation();

  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      Alert.alert(t('error'), t('auth.invalidOtp'));
      return;
    }

    try {
      await verifyOtp(phoneNumber, otp);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert(t('error'), t('auth.otpVerificationFailed'));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('auth.verifyOtp')}</Text>
      <Text style={styles.subtitle}>{t('auth.enterOtpSent', { phone: phoneNumber })}</Text>

      <TextInput
        style={styles.input}
        placeholder="000000"
        value={otp}
        onChangeText={setOtp}
        keyboardType="number-pad"
        maxLength={6}
      />

      <TouchableOpacity style={styles.button} onPress={handleVerifyOtp}>
        <Text style={styles.buttonText}>{t('auth.verify')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 24,
    textAlign: 'center',
    letterSpacing: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

