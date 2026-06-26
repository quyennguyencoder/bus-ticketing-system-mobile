import React, { useEffect, useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ticket, Calendar, Banknote } from 'lucide-react-native'
import { orderService } from '../../services/order.service'
import { OrderResponse } from '../../types/response'
import { getApiErrorMessage } from '../../utils/api-error'
import { formatCurrencyVnd } from '../../utils/format'
import { useAuthStore } from '../../stores/auth.store'
import { Button } from '../../components/ui/Button'

const statusTone = (status: string) => {
  if (status === 'PAID' || status === 'COMPLETED') return { bg: 'bg-emerald-100', text: 'text-emerald-700', label: status === 'PAID' ? 'Đã thanh toán' : 'Hoàn thành' }
  if (status === 'CANCELLED' || status === 'REFUND') return { bg: 'bg-rose-100', text: 'text-rose-700', label: 'Đã hủy' }
  if (status === 'UNPAID') return { bg: 'bg-amber-100', text: 'text-amber-700', label: 'Chưa thanh toán' }
  return { bg: 'bg-slate-100', text: 'text-slate-700', label: status }
}

const TABS = [
  { label: 'Tất cả', value: '' },
  { label: 'Chưa thanh toán', value: 'UNPAID' },
  { label: 'Đã thanh toán', value: 'PAID' },
  { label: 'Đã hủy', value: 'CANCELLED' }
]

export default function OrdersScreen() {
  const router = useRouter()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const [orders, setOrders] = useState<OrderResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [activeTab, setActiveTab] = useState<string>('')
  const [error, setError] = useState('')

  const fetchOrders = async () => {
    if (!isAuthenticated) return
    try {
      const response = await orderService.getMyOrders(0, 50, activeTab || undefined)
      setOrders(response.data?.content || [])
      setError('')
    } catch (err) {
      setError(getApiErrorMessage(err))
    }
  }

  useEffect(() => {
    if (isAuthenticated) {
      setLoading(true)
      fetchOrders().finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [activeTab, isAuthenticated])

  const onRefresh = async () => {
    setRefreshing(true)
    await fetchOrders()
    setRefreshing(false)
  }

  const formatDateTime = (dateStr: string) => {
    try {
      const date = new Date(dateStr)
      return date.toLocaleDateString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })
    } catch {
      return dateStr
    }
  }

  if (!isAuthenticated) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 justify-center items-center p-6">
        <Ticket size={64} color="#cbd5e1" className="mb-4" />
        <Text className="text-xl font-bold text-slate-800 mb-2">Chưa đăng nhập</Text>
        <Text className="text-slate-500 text-center mb-6">Vui lòng đăng nhập để xem danh sách đơn vé của bạn.</Text>
        <Button onPress={() => router.push('/login')} className="w-full">
          Đăng nhập ngay
        </Button>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      <View className="px-5 pt-4 pb-2 bg-white border-b border-slate-100">
        <Text className="text-2xl font-bold text-slate-800">Đơn hàng của tôi</Text>
      </View>

      <View className="bg-white px-5 pt-3 pb-2">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {TABS.map(tab => (
            <TouchableOpacity
              key={tab.value}
              onPress={() => setActiveTab(tab.value)}
              className={`px-4 py-2 rounded-full mr-3 border ${activeTab === tab.value ? 'bg-teal-700 border-teal-700' : 'bg-slate-50 border-slate-200'}`}
            >
              <Text className={`font-semibold text-sm ${activeTab === tab.value ? 'text-white' : 'text-slate-600'}`}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#0f766e" />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={{ padding: 16 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          {error ? (
            <View className="bg-rose-50 p-4 rounded-xl mb-4">
              <Text className="text-rose-600">{error}</Text>
            </View>
          ) : null}

          {orders.length === 0 && !error ? (
            <View className="items-center justify-center py-20 px-4">
              <View className="bg-slate-100 w-24 h-24 rounded-full items-center justify-center mb-4">
                <Ticket size={40} color="#94a3b8" />
              </View>
              <Text className="text-lg font-bold text-slate-700 mb-2">Chưa có đơn hàng nào</Text>
              <Text className="text-slate-500 text-center mb-6">Các vé bạn đặt sẽ được hiển thị tại đây.</Text>
              <Button variant="secondary" onPress={() => router.push('/')}>Về trang chủ</Button>
            </View>
          ) : (
            orders.map(order => {
              const status = statusTone(order.status)
              return (
                <TouchableOpacity
                  key={order.orderId}
                  onPress={() => router.push(`/orders/${order.orderId}`)}
                  className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-4"
                >
                  <View className="flex-row justify-between items-start border-b border-slate-50 pb-3 mb-3">
                    <View>
                      <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Mã đơn</Text>
                      <Text className="font-bold text-slate-800">{order.orderId}</Text>
                    </View>
                    <View className={`px-2 py-1 rounded ${status.bg}`}>
                      <Text className={`text-xs font-bold ${status.text}`}>{status.label}</Text>
                    </View>
                  </View>

                  <View className="flex-row items-center mb-2">
                    <Calendar size={14} color="#64748b" className="mr-2" />
                    <Text className="text-sm text-slate-600">Ngày đặt: {formatDateTime(order.createdAt)}</Text>
                  </View>
                  
                  <View className="flex-row items-center mb-3">
                    <Ticket size={14} color="#64748b" className="mr-2" />
                    <Text className="text-sm text-slate-600">Ghế: <Text className="font-semibold text-slate-800">{order.seats?.map(s => s.seatCode).join(', ') || 'Chưa có'}</Text></Text>
                  </View>

                  <View className="flex-row justify-between items-center bg-slate-50 p-3 rounded-xl">
                    <View>
                      <Text className="text-xs text-slate-500 mb-1">Phương thức</Text>
                      <Text className="text-sm font-semibold text-slate-700">{order.paymentMethod}</Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-xs text-slate-500 mb-1">Tổng tiền</Text>
                      <Text className="text-base font-bold text-teal-700">{formatCurrencyVnd(order.totalAmount)}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              )
            })
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  )
}
