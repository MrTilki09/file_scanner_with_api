import React, { useState } from 'react'
import { View, Image, Text, TouchableOpacity, ScrollView, Alert, PermissionsAndroid, Platform } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import ShowUserCategories from '../../components/modals/ShowUserCategories';
import { saveDocuments, ScanDocument } from '../../components/document_scanner/functions';
import { createPdf } from 'react-native-images-to-pdf';
import RNFS from 'react-native-fs';
import UploadUserFileForm from '../../components/modals/forms/UploadUserFileForm';

export default () => {
  const [allScannedImages, setAllScannedImages] = useState<string[]>([]);
  const [fileToUpload, setFileToUpload] = useState<string[] | null>(null);
  const navigation = useNavigation();
  const [uploadUserFileFormVisible, setUploadUserFileFormVisible] = useState<boolean>(false);
  

  const scanDocument = async () => {
   
    await ScanDocument().then((newScannedImages) => {
      if (newScannedImages && newScannedImages.length > 0) {
        setAllScannedImages(prev => [...prev, ...newScannedImages]);
        // Alert.alert('Başarılı', `${newScannedImages.length} sayfa tarandı`)
      } else {
        Alert.alert('Belge Taranmadı', 'Lütfen tekrar deneyin')
      }

  }) 
}

  const clearAllDocuments = () => {
    setAllScannedImages([])
    Alert.alert('Temizlendi', 'Tüm belgeler temizlendi')
  }

  return (
    <View className="flex-1 bg-white p-4">
      {fileToUpload && (
        <UploadUserFileForm
          scannedImages={fileToUpload}
          visible={uploadUserFileFormVisible}
          onClose={() => setUploadUserFileFormVisible(false)}
        />
      )}
      {/* <Text className="text-2xl font-bold mb-4 mt-12">Taranan Belgeler</Text> */}
      

      <ScrollView className="flex-1">
        {allScannedImages.length > 0 ? (
          allScannedImages.map((image, index) => (
            <View key={index} className="mb-4">
              <Text className="text-sm text-gray-600 mb-2">
                Sayfa {index + 1}
              </Text>
              <Image
                source={{ uri: image }}
                style={{ width: '100%', height: 400, resizeMode: 'contain' }}
                className="bg-gray-100 rounded-lg"
              />
            </View>
          ))
        ) : (
          <View className="flex-1 justify-center items-center">
            <Text className="text-gray-500 text-center">
              Henüz belge taranmadı.{'\n'}
              Başlamak için "Belge Tara" düğmesine dokunun.
            </Text>
            <TouchableOpacity 
          onPress={scanDocument}
          className="bg-blue-500 px-6 py-3 rounded-lg mt-4"
        >
          <Text className="text-white text-center font-semibold">
            Belge Tara
          </Text>
        </TouchableOpacity>
          </View>
          
        )}
        <View className="flex-row gap-2 mb-4">
        

        {allScannedImages.length > 0 && (
          <>
            <TouchableOpacity 
              onPress={() => {
               
                    setFileToUpload(allScannedImages);
                    setUploadUserFileFormVisible(true);
                 
              }}
              className="bg-green-500 px-6 py-3 rounded-lg flex-1"
            >
              <Text className="text-white text-center font-semibold">
                Kaydet ({allScannedImages.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={clearAllDocuments}
              className="bg-red-500 px-6 py-3 rounded-lg"
            >
              <Text className="text-white text-center font-semibold">
                Temizle
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
      </ScrollView>
    </View>
  )
}