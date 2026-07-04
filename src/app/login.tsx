import React, { useState } from 'react'
import { View, Text, Alert, TouchableOpacity, ScrollView } from 'react-native'
import { useRouter } from 'expo-router'
import { LogIn } from 'lucide-react-native'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { useAuthStore } from '../stores/auth.store'
import { getApiErrorMessage } from '../utils/api-error'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function LoginScreen() {
  const router = useRouter()
  const login = useAuthStore((state) => state.login)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin')
      return
    }
    
    setLoading(true)
    try {
      await login({ email, password })
      Alert.alert('Thành công', 'Đăng nhập thành công')
      router.replace('/(tabs)')
    } catch (error) {
      Alert.alert('Đăng nhập thất bại', getApiErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}>
        <View className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 w-full max-w-md mx-auto">
          <Text className="text-2xl font-bold text-slate-800 mb-2 text-center">Đăng nhập</Text>
          <Text className="text-sm text-slate-500 mb-6 text-center">Tiếp tục đặt vé và quản lý các đơn hàng của bạn.</Text>
          
          <Input 
            label="Email" 
            keyboardType="email-address"
            autoCapitalize="none"
            value={email} 
            onChangeText={setEmail} 
          />
          
          <Input
            label="Mật khẩu"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          
          <Button 
            className="mt-4"
            onPress={handleSubmit} 
            disabled={loading} 
            icon={<LogIn size={20} color="white" />}
          >
            {loading ? 'Đang xử lý...' : 'Đăng nhập'}
          </Button>

          <View className="flex-row items-center justify-center mt-6">
            <Text className="text-slate-600">Chưa có tài khoản? </Text>
            <TouchableOpacity onPress={() => router.push('/register')}>
              <Text className="text-teal-600 font-bold">Đăng ký</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
