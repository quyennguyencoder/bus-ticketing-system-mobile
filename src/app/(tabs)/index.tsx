import React, { useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import { useRouter } from 'expo-router'
import { Search, MapPin, CalendarDays, BusFront, ShieldCheck, Clock, Ticket } from 'lucide-react-native'
import { Select } from '../../components/ui/Select'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import provincesData from '../../constants/provinces.json'
import { useAuthStore } from '../../stores/auth.store'
import { SafeAreaView } from 'react-native-safe-area-context'

const provinceOptions = provincesData.map(p => ({ label: p.name, value: p.code }))
const today = "2026-06-01"

export default function HomeScreen() {
  const router = useRouter()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  
  const [form, setForm] = useState({
    provinceFromCode: '30',
    provinceToCode: '43',
    departureDate: today,
  })

  const handleSearch = () => {
    router.push({
      pathname: '/search',
      params: {
        from: form.provinceFromCode,
        to: form.provinceToCode,
        date: form.departureDate,
      }
    })
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View className="bg-teal-700 px-6 pt-10 pb-20 rounded-b-[40px] relative overflow-hidden">
          <View className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full" />
          <View className="absolute -left-10 top-20 w-32 h-32 bg-white/10 rounded-full" />
          
          <Text className="text-teal-100 font-bold uppercase tracking-widest text-xs mb-2">BusTicket App</Text>
          <Text className="text-white text-3xl font-extrabold mb-2">Xin chào,</Text>
          <Text className="text-teal-50 text-base leading-6 mb-4">
            Đặt vé xe khách trực tuyến nhanh chóng, an toàn và tiện lợi.
          </Text>
        </View>

        {/* Search Card (Overlapping header) */}
        <View className="px-5 -mt-16">
          <View className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
            <View className="flex-row items-center border-b border-slate-100 pb-3 mb-4">
              <BusFront size={20} color="#0f766e" />
              <Text className="text-lg font-bold text-slate-800 ml-2">Tìm chuyến xe</Text>
            </View>

            <View className="mb-4">
              <View className="flex-row items-center mb-1">
                <MapPin size={14} color="#64748b" className="mr-1" />
                <Text className="text-xs font-semibold text-slate-500">ĐIỂM XUẤT PHÁT</Text>
              </View>
              <Select
                label=""
                value={form.provinceFromCode}
                onChange={(val) => setForm({ ...form, provinceFromCode: val })}
                options={provinceOptions}
                className="mb-0"
              />
            </View>

            <View className="mb-4 border-t border-slate-100 pt-4">
              <View className="flex-row items-center mb-1">
                <MapPin size={14} color="#64748b" className="mr-1" />
                <Text className="text-xs font-semibold text-slate-500">ĐIỂM ĐẾN</Text>
              </View>
              <Select
                label=""
                value={form.provinceToCode}
                onChange={(val) => setForm({ ...form, provinceToCode: val })}
                options={provinceOptions}
                className="mb-0"
              />
            </View>

            <View className="mb-6 border-t border-slate-100 pt-4">
              <View className="flex-row items-center mb-1">
                <CalendarDays size={14} color="#64748b" className="mr-1" />
                <Text className="text-xs font-semibold text-slate-500">NGÀY ĐI</Text>
              </View>
              <Input
                label=""
                value={form.departureDate}
                onChangeText={(text) => setForm({ ...form, departureDate: text })}
                className="mb-0"
              />
            </View>

            <Button 
              onPress={handleSearch} 
              icon={<Search size={20} color="white" />}
              className="py-4 rounded-xl shadow-md bg-teal-600"
            >
              Tìm chuyến ngay
            </Button>
          </View>
        </View>

        {!isAuthenticated && (
          <View className="px-5 mt-6">
            <TouchableOpacity 
              onPress={() => router.push('/login')}
              className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex-row items-center"
            >
              <View className="bg-blue-100 p-2 rounded-full mr-3">
                <Ticket size={20} color="#2563eb" />
              </View>
              <View className="flex-1">
                <Text className="text-blue-900 font-bold">Đăng nhập để đặt vé</Text>
                <Text className="text-blue-700 text-xs">Quản lý chuyến đi dễ dàng hơn</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* Features Section */}
        <View className="px-5 mt-8">
          <Text className="text-lg font-bold text-slate-800 mb-4">Vì sao chọn chúng tôi?</Text>
          
          <View className="flex-row justify-between mb-4">
            <View className="bg-white p-4 rounded-2xl flex-1 mr-2 items-center border border-slate-100 shadow-sm">
              <View className="w-12 h-12 bg-emerald-50 rounded-full items-center justify-center mb-3">
                <ShieldCheck size={24} color="#059669" />
              </View>
              <Text className="font-bold text-slate-800 mb-1 text-center text-sm">An toàn</Text>
              <Text className="text-xs text-slate-500 text-center">Bảo mật giao dịch tuyệt đối</Text>
            </View>
            
            <View className="bg-white p-4 rounded-2xl flex-1 ml-2 items-center border border-slate-100 shadow-sm">
              <View className="w-12 h-12 bg-blue-50 rounded-full items-center justify-center mb-3">
                <Clock size={24} color="#2563eb" />
              </View>
              <Text className="font-bold text-slate-800 mb-1 text-center text-sm">Đúng giờ</Text>
              <Text className="text-xs text-slate-500 text-center">Khởi hành đúng lịch trình</Text>
            </View>
          </View>
          
          <View className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex-row items-center">
            <View className="w-12 h-12 bg-violet-50 rounded-full items-center justify-center mr-4">
              <BusFront size={24} color="#7c3aed" />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-slate-800 mb-1 text-sm">200+ chuyến xe mỗi ngày</Text>
              <Text className="text-xs text-slate-500">Đa dạng lựa chọn cho mọi hành trình của bạn.</Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}
