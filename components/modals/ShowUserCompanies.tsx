// import { useEffect, useState } from "react"
// import { getUserCompanies } from "../api/user";
// import { FlatList, Modal, Pressable, Text, TouchableOpacity, View } from "react-native";
// import { Company } from "../interface";


// export default () => {
//     const [companies, setCompanies] = useState<Company[]>([]);
//     useEffect(() => {
//        (
//         async () => {
//             const res = await getUserCompanies();
//             console.log("User companies in modal:", res);
//         }
//        )
//     }, [])



//      const renderItem = ({ item }: { item: Company }) => (
//             <TouchableOpacity
//                 onPress={() => console.log('selected', item)}
//                 className="bg-gray-100 rounded-xl p-4 mb-3"
//             >
//                 <Text className="text-base font-semibold text-gray-800">{item.company_name}</Text>
//             </TouchableOpacity>
//         );

//     return(
//             <Modal
//                    visible={true} 
//                    animationType="fade" // Fade looks better for partial modals
//                    transparent={true}
//                    onRequestClose={()=>{}}
//                >
//                    {/* 1. Backdrop: Dimmed background that closes on tap */}
//                    <Pressable 
//                        onPress={close}
//                        className="flex-1 bg-black/50 justify-end"
//                    >
//                        {/* 2. Modal Content: Stop propagation so clicks here don't close modal */}
//                        <Pressable 
//                            onPress={(e) => e.stopPropagation()} 
//                            className="bg-white rounded-t-3xl p-6"
//                            style={{ maxHeight: SCREEN_HEIGHT * 0.6 }} // Limits height to 60% of screen
//                        >
//                            {/* Handle bar for visual cue */}
//                            <View className="w-12 h-1 bg-gray-300 rounded-full self-center mb-4" />
       
//                            <View className="flex-row justify-between items-center mb-4">
//                                <Text className="text-xl font-bold text-gray-900">Companies</Text>
//                                <TouchableOpacity onPress={close} className="bg-gray-100 rounded-full p-2">
//                                    <Text className="text-gray-600 font-bold">✕</Text>
//                                </TouchableOpacity>
//                            </View>
       
//                            <FlatList
//                                data={companies}
//                                keyExtractor={(c) => String(c.company_id)}
//                                renderItem={renderItem}
//                                showsVerticalScrollIndicator={true}
//                                contentContainerStyle={{ paddingBottom: 20 }}
//                                ListEmptyComponent={
//                                    <Text className="text-center text-gray-500 mt-10">No companies found</Text>
//                                }
//                            />
//                        </Pressable>
//                    </Pressable>
//                </Modal>
//     )
// }