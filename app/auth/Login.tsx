
import React, { useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, KeyboardAvoidingView } from 'react-native';
import { useAuth } from '../../components/wrappers/AuthListener';

export default function Login() {
  const phoneRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const image = require('../../components/images/default.png'); // Adjust the path as necessary
  const { login } = useAuth();

  return (
    <KeyboardAvoidingView className='flex-1 justify-center w-[70%] mx-auto' behavior="padding">

      <Image source={image} className='w-32 h-32 my-6 self-center' />

      <Text className='text-xl font-bold mb-4 text-center'>Giriş Yap</Text>
      
      <View className='flex-row justify-center mb-6'>
        <Text className='text-center text-gray-500'>
          Sadece İSG Uzmanları giriş yapabilir
        </Text>
      </View>
      {error ? (
        <View className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4'>
          <Text className='text-sm text-center'>{error}</Text>
        </View>
      ) : null}
      <View className='mb-6 flex-row items-center border border-gray-300 rounded-lg px-3'>
        <View className='pr-2 border-r border-gray-200 mr-2'>
          <Text className='text-gray-600 font-medium'>
            +90
          </Text>
        </View>
        <TextInput
          maxLength={10}
          ref={phoneRef}
          className='flex-1 py-3 text-base '
          placeholder="5xx xxx xxxx"
          placeholderTextColor="#888888"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </View>
      <TextInput ref={passwordRef}           
        placeholderTextColor="#888888"
        className='border border-gray-300 rounded-lg p-2 mb-4' 
        placeholder="Şifre" 
        secureTextEntry 
        value={password} 
        onChangeText={setPassword} 
        />




      <TouchableOpacity onPress={async () => {
        try{
          await login(`+90${phone}`, password)
        }
        catch(error){
          setError(error instanceof Error ? error.message : 'Giriş sırasında bir hata oluştu');        
        }}}
        className='bg-main px-6 py-3 rounded-lg'>
        <Text className='text-white text-center font-semibold'>Giriş</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}