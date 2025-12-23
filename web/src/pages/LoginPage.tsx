import { useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useTranslation } from 'react-i18next';

export default function LoginPage() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const { sendOtp, login } = useAuthStore();
  const { t } = useTranslation();

  const handleSendOtp = async () => {
    if (phoneNumber.length < 10) {
      alert('Please enter a valid phone number');
      return;
    }
    await sendOtp(phoneNumber);
    setStep('otp');
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      alert('Please enter a valid 6-digit OTP');
      return;
    }
    await login(phoneNumber, otp);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-md">
        <div>
          <h2 className="text-3xl font-bold text-center">{t('auth.welcome')}</h2>
          <p className="mt-2 text-center text-gray-600">{t('auth.enterPhoneNumber')}</p>
        </div>

        {step === 'phone' ? (
          <div className="space-y-4">
            <input
              type="tel"
              placeholder={t('auth.phoneNumberPlaceholder')}
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              maxLength={10}
            />
            <button
              onClick={handleSendOtp}
              className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
            >
              {t('auth.sendOtp')}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <input
              type="text"
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-2xl tracking-widest focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              maxLength={6}
            />
            <button
              onClick={handleVerifyOtp}
              className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
            >
              {t('auth.verify')}
            </button>
            <button
              onClick={() => setStep('phone')}
              className="w-full text-gray-600 py-2 hover:text-gray-800"
            >
              Change Phone Number
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

