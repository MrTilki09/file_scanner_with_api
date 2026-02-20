import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    ActivityIndicator,
    Alert,
    Modal
} from 'react-native';
import { Category, Company } from '../../interface';
import { GetUserCategories, getUserCompanies, UploadFile } from '../../api/user';
import DatePicker from 'react-native-date-picker';
import { Picker } from '@react-native-picker/picker';
import { saveDocuments } from '../../document_scanner/functions';


export default ({ visible, scannedImages, onClose }: { visible: boolean, scannedImages: string[] | null, onClose: () => void }) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<{ companies: Company[], categories: Category[] }>({
        companies: [],
        categories: []
    });
    const pickerRef = useRef<Picker<string>>(null);

    // Seçilen Değerler
    const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
    const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
    const [title, setTitle] = useState('');
    const [expiryDate, setExpiryDate] = useState(new Date());
    const [open, setOpen] = useState(false)
    const [selectedMonthsToAdd, setSelectedMonthsToAdd] = useState<number | null>(null);
    useEffect(() => {
        (async () => {
            setData({
                // Laravel'den gelen veriye göre burayı eşleştirin
                companies: await getUserCompanies().then(res => res.companies || []),
                categories: await GetUserCategories().then(res => res.categories || [])
            });

        })();
    }, []);

    const handleFinalUpload = async () => {
        if (!selectedCompanyId || !selectedCategoryId || !title) {
            Alert.alert("Hata", "Lütfen firma, kategori ve başlık alanlarını doldurun.");
            console.log('Validation failed:', {
                selectedCompanyId,
                selectedCategoryId,
                title
            });
            return;
        }

        if(!scannedImages) {
            Alert.alert("Hata", "Taranmış görsel bulunamadı.");
            return;
        }

        setLoading(true);

        const file = await saveDocuments(scannedImages)


        const formData = new FormData();
        formData.append('file', file); // Dışarıdan gelen dosya objesi
        formData.append('company_id', selectedCompanyId);
        formData.append('category_id', selectedCategoryId);
        formData.append('title', title);
        // Format date as YYYY-MM-DD string
        const formattedDate = expiryDate.toISOString().split('T')[0];
        formData.append('expirydate', formattedDate);

        console.log('FormData contents:', {
            company_id: selectedCompanyId,
            category_id: selectedCategoryId,
            title: title,
            expirydate: formattedDate,
            file: file
        });

        try {
            const result = await UploadFile(formData);
            console.log('Upload result:', result);
            Alert.alert("Başarılı", "Kayıt tamamlandı.");
            onClose();
        } catch (e: any) {
            console.error('Upload error details:', e);
            Alert.alert("Hata", `Yükleme başarısız oldu: ${e.message || e}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal visible={visible} animationType="fade" transparent={true} onRequestClose={onClose}>
            <View className="flex-1 justify-center items-center bg-black/40">
                <View style={{ width: '92%', maxHeight: '85%' }} className="bg-white rounded-2xl overflow-hidden">
                    <ScrollView contentContainerStyle={{ padding: 20 }}>
                        <Text className="text-xl font-extrabold text-gray-800 mb-6 text-center">Dosya Detayları</Text>

                        {/* 1. Şirket Seçimi */}
                        <Text className="text-sm font-bold text-gray-500 mb-2 uppercase">Firma Seçin</Text>
                        <View className="flex-row flex-wrap mb-5">
                            <Picker
                                selectedValue={selectedCompanyId}
                                onValueChange={(itemValue) => setSelectedCompanyId(itemValue)}
                                style={{ height: 50, width: '100%' }}
                                dropdownIconColor="#000000"
                            >
                                <Picker.Item color='#000000' label="Firma Seçin" value={null} />
                                {
                                    data.companies.map((c) => (
                                        <Picker.Item color='#000000' key={c.id} label={c.company_name} value={String(c.company_id)} />
                                    ))
                                }
                            </Picker>
                            {/* {data.companies.map((c) => (
                                <TouchableOpacity
                                    key={c.id}
                                    onPress={() => setSelectedCompanyId(String(c.company_id))}
                                    className={`mr-2 mb-2 px-4 py-2 rounded-full border ${selectedCompanyId === String(c.company_id) ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-300'
                                        }`}
                                >
                                    <Text className={selectedCompanyId === String(c.company_id) ? 'text-white' : 'text-gray-700'}>
                                        {c.company_name}
                                    </Text>
                                </TouchableOpacity>
                            ))} */}
                        </View>

                        {/* 2. Kategori Seçimi */}
                        <Text className="text-sm font-bold text-gray-500 mb-2 uppercase">Kategori Seçin</Text>
                        <View className="flex-row flex-wrap mb-5">
                            <Picker
                                selectedValue={selectedCategoryId}
                                onValueChange={(itemValue) => setSelectedCategoryId(itemValue)}
                                style={{ height: 50, width: '100%' }}
                                dropdownIconColor="#000000"
                            >
                                <Picker.Item color='#000000' label="Kategori Seçin" value={null} />
                                {
                                    data.categories.map((cat) => (
                                        <Picker.Item color='#000000' key={cat.id} label={cat.name} value={String(cat.id)} />
                                    ))
                                }
                            </Picker>
                            {/* {data.categories.map((cat) => (
                                <TouchableOpacity
                                    key={cat.id}
                                    onPress={() => setSelectedCategoryId(String(cat.id))}
                                    className={`mr-2 mb-2 px-4 py-2 rounded-lg border ${selectedCategoryId === String(cat.id) ? 'bg-green-600 border-green-600' : 'bg-gray-100 border-transparent'
                                        }`}
                                >
                                    <Text className={selectedCategoryId === String(cat.id) ? 'text-white font-bold' : 'text-gray-600'}>
                                        {cat.name}
                                    </Text>
                                </TouchableOpacity>
                            ))} */}
                        </View>

                        {/* 3. Metin Alanları */}
                        <View className="space-y-4">
                            <View>
                                <Text className="text-sm font-bold text-gray-500 mb-1">DOSYA BAŞLIĞI</Text>
                                <TextInput
                                    value={title}
                                    onChangeText={setTitle}
                                    placeholder="Örn: Personel Sözleşmesi"
                                    placeholderTextColor="#888888"
                                    className="bg-gray-50 p-4 rounded-xl border border-gray-200"
                                />
                            </View>

                            <View>
                                <Text className="text-sm font-bold text-gray-500 mb-1">SON GEÇERLİLİK TARİHİ</Text>
                                <TouchableOpacity onPress={() => setOpen(true)} className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                                    <Text>{expiryDate.toDateString()}</Text>
                                </TouchableOpacity>
                                <DatePicker
                                    mode='date'
                                    modal
                                    open={open}
                                    date={expiryDate}
                                    onConfirm={(date) => {
                                        setOpen(false)
                                        setExpiryDate(date)
                                    }}
                                    onCancel={() => {
                                        setOpen(false)
                                    }}
                                />
                                {/* buttons for +1 +3 +6 and +12 months */}
                                <View className="flex-row gap-2 mt-2">
                                    {[1, 3, 6, 12].map((months) => (
                                        <TouchableOpacity
                                            key={months}
                                            onPress={() => {
                                                const newDate = new Date();
                                                newDate.setMonth(newDate.getMonth() + months);
                                                setSelectedMonthsToAdd(months);
                                                setExpiryDate(newDate);
                                            }}
                                            className={`${selectedMonthsToAdd === months ? 'bg-main' : 'bg-blue-100'} px-3 py-1 rounded-full`}
                                        >
                                            <Text className="text-blue-800 text-xs">+{months} Ay</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>
                        </View>

                        {/* Seçilen Dosya Özeti */}
                        {/* <View className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                            <Text className="text-blue-800 text-xs font-bold uppercase">Yüklenecek Dosya:</Text>
                            <Text className="text-blue-900" numberOfLines={1}>{File?.name || 'Dosya seçilmedi'}</Text>
                        </View> */}

                        {/* Kaydet Butonu */}
                        <TouchableOpacity
                            onPress={handleFinalUpload}
                            disabled={loading}
className={`mt-8 h-12 px-2 rounded-full shadow-lg ${loading ? 'bg-gray-400' : 'bg-main'} w-[120px] items-center justify-center self-center`}                        >
                            {loading ? (
                                <ActivityIndicator color="white" />
                            ) : (
                                <Text className="text-white text-center font-bold text-lg">Gönder</Text>
                            )}
                        </TouchableOpacity>

                        <TouchableOpacity onPress={onClose} className="my-6">
                            <Text className="text-center text-gray-400 font-medium">Vazgeç</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};