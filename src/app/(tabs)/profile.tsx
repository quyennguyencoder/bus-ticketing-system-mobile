import React, { useState } from 'react'
import { View, Text, ScrollView, Alert, TouchableOpacity } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Save, Key, LogOut, User } from 'lucide-react-native'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { userService } from '../../services/user.service'
import { useAuthStore } from '../../stores/auth.store'
import { getApiErrorMessage } from '../../utils/api-error'

export default function ProfileScreen() {
  const router = useRouter()
  const { user, accessToken, refreshToken, setAuth, logout } = useAuthStore()
  
  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    phoneNumber: user?.phoneNumber || '',
  })
  const [saving, setSaving] = useState(false)

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [changingPassword, setChangingPassword] = useState(false)
  const [showPasswordForm, setShowPasswordForm] = useState(false)

  if (!user) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 justify-center items-center p-6">
        <User size={64} color="#cbd5e1" className="mb-4" />
        <Text className="text-xl font-bold text-slate-800 mb-2">Chưa đăng nhập</Text>
        <Text className="text-slate-500 text-center mb-6">Vui lòng đăng nhập để xem thông tin tài khoản.</Text>
        <Button onPress={() => router.push('/login')} className="w-full">
          Đăng nhập ngay
        </Button>
      </SafeAreaView>
    )
  }

  const handleUpdateProfile = async () => {
    if (!accessToken || !refreshToken) return
    setSaving(true)
    try {
      const response = await userService.updateUserProfile(user.id, form)
      if (!response.data) throw new Error(response.message || 'Không cập nhật được hồ sơ')
      setAuth({ accessToken, refreshToken, user: response.data })
      Alert.alert('Thành công', 'Đã cập nhật hồ sơ')
    } catch (error) {
      Alert.alert('Lỗi', getApiErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  const handleChangePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      Alert.alert('Lỗi', 'Mật khẩu xác nhận không khớp!')
      return
    }
    setChangingPassword(true)
    try {
      await userService.changePassword(user.id, passwordForm)
      Alert.alert('Thành công', 'Đã đổi mật khẩu thành công')
      setPasswordForm({ oldPassword: '', newPassword: '', confirmPassword: '' })
      setShowPasswordForm(false)
    } catch (error) {
      Alert.alert('Lỗi', getApiErrorMessage(error))
    } finally {
      setChangingPassword(false)
    }
  }

  const handleLogout = () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn có chắc chắn muốn đăng xuất?',
      [
        { text: 'Hủy', style: 'cancel' },
        { 
          text: 'Đăng xuất', 
          style: 'destructive',
          onPress: () => {
            logout()
            router.replace('/login')
          }
        }
      ]
    )
  }

  const avatarLetter = user.fullName?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || 'U'
  const avatarUrl = user.avatar ? (user.avatar.startsWith('http') ? user.avatar : `http://localhost:8080/api/v1/files/${user.avatar}`) : null

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Profile Header */}
        <View className="flex-row items-center mb-8">
          <View className="w-20 h-20 rounded-full bg-blue-100 border-2 border-blue-200 items-center justify-center mr-4 overflow-hidden">
            <Text className="text-3xl font-bold text-blue-700">{avatarLetter}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Hồ sơ</Text>
            <Text className="text-2xl font-bold text-slate-800 mb-1">{user.fullName || 'Người dùng'}</Text>
            <Text className="text-sm text-slate-500">{user.email}</Text>
          </View>
        </View>

        {/* Profile Info Form */}
        <View className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 mb-6">
          <Text className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">
            Thông tin cá nhân
          </Text>
          <Input 
            label="Họ tên" 
            value={form.fullName} 
            onChangeText={(text) => setForm({ ...form, fullName: text })} 
          />
          <Input
            label="Số điện thoại"
            keyboardType="phone-pad"
            value={form.phoneNumber}
            onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
          />
          <Button 
            onPress={handleUpdateProfile} 
            disabled={saving} 
            icon={<Save size={20} color="white" />}
            className="mt-2 bg-teal-700"
          >
            {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </Button>
        </View>

        {/* Password Form */}
        {!showPasswordForm ? (
          <TouchableOpacity 
            onPress={() => setShowPasswordForm(true)}
            className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 flex-row items-center justify-center"
          >
            <Key size={18} color="#2563eb" className="mr-2" />
            <Text className="font-semibold text-blue-600">Đổi mật khẩu</Text>
          </TouchableOpacity>
        ) : (
          <View className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 mb-6">
            <View className="flex-row justify-between items-center mb-4 border-b border-slate-100 pb-2">
              <Text className="text-lg font-bold text-slate-800">Đổi mật khẩu</Text>
              <TouchableOpacity onPress={() => setShowPasswordForm(false)}>
                <Text className="text-sm text-slate-500 underline">Hủy</Text>
              </TouchableOpacity>
            </View>
            <Input
              label="Mật khẩu hiện tại"
              secureTextEntry
              value={passwordForm.oldPassword}
              onChangeText={(text) => setPasswordForm({ ...passwordForm, oldPassword: text })}
            />
            <Input
              label="Mật khẩu mới"
              secureTextEntry
              value={passwordForm.newPassword}
              onChangeText={(text) => setPasswordForm({ ...passwordForm, newPassword: text })}
            />
            <Input
              label="Xác nhận mật khẩu mới"
              secureTextEntry
              value={passwordForm.confirmPassword}
              onChangeText={(text) => setPasswordForm({ ...passwordForm, confirmPassword: text })}
            />
            <Button 
              onPress={handleChangePassword} 
              disabled={changingPassword} 
              icon={<Key size={20} color="white" />}
              className="mt-2 bg-blue-600"
            >
              {changingPassword ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}
            </Button>
          </View>
        )}

        {/* Logout Button */}
        <TouchableOpacity 
          onPress={handleLogout}
          className="bg-rose-50 p-4 rounded-xl border border-rose-200 mb-8 flex-row items-center justify-center"
        >
          <LogOut size={18} color="#e11d48" className="mr-2" />
          <Text className="font-bold text-rose-600">Đăng xuất</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}
