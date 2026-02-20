import { View, Text, Button, Image, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import {
  useNavigation,
} from '@react-navigation/native';
import { useAuth } from '../components/wrappers/AuthListener';
import { Activity, useEffect, useState } from 'react';
import { User } from '../components/interface';
import { GetProfileDataApi, GetUserCategories, getUserCompanies } from '../components/api/user';
import AsyncStorage from '@react-native-async-storage/async-storage';
import UploadUserFileForm from '../components/modals/forms/UploadUserFileForm';

export default function Profile() {
  const navigation = useNavigation();
  const { logout } = useAuth();
  const [user,setUser] = useState<User | null>(null);
  
  
  useEffect(() => {
    (async () => {
      await AsyncStorage.getItem('userData').then(async (cachedUserData) => {
        var userData: {user: User, role: string} | null = null;
        if (cachedUserData) {
          const parsedUserData = JSON.parse(cachedUserData);
          userData = parsedUserData;     
        }
        else
        {
          const data = await GetProfileDataApi();
          await AsyncStorage.setItem('userData', JSON.stringify(data));
          userData = data;
        }
        if(userData == null) return;
        userData.role = userData.role[0].toUpperCase() + userData.role.slice(1);
          setUser({
              ...userData.user,
              role: userData.role
          });  
      });
    })();
  }, [])


  return (
    <ScrollView contentContainerStyle={{flexGrow: 1, justifyContent: 'center', alignItems: 'center'}} className='flex-1 '>
      {user ? (
        <View className='items-center'>
          <Image
            source={{ uri: user.avatar && user.avatar.startsWith('http') ? user.avatar : `https://demo.docasist.com/public/images/${user.avatar || 'default.png'}` }}
            style={{ width: 120, height: 120, borderRadius: 60, marginBottom: 40 }}
          />
          {/* <Text className='text-lg font-semibold mb-4'>{user.role == "Adminemployee" ? "İSG Uzmanı" : user.role}</Text> */}
          <Text className='text-lg font-semibold'>{user.name}</Text>
          <Text className='text-sm text-gray-600'>{user.email}</Text>
          <Text className='text-sm text-gray-600'>{user.phone}</Text>
          <Text className='text-xs text-gray-500 mt-2'>Katılım Tarihi: {new Date(user.created_at || '').toISOString().split('T')[0]}</Text>
          <Text className='text-xs text-gray-500'>Son Güncelleme: {new Date(user.updated_at || '').toISOString().split('T')[0]}</Text>
        </View>
      ) : (
        <ActivityIndicator size="large" color="#0000ff" />
      )}

      <View className='mt-6 '>
        <TouchableOpacity className='bg-main px-4 py-2 rounded-3xl mt-4' onPress={() => {logout()}} >
          <Text>Çıkış Yap</Text>
          </TouchableOpacity>
      </View>

    </ScrollView>
  );
}