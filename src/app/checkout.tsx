import React, { useEffect, useState } from 'react'
import { View, Text, ScrollView, Alert, Linking } from 'react-native'
import { useRouter } from 'expo-router'
import { CreditCard, Calendar, Clock, MapPin } from 'lucide-react-native'
import { BookingStepper } from '../components/booking/BookingStepper'
import { BookingSummary } from '../components/booking/BookingSummary'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { orderService } from '../services/order.service'
import { useAuthStore } from '../stores/auth.store'
import { useBookingStore } from '../stores/booking.store'
import { PaymentMethod } from '../types/enums'
import { getApiErrorMessage } from '../utils/api-error'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function CheckoutScreen() {
  const router = useRouter()
  const user = useAuthStore((state) => state.user)
  
  const {
    selectedTrip,
    selectedSeats,
    pickupStop,
    dropoffStop,
    passengerInfo,
    holdExpiresAt,
    setPassengerInfo,
    clearBooking,
  } = useBookingStore()
  
  const [submitting, setSubmitting] = useState(false)

  const paymentOptions = [
    { label: 'VNPAY', value: PaymentMethod.VNPAY },
    { label: 'Tiền mặt tại bến', value: PaymentMethod.CASH },
  ]

  useEffect(() => {
    if (!selectedTrip || !selectedSeats.length || !pickupStop || !dropoffStop) {
      router.replace('/search')
      return
    }
    if (user) {
      setPassengerInfo({
        fullName: passengerInfo.fullName || user.fullName,
        email: passengerInfo.email || user.email,
        phoneNumber: passengerInfo.phoneNumber || user.phoneNumber,
      })
    }
  }, [user, selectedTrip, selectedSeats.length, pickupStop, dropoffStop])

  const handleSubmit = async () => {
    if (!selectedTrip || !pickupStop || !dropoffStop) return

    if (!passengerInfo.fullName || !passengerInfo.email || !passengerInfo.phoneNumber) {
      Alert.alert('Lỗi', 'Vui lòng điền đầy đủ thông tin hành khách')
      return
    }

    setSubmitting(true)
    try {
      const response = await orderService.createOrder({
        tripId: selectedTrip.id,
        seatIds: selectedSeats.map((seat) => seat.id),
        fullName: passengerInfo.fullName,
        email: passengerInfo.email,
        phoneNumber: passengerInfo.phoneNumber,
        pickUpRouteStopId: pickupStop.id,
        dropOffRouteStopId: dropoffStop.id,
        paymentMethod: passengerInfo.paymentMethod,
      })

      if (!response.data) throw new Error(response.message || 'Không tạo được đơn hàng')
      
      if (response.data.paymentMethod === PaymentMethod.VNPAY && response.data.paymentUrl) {
        // Open VNPAY payment URL in browser
        Linking.openURL(response.data.paymentUrl)
        clearBooking()
        router.replace('/(tabs)/receipt') // Assuming we have a receipt/orders tab
        return
      }

      Alert.alert('Thành công', 'Tạo đơn hàng thành công')
      clearBooking()
      router.replace('/(tabs)')
    } catch (error) {
      Alert.alert('Lỗi', getApiErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  const formatTime = (timeStr: string) => {
    try {
      const date = new Date(timeStr)
      return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    } catch {
      return ''
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View className="mb-6">
          <BookingStepper currentStep={3} />
        </View>

        <View className="mb-6">
          <Text className="text-sm font-semibold text-teal-600 mb-1 uppercase tracking-wider">Thanh toán</Text>
          <Text className="text-2xl font-bold text-slate-800">Hoàn tất thông tin đặt vé</Text>
        </View>

        {holdExpiresAt && (
          <View className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex-row items-center justify-center mb-6">
            <Clock size={16} color="#d97706" className="mr-2" />
            <Text className="text-amber-800 font-medium">
              Hạn giữ ghế: {new Date(holdExpiresAt).toLocaleTimeString('vi-VN')}
            </Text>
          </View>
        )}

        <BookingSummary trip={selectedTrip} seats={selectedSeats} pickupStop={pickupStop} dropoffStop={dropoffStop} />

        <View className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 mb-6">
          <Text className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">
            Thông tin hành khách
          </Text>
          
          <Input
            label="Họ tên"
            value={passengerInfo.fullName}
            onChangeText={(text) => setPassengerInfo({ fullName: text })}
          />
          <Input
            label="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={passengerInfo.email}
            onChangeText={(text) => setPassengerInfo({ email: text })}
          />
          <Input
            label="Số điện thoại"
            keyboardType="phone-pad"
            value={passengerInfo.phoneNumber}
            onChangeText={(text) => setPassengerInfo({ phoneNumber: text })}
          />
          <Select
            label="Phương thức thanh toán"
            value={passengerInfo.paymentMethod}
            onChange={(val) => setPassengerInfo({ paymentMethod: val as PaymentMethod })}
            options={paymentOptions}
          />

          <Button 
            className="mt-4"
            onPress={handleSubmit} 
            disabled={submitting} 
            icon={<CreditCard size={20} color="white" />}
          >
            {submitting ? 'Đang tạo đơn...' : 'Thanh toán & Tạo đơn'}
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
