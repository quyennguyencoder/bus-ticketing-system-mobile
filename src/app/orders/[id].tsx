import React, { useEffect, useState } from 'react'
import { View, Text, ScrollView, Alert, ActivityIndicator } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ArrowLeft, User, Receipt, CreditCard, BusFront, Calendar, Clock, MapPin } from 'lucide-react-native'
import * as Linking from 'expo-linking'
import { orderService } from '../../services/order.service'
import { tripService } from '../../services/trip.service'
import { OrderResponse, TripResponse } from '../../types/response'
import { getApiErrorMessage } from '../../utils/api-error'
import { formatCurrencyVnd } from '../../utils/format'
import { Button } from '../../components/ui/Button'
import { ErrorState } from '../../components/ui/ErrorState'

const statusTone = (status: string) => {
  if (status === 'PAID') return { bg: 'bg-emerald-100', text: 'text-emerald-700', label: 'Đã thanh toán' }
  if (status === 'CANCELLED' || status === 'REFUND') return { bg: 'bg-rose-100', text: 'text-rose-700', label: 'Đã hủy' }
  if (status === 'UNPAID') return { bg: 'bg-amber-100', text: 'text-amber-700', label: 'Chưa thanh toán' }
  return { bg: 'bg-slate-100', text: 'text-slate-700', label: status }
}

export default function OrderDetailScreen() {
  const { id: orderId } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  
  const [order, setOrder] = useState<OrderResponse | null>(null)
  const [trip, setTrip] = useState<TripResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    if (!orderId) return
    setLoading(true)
    orderService
      .getOrderById(orderId)
      .then((response) => {
        setOrder(response.data || null)
        if (response.data?.tripId) {
          tripService.getTripById(response.data.tripId)
            .then(res => setTrip(res.data || null))
            .catch(console.error)
        }
      })
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [orderId])

  const formatDateTime = (dateStr?: string) => {
    if (!dateStr) return 'Đang cập nhật...'
    try {
      const date = new Date(dateStr)
      return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' - ' + date.toLocaleDateString('vi-VN')
    } catch {
      return dateStr
    }
  }

  const handleCancel = () => {
    Alert.alert(
      'Xác nhận hủy vé',
      'Bạn có chắc chắn muốn hủy đơn hàng này không?',
      [
        { text: 'Không', style: 'cancel' },
        {
          text: 'Hủy vé',
          style: 'destructive',
          onPress: async () => {
            if (!order) return
            setActionLoading(true)
            try {
              await orderService.cancelOrder(order.orderId)
              Alert.alert('Thành công', 'Đã hủy đơn hàng thành công')
              const response = await orderService.getOrderById(order.orderId)
              setOrder(response.data || null)
            } catch (err) {
              Alert.alert('Lỗi', getApiErrorMessage(err))
            } finally {
              setActionLoading(false)
            }
          }
        }
      ]
    )
  }

  const handlePayNow = () => {
    if (order?.paymentUrl) {
      Linking.openURL(order.paymentUrl)
    } else {
      Alert.alert('Lỗi', 'Không tìm thấy link thanh toán')
    }
  }

  if (loading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-slate-50">
        <ActivityIndicator size="large" color="#0f766e" />
        <Text className="text-slate-500 mt-4">Đang tải chi tiết đơn vé...</Text>
      </SafeAreaView>
    )
  }

  if (error) return <ErrorState message={error} />
  if (!order) return <ErrorState message="Không tìm thấy đơn hàng" />

  const status = statusTone(order.status)

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Header */}
        <View className="bg-teal-700 px-5 pt-4 pb-20 rounded-b-[40px] relative overflow-hidden">
          <View className="flex-row items-center mb-6">
            <Button 
              variant="outline" 
              className="mr-3 p-2 bg-white/20 border-0" 
              onPress={() => router.back()}
            >
              <ArrowLeft size={20} color="white" />
            </Button>
            <View className="flex-1">
              <Text className="text-teal-100 text-xs uppercase tracking-widest font-bold">Mã đơn</Text>
              <Text className="text-white text-xl font-bold">{order.orderId}</Text>
            </View>
          </View>
        </View>

        <View className="px-5 -mt-14">
          <View className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-6">
            <View className="flex-row justify-between items-center mb-4 border-b border-slate-100 pb-4">
              <View className="flex-row items-center">
                <Receipt size={20} color="#0f766e" />
                <Text className="text-lg font-bold text-slate-800 ml-2">Trạng thái vé</Text>
              </View>
              <View className={`px-3 py-1.5 rounded-full ${status.bg}`}>
                <Text className={`text-sm font-bold ${status.text}`}>{status.label}</Text>
              </View>
            </View>

            <View className="mb-3 flex-row justify-between">
              <Text className="text-slate-500">Khởi hành:</Text>
              <Text className="text-slate-800 font-semibold text-right">{trip ? formatDateTime(trip.departureTime) : 'Đang cập nhật...'}</Text>
            </View>

            <View className="mb-3 flex-row justify-between">
              <Text className="text-slate-500">Tuyến đường:</Text>
              <Text className="text-slate-800 font-semibold flex-1 text-right ml-4">{trip?.routeName || 'Đang cập nhật...'}</Text>
            </View>

            <View className="mb-3 flex-row justify-between">
              <Text className="text-slate-500">Ghế đã đặt:</Text>
              <Text className="text-teal-700 font-bold text-right">{order.seats?.map(s => s.seatCode).join(', ') || 'N/A'}</Text>
            </View>

            <View className="mb-3 flex-row justify-between">
              <Text className="text-slate-500">Xe:</Text>
              <Text className="text-slate-800 font-semibold text-right">{trip?.busPlate} ({trip?.busType})</Text>
            </View>
          </View>

          {/* Stops Info */}
          {(order.pickUp || order.dropOff) && (
            <View className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-6">
              <View className="flex-row items-center mb-4">
                <MapPin size={20} color="#0f766e" />
                <Text className="text-lg font-bold text-slate-800 ml-2">Điểm đón / Trả</Text>
              </View>
              
              {order.pickUp && (
                <View className="mb-3">
                  <Text className="text-xs text-slate-400 mb-1">Điểm đón</Text>
                  <Text className="text-slate-800 font-semibold">{order.pickUp}</Text>
                </View>
              )}
              
              {order.dropOff && (
                <View>
                  <Text className="text-xs text-slate-400 mb-1">Điểm trả</Text>
                  <Text className="text-slate-800 font-semibold">{order.dropOff}</Text>
                </View>
              )}
            </View>
          )}

          {/* Payment Info */}
          <View className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-6">
            <View className="flex-row items-center mb-4 border-b border-slate-100 pb-4">
              <CreditCard size={20} color="#0f766e" />
              <Text className="text-lg font-bold text-slate-800 ml-2">Thanh toán</Text>
            </View>
            
            <View className="mb-3 flex-row justify-between">
              <Text className="text-slate-500">Ngày đặt:</Text>
              <Text className="text-slate-800 font-semibold">{formatDateTime(order.createdAt)}</Text>
            </View>

            <View className="mb-4 flex-row justify-between">
              <Text className="text-slate-500">Phương thức:</Text>
              <Text className="text-slate-800 font-semibold">{order.paymentMethod}</Text>
            </View>

            <View className="flex-row justify-between items-center bg-slate-50 p-4 rounded-xl">
              <Text className="text-slate-600 font-bold">Tổng tiền:</Text>
              <Text className="text-xl font-bold text-teal-700">{formatCurrencyVnd(order.totalAmount)}</Text>
            </View>

            {order.status === 'UNPAID' && (
              <View className="mt-6 border-t border-slate-100 pt-6">
                {order.paymentMethod === 'VNPAY' && (
                  <Button 
                    className="mb-3 bg-blue-600" 
                    onPress={handlePayNow}
                    disabled={actionLoading}
                  >
                    Thanh toán ngay
                  </Button>
                )}
                <Button 
                  variant="secondary" 
                  onPress={handleCancel}
                  disabled={actionLoading}
                >
                  {actionLoading ? 'Đang xử lý...' : 'Hủy vé'}
                </Button>
              </View>
            )}
          </View>

          {/* Passenger Info */}
          <View className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-6">
            <View className="flex-row items-center mb-4">
              <User size={20} color="#0f766e" />
              <Text className="text-lg font-bold text-slate-800 ml-2">Hành khách</Text>
            </View>
            
            <View className="mb-3 flex-row justify-between">
              <Text className="text-slate-500">Họ tên:</Text>
              <Text className="text-slate-800 font-semibold">{order.fullName || 'N/A'}</Text>
            </View>
            
            <View className="mb-3 flex-row justify-between">
              <Text className="text-slate-500">Số điện thoại:</Text>
              <Text className="text-slate-800 font-semibold">{order.phoneNumber || 'N/A'}</Text>
            </View>

            <View className="flex-row justify-between">
              <Text className="text-slate-500">Email:</Text>
              <Text className="text-slate-800 font-semibold">{order.email || 'N/A'}</Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}
