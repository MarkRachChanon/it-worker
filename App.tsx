import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import '../globals.css';

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <StatusBar style="dark" />
      
      <ScrollView className="flex-1 px-6">
        {/* Header Section */}
        <View className="flex-row justify-between items-center mt-8 mb-6">
          <View>
            <Text className="text-slate-500 text-lg font-medium">สวัสดีตอนเช้า 👋</Text>
            <Text className="text-slate-900 text-3xl font-bold">IT-Worker</Text>
          </View>
          <TouchableOpacity className="bg-blue-600 p-3 rounded-full shadow-lg">
            <MaterialCommunityIcons name="account" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Status Card */}
        <View className="bg-blue-600 p-6 rounded-3xl shadow-xl mb-8">
          <Text className="text-blue-100 text-sm font-semibold uppercase">งานวันนี้</Text>
          <Text className="text-white text-4xl font-bold mt-1">4 งานค้าง</Text>
          <View className="flex-row mt-4 items-center">
            <MaterialCommunityIcons name="clock-outline" size={18} color="#dbeafe" />
            <Text className="text-blue-100 ml-2">อัปเดตล่าสุด: 09:30 น.</Text>
          </View>
        </View>

        {/* Menu Grid */}
        <Text className="text-slate-900 text-xl font-bold mb-4">บริการแนะนำ</Text>
        <View className="flex-row flex-wrap justify-between">
          <ServiceCard title="แจ้งซ่อม" icon="tools" color="bg-orange-100" iconColor="#f97316" />
          <ServiceCard title="เช็คสถานะ" icon="clipboard-list" color="bg-emerald-100" iconColor="#10b981" />
          <ServiceCard title="เบิกอุปกรณ์" icon="laptop" color="bg-purple-100" iconColor="#a855f7" />
          <ServiceCard title="ช่วยเหลือ" icon="help-circle" color="bg-sky-100" iconColor="#0ea5e9" />
        </View>

        {/* Recent Activity Section */}
        <View className="mt-8 mb-10">
          <Text className="text-slate-900 text-xl font-bold mb-4">กิจกรรมล่าสุด</Text>
          <View className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex-row items-center mb-3">
            <View className="bg-blue-100 p-3 rounded-xl">
              <MaterialCommunityIcons name="check-circle" size={20} color="#2563eb" />
            </View>
            <View className="ml-4">
              <Text className="text-slate-900 font-bold">ซ่อมบำรุง PC-001 สำเร็จ</Text>
              <Text className="text-slate-500 text-xs">เมื่อ 10 นาทีที่แล้ว</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ServiceCard({ title, icon, color, iconColor }: any) {
  return (
    <TouchableOpacity className={`${color} w-[47%] p-6 rounded-3xl mb-4 items-center shadow-sm`}>
      <MaterialCommunityIcons name={icon} size={32} color={iconColor} />
      <Text className="text-slate-800 font-bold mt-3 text-lg">{title}</Text>
    </TouchableOpacity>
  );
}