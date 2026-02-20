import React, { useEffect, useState } from "react";
import { GetUserCategories } from "../api/user";
import { Category } from "../interface";
import {
    Modal,
    Text,
    TouchableOpacity,
    View,
    FlatList,
    Pressable,
    Dimensions
} from "react-native";

const SCREEN_HEIGHT = Dimensions.get('window').height;

export default ({ visible = true, onClose }: { visible?: boolean; onClose?: () => void }) => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isVisible, setIsVisible] = useState<boolean>(visible);

    useEffect(() => setIsVisible(visible), [visible]);

    useEffect(() => {
        (async () => {
            const res = await GetUserCategories();
            setCategories(res?.categories || []);
        })();
    }, []);

    const close = () => {
        setIsVisible(false);
        onClose && onClose();
    };

    const renderItem = ({ item }: { item: Category }) => (
        <TouchableOpacity
            onPress={() => console.log('selected', item)}
            className="bg-gray-100 rounded-xl p-4 mb-3"
        >
            <Text className="text-base font-semibold text-gray-800">{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <Modal 
            visible={isVisible} 
            animationType="fade" // Fade looks better for partial modals
            transparent={true}
            onRequestClose={close}
        >
            {/* 1. Backdrop: Dimmed background that closes on tap */}
            <Pressable 
                onPress={close}
                className="flex-1 bg-black/50 justify-end"
            >
                {/* 2. Modal Content: Stop propagation so clicks here don't close modal */}
                <Pressable 
                    onPress={(e) => e.stopPropagation()} 
                    className="bg-white rounded-t-3xl p-6"
                    style={{ maxHeight: SCREEN_HEIGHT * 0.6 }} // Limits height to 60% of screen
                >
                    {/* Handle bar for visual cue */}
                    <View className="w-12 h-1 bg-gray-300 rounded-full self-center mb-4" />

                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-xl font-bold text-gray-900">Categories</Text>
                        <TouchableOpacity onPress={close} className="bg-gray-100 rounded-full p-2">
                            <Text className="text-gray-600 font-bold">✕</Text>
                        </TouchableOpacity>
                    </View>

                    <FlatList
                        data={categories}
                        keyExtractor={(c) => String(c.id)}
                        renderItem={renderItem}
                        showsVerticalScrollIndicator={true}
                        contentContainerStyle={{ paddingBottom: 20 }}
                        ListEmptyComponent={
                            <Text className="text-center text-gray-500 mt-10">No categories found</Text>
                        }
                    />
                </Pressable>
            </Pressable>
        </Modal>
    );
};