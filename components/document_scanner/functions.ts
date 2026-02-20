import { Alert, PermissionsAndroid, Platform } from "react-native";
import DocumentScanner from 'react-native-document-scanner-plugin'
import { createPdf } from 'react-native-images-to-pdf';
import RNFS from 'react-native-fs';
import { useState } from "react";

const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Kamera İzni',
            message: 'Bu uygulama belge taramak için kamera erişimine ihtiyaç duyuyor.',
            buttonNeutral: 'Daha Sonra Sor',
            buttonNegative: 'İptal',
            buttonPositive: 'Tamam',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true; // iOS handles permissions differently
  };




export const ScanDocument = async ()=>{
     try {
          // Request camera permission first
          const hasPermission = await requestCameraPermission();
          if (!hasPermission) {
            Alert.alert('İzin Reddedildi', 'Belge taramak için kamera izni gereklidir');
            return;
          }
    
          // start the document scanner with multiple page support
          const { scannedImages } = await DocumentScanner.scanDocument({
            maxNumDocuments: 10, // Allow up to 10 pages to be scanned
          })
        
          if(!scannedImages || scannedImages.length === 0) {
            // no images were scanned
            Alert.alert('Belge Taranmadı', 'Lütfen tekrar deneyin')
            return
          }
          
          // Add newly scanned images to existing ones
          return scannedImages
        //   Alert.alert('Başarılı', `${scannedImages.length} sayfa tarandı`)
        } catch (error) {
          console.error('Scanning error:', error)
          Alert.alert('Hata', 'Belge tarama başarısız oldu')
        }
}


export  const saveDocuments = async (allScannedImages: string[]) => {
  if (allScannedImages.length === 0) {
    Alert.alert('Hata', 'Taranmış görüntü bulunamadı.');
    return;
  }

  try {
    // Ensure cache directory exists
    const cacheDir = RNFS.CachesDirectoryPath;
    const dirExists = await RNFS.exists(cacheDir);
    
    if (!dirExists) {
      await RNFS.mkdir(cacheDir);
      console.log('Cache directory created:', cacheDir);
    }

    const outputFileName = `temp_scan_${Date.now()}.pdf`;
    const outputPath = `${cacheDir}/${outputFileName}`;

    // console.log('Output path:', outputPath);
    // console.log('Scanned images:', allScannedImages);

    // Verify all image files exist before creating PDF
    for (let i = 0; i < allScannedImages.length; i++) {
      const cleanPath = allScannedImages[i].replace('file://', '');
      const exists = await RNFS.exists(cleanPath);
      if (!exists) {
        throw new Error(`Image ${i + 1} not found at: ${cleanPath}`);
      }
    //   console.log(`Image ${i + 1} verified:`, cleanPath);
    }

    const options = {
      pages: allScannedImages.map(imageUri => ({ 
        imagePath: imageUri.replace('file://', '') 
      })),
      outputPath: outputPath, 
    };

    // 1. PDF oluştur
    const pdfPath = await createPdf(options);
    // console.log('PDF created successfully at:', pdfPath);

    // Verify PDF was created
    const pdfExists = await RNFS.exists(pdfPath);
    if (!pdfExists) {
      throw new Error('PDF was not created at expected path');
    }

    // 2. Form için dosya objesini hazırla
    const uploadFile = {
      uri: Platform.OS === 'android' ? `file://${pdfPath}` : pdfPath,
      type: 'application/pdf',
      name: outputFileName,
    };
    
    return uploadFile;

  } catch (error: any) {
    console.error('PDF Hatası:', error);
    Alert.alert('Hata', `PDF oluşturulamadı: ${error.message || error}`);
  }
};
