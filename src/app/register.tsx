import React, { useState } from 'react'
import { View, Text, Alert, TouchableOpacity, ScrollView } from 'react-native'
import { useRouter } from 'expo-router'
import { UserPlus } from 'lucide-react-native'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { useAuthStore } from '../stores/auth.store'
import { getApiErrorMessage } from '../utils/api-error'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function RegisterScreen() {
  const router = useRouter()
  const register = useAuthStore((state) => state.register)
  
  const [form, setForm] = useState({ fullName: '', email: '', phoneNumber: '', password: '', confirmPassword: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!form.fullName || !form.email || !form.phoneNumber || !form.password || !form.confirmPassword) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin')
      return
    }

    if (form.password !== form.confirmPassword) {
      Alert.alert('Lỗi', 'Mật khẩu không khớp')
      return
    }

    setLoading(true)
    try {
      await register(form)
      Alert.alert('Thành công', 'Đăng ký thành công')
      router.replace('/(tabs)')
    } catch (error) {
      Alert.alert('Đăng ký thất bại', getApiErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}>
        <View className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 w-full max-w-md mx-auto">
          <Text className="text-2xl font-bold text-slate-800 mb-2 text-center">Tạo tài khoản</Text>
          <Text className="text-sm text-slate-500 mb-6 text-center">Lưu thông tin hành khách và theo dõi lịch sử đặt vé.</Text>
          
          <Input 
            label="Họ tên" 
            value={form.fullName} 
            onChangeText={(text) => setForm({ ...form, fullName: text })} 
          />
          
          <Input 
            label="Email" 
            keyboardType="email-address"
            autoCapitalize="none"
            value={form.email} 
            onChangeText={(text) => setForm({ ...form, email: text })} 
          />
          
          <Input
            label="Số điện thoại"
            keyboardType="phone-pad"
            value={form.phoneNumber}
            onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
          />
          
          <Input
            label="Mật khẩu"
            secureTextEntry
            value={form.password}
            onChangeText={(text) => setForm({ ...form, password: text })}
          />
          
          <Input
            label="Nhập lại mật khẩu"
            secureTextEntry
            value={form.confirmPassword}
            onChangeText={(text) => setForm({ ...form, confirmPassword: text })}
          />
          
          <Button 
            className="mt-4"
            onPress={handleSubmit} 
            disabled={loading} 
            icon={<UserPlus size={20} color="white" />}
          >
            {loading ? 'Đang xử lý...' : 'Đăng ký'}
          </Button>

          <View className="flex-row items-center justify-center mt-6">
            <Text className="text-slate-600">Đã có tài khoản? </Text>
            <TouchableOpacity onPress={() => router.replace('/login')}>
              <Text className="text-teal-600 font-bold">Đăng nhập</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
