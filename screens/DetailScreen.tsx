import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const DetailScreen = ({route, navigation}:any) => {
  const { product } = route.params;

  return (
    <ScrollView className='flex-1 bg-gray-50'> 
        {/* Header และปุ่ม Back */}
        <View className='absolute top-0 left-0 right-0 z-10'>
            <TouchableOpacity 
                onPress={() => navigation.goBack()}
                className='p-4 mt-8 ml-4 bg-white/70 rounded-full w-10 h-10 justify-center items-center shadow-lg'
            >
                {/*  */}
            </TouchableOpacity>
        </View>

        {/* รูปภาพสินค้า */}
        <View className='bg-white shadow-md'>
            <Image 
                className='w-full h-80' 
                source={{uri: product.image}} 
                resizeMode='cover'
            />
        </View>

        {/* รายละเอียดสินค้า */}
        <View className='p-6'>
            {/* หมวดหมู่ */}
            <View className='bg-blue-100 rounded-full px-4 py-2 self-start mb-3'>
                <Text className='text-blue-700 font-bold text-sm'>{product.category}</Text>
            </View>

            {/* ชื่อสินค้า */}
            <Text className='text-4xl font-extrabold text-gray-800 mb-2'>
                {product.name}
            </Text>

            {/* ราคา */}
            <Text className='text-3xl font-bold text-blue-600 mb-4'>
                ฿{product.price.toLocaleString()}
            </Text>

            <View className='h-[1px] bg-gray-200 my-4'></View>

            {/* คำอธิบายสินค้า */}
            <Text className='text-xl font-semibold text-gray-800 mb-2'>
                รายละเอียด
            </Text>
            <Text className='text-base text-gray-600 leading-relaxed mb-6'>
                {product.description}
            </Text>

            <View className='h-[1px] bg-gray-200 my-4'></View>

            {/* ฟีเจอร์เด่น */}
            <Text className='text-xl font-semibold text-gray-800 mb-3'>
                คุณสมบัติเด่น
            </Text>
            <View className='mb-6'>
                {product.features && product.features.map((feature: string, index: number) => (
                    <View key={index} className='flex-row items-center mb-2'>
                        <Text className='text-blue-500 mr-2'>•</Text>
                        <Text className='text-base text-gray-700'>{feature}</Text>
                    </View>
                ))}
            </View>

            <View className='h-[1px] bg-gray-200 my-4'></View>

            {/* สถานะคงเหลือ */}
            <View className='flex-row justify-between items-center bg-green-50/50 p-4 rounded-xl border border-green-200'>
                <Text className='text-lg font-bold text-green-800'>
                    สถานะสินค้า
                </Text>
                <Text className='text-xl font-extrabold text-green-600'>
                    {product.stock > 0 ? `คงเหลือ ${product.stock} ชิ้น` : 'สินค้าหมด'}
                </Text>
            </View>
        </View>

        {/* แถบ Action ด้านล่าง (ตัวอย่าง) */}
        <View className='p-6 border-t border-gray-200 bg-white'>
            <TouchableOpacity className='bg-blue-600 rounded-xl p-4 items-center shadow-lg'>
                <Text className='text-white text-lg font-bold'>
                    เพิ่มลงในตะกร้า
                </Text>
            </TouchableOpacity>
        </View>
    </ScrollView>
  )
}

export default DetailScreen