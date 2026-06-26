import React, { useEffect, useState, useCallback } from 'react'
import { View, Text, ScrollView, Alert, ActivityIndicator } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { ShieldCheck, BusFront, Calendar, Clock, Sparkles, Info } from 'lucide-react-native'
import { BookingStepper } from '../../../components/booking/BookingStepper'
import { BookingSummary } from '../../../components/booking/BookingSummary'
import { SeatMap } from '../../../components/booking/SeatMap'
import { Button } from '../../../components/ui/Button'
import { ErrorState } from '../../../components/ui/ErrorState'
import { Spinner } from '../../../components/ui/Spinner'
import { seatService } from '../../../services/seat.service'
import { tripService } from '../../../services/trip.service'
import { useAuthStore } from '../../../stores/auth.store'
import { useBookingStore } from '../../../stores/booking.store'
import { SeatStatus } from '../../../types/enums'
import { getApiErrorMessage } from '../../../utils/api-error'
import { formatCurrencyVnd } from '../../../utils/format'
import { useSeatSocket } from '../../../hooks/useSeatSocket'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useFocusEffect } from 'expo-router'

export default function TripDetailScreen() {
  const { id: tripId } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  
  const {
    selectedTrip,
    seats,
    selectedSeats,
    pickupStop,
    dropoffStop,
    setSelectedTrip,
    setSeats,
    toggleSeat,
    setRouteStops,
  } = useBookingStore()
  
  const [loading, setLoading] = useState(true)
  const [holding, setHolding] = useState(false)
  const [error, setError] = useState('')

  const onHoldResult = useCallback((success: boolean) => {
    setHolding(false)
    if (success && tripId) {
      router.push(`/trip/${tripId}/stops`)
    }
  }, [router, tripId])

  useSeatSocket(tripId, onHoldResult)

  // Handle back navigation: if component comes into focus and hold is active, release seats
  useFocusEffect(
    useCallback(() => {
      const { holdExpiresAt: currentHold, selectedTrip: currentTrip, selectedSeats: currentSeats, setHoldExpiresAt: clearHold } = useBookingStore.getState()
      if (currentHold && currentTrip && currentSeats.length > 0) {
        void seatService.releaseSeats({
          tripId: currentTrip.id,
          seatIds: currentSeats.map((s) => s.id),
        }).catch(console.error)
        clearHold(null)
      }
    }, [])
  )

  useEffect(() => {
    if (!tripId) return
    setLoading(true)
    Promise.all([
      tripService.getTripById(tripId),
      tripService.getSeatsByTrip(tripId),
      tripService.getRouteStopsByTrip(tripId),
    ])
      .then(([tripResponse, seatResponse, stopResponse]) => {
        if (tripResponse.data) setSelectedTrip(tripResponse.data)
        setSeats(seatResponse.data || [])
        setRouteStops(stopResponse.data || [])
      })
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [tripId])

  const selectedSeatIds = selectedSeats.map((seat) => seat.id)

  const handleHoldSeats = useCallback(async () => {
    if (!tripId) return
    if (!isAuthenticated) {
      router.push({ pathname: '/login', params: { from: `/trip/${tripId}` } })
      return
    }
    if (!selectedSeats.length) {
      Alert.alert('Lỗi', 'Vui lòng chọn ít nhất một ghế để tiếp tục')
      return
    }
    setHolding(true)
    try {
      await seatService.holdSeats({ tripId, seatIds: selectedSeatIds })
    } catch (err) {
      Alert.alert('Lỗi', getApiErrorMessage(err))
      setHolding(false)
    }
  }, [isAuthenticated, router, selectedSeatIds, selectedSeats.length, tripId])

  const formatTripTime = (dateStr?: string) => {
    if (!dateStr) return ''
    try {
      const date = new Date(dateStr)
      return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    } catch {
      return ''
    }
  }

  const formatTripDate = (dateStr?: string) => {
    if (!dateStr) return ''
    try {
      const date = new Date(dateStr)
      return date.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })
    } catch {
      return ''
    }
  }

  if (loading) return (
    <SafeAreaView className="flex-1 justify-center items-center bg-slate-50">
      <Spinner />
      <Text className="text-slate-500 mt-4">Đang tải sơ đồ ghế...</Text>
    </SafeAreaView>
  )
  
  if (error) return <ErrorState message={error} />

  const availableSeatsCount = seats.filter((seat) => seat.status === SeatStatus.AVAILABLE).length

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View className="mb-4">
          <BookingStepper currentStep={1} />
        </View>

        <View className="bg-teal-700 rounded-2xl p-5 shadow-sm mb-6 overflow-hidden">
          <View className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/5" />
          
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <View className="flex-row items-center bg-white/10 self-start px-2 py-1 rounded-full mb-2">
                <Sparkles size={12} color="#ccfbf1" />
                <Text className="text-[10px] font-bold text-teal-100 ml-1">Đối tác hàng đầu</Text>
              </View>
              <Text className="text-2xl font-bold text-white">{selectedTrip?.routeName}</Text>
            </View>
            <View className="items-end">
              <Text className="text-xs text-white/80">Giá vé</Text>
              <Text className="text-xl font-bold text-teal-300">
                {selectedTrip ? formatCurrencyVnd(selectedTrip.price) : ''}
              </Text>
            </View>
          </View>

          <View className="flex-row flex-wrap border-t border-white/10 pt-4">
            <View className="flex-row items-center mr-4 mb-2">
              <Calendar size={14} color="#2dd4bf" />
              <Text className="text-sm text-white ml-2">{formatTripDate(selectedTrip?.departureTime)}</Text>
            </View>
            <View className="flex-row items-center mr-4 mb-2">
              <Clock size={14} color="#2dd4bf" />
              <Text className="text-sm text-white ml-2">{formatTripTime(selectedTrip?.departureTime)}</Text>
            </View>
            <View className="flex-row items-center mb-2">
              <BusFront size={14} color="#2dd4bf" />
              <Text className="text-sm text-white ml-2">{selectedTrip?.busType}</Text>
            </View>
          </View>
        </View>

        <View className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 mb-6">
          <View className="flex-row justify-between items-center border-b border-slate-100 pb-4 mb-4">
            <View>
              <Text className="text-lg font-bold text-slate-800">Sơ đồ chỗ ngồi</Text>
              <Text className="text-xs text-slate-500">Chạm để chọn ghế</Text>
            </View>
            <View className="bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
              <Text className="text-xs font-bold text-emerald-800">{availableSeatsCount} ghế trống</Text>
            </View>
          </View>

          <SeatMap seats={seats} selectedSeatIds={selectedSeatIds} onToggle={toggleSeat} />

          <View className="flex-row justify-center items-center mt-6 pt-4 border-t border-slate-100 flex-wrap">
            <View className="flex-row items-center mx-2">
              <View className="w-4 h-4 rounded border border-slate-300 bg-slate-50 mr-1.5" />
              <Text className="text-xs text-slate-600">Trống</Text>
            </View>
            <View className="flex-row items-center mx-2">
              <View className="w-4 h-4 rounded border border-teal-700 bg-teal-700 mr-1.5" />
              <Text className="text-xs text-slate-600">Đang chọn</Text>
            </View>
            <View className="flex-row items-center mx-2">
              <View className="w-4 h-4 rounded border border-rose-200 bg-rose-100 mr-1.5" />
              <Text className="text-xs text-slate-600">Đã bán</Text>
            </View>
          </View>
        </View>

        <BookingSummary trip={selectedTrip} seats={selectedSeats} pickupStop={pickupStop} dropoffStop={dropoffStop} />

        <View className="bg-blue-50 border border-blue-200 p-3 rounded-xl flex-row mb-6">
          <Info size={18} color="#2563eb" />
          <Text className="text-xs text-blue-800 ml-2 flex-1 leading-5">
            <Text className="font-bold">Lưu ý: </Text>
            Ghế sẽ được tạm giữ trong 5 phút sau khi bạn nhấn tiếp tục.
          </Text>
        </View>

        <Button 
          onPress={handleHoldSeats} 
          disabled={holding} 
          icon={<ShieldCheck size={20} color="white" />}
          className="mb-8"
        >
          {holding ? 'Đang xử lý...' : 'Giữ ghế & Tiếp tục'}
        </Button>
      </ScrollView>
    </SafeAreaView>
  )
}
