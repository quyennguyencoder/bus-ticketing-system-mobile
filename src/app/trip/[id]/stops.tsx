import React, { useEffect, useMemo, useState } from 'react'
import { View, Text, ScrollView, Alert, TouchableOpacity } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { BookingStepper } from '../../../components/booking/BookingStepper'
import { RouteStopSelect } from '../../../components/booking/RouteStopSelect'
import { Button } from '../../../components/ui/Button'
import { ErrorState } from '../../../components/ui/ErrorState'
import { Spinner } from '../../../components/ui/Spinner'
import { tripService } from '../../../services/trip.service'
import { useBookingStore } from '../../../stores/booking.store'
import { getApiErrorMessage } from '../../../utils/api-error'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ArrowRight, ArrowLeft, MapPin } from 'lucide-react-native'

export default function TripStopsScreen() {
  const { id: tripId } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  
  const { 
    selectedTrip,
    routeStops, 
    pickupStop, 
    dropoffStop, 
    setRouteStops, 
    setPickupStop, 
    setDropoffStop,
    setSelectedTrip
  } = useBookingStore()
  
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!tripId) return

    const fetchData = async () => {
      setLoading(true)
      try {
        const [stopsRes, tripRes] = await Promise.all([
          routeStops.length ? Promise.resolve({ data: routeStops }) : tripService.getRouteStopsByTrip(tripId),
          selectedTrip ? Promise.resolve({ data: selectedTrip }) : tripService.getTripById(tripId)
        ])

        if (stopsRes.data) setRouteStops(stopsRes.data)
        if (tripRes.data) setSelectedTrip(tripRes.data)
      } catch (err) {
        setError(getApiErrorMessage(err))
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [tripId, routeStops.length, selectedTrip])

  const pickupStops = useMemo(() => routeStops.filter((stop) => stop.isPickUp), [routeStops])
  const dropoffStops = useMemo(() => routeStops.filter((stop) => stop.isDropOff), [routeStops])

  const sortedStops = useMemo(() => {
    return [...routeStops].sort((a, b) => a.orderIndex - b.orderIndex)
  }, [routeStops])

  const handleConfirm = () => {
    if (!pickupStop || !dropoffStop) {
      Alert.alert('Thiếu thông tin', 'Vui lòng chọn cả điểm đón và điểm trả')
      return
    }
    router.push('/checkout')
  }

  const formatStopRelativeTime = (baseDepartureTimeStr?: string, timeOffsetMinutes?: number) => {
    if (!baseDepartureTimeStr || timeOffsetMinutes === undefined) return ''
    try {
      const baseTime = new Date(baseDepartureTimeStr)
      if (isNaN(baseTime.getTime())) return ''
      
      const stopTime = new Date(baseTime.getTime() + timeOffsetMinutes * 60 * 1000)
      
      const hours = String(stopTime.getHours()).padStart(2, '0')
      const minutes = String(stopTime.getMinutes()).padStart(2, '0')
      const day = String(stopTime.getDate()).padStart(2, '0')
      const month = String(stopTime.getMonth() + 1).padStart(2, '0')
      
      return `${hours}:${minutes} (${day}/${month})`
    } catch {
      return ''
    }
  }

  if (loading) return (
    <SafeAreaView className="flex-1 justify-center items-center bg-slate-50">
      <Spinner />
      <Text className="text-slate-500 mt-4">Đang tải điểm đón/trả...</Text>
    </SafeAreaView>
  )
  
  if (error) return <ErrorState message={error} />

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View className="mb-6">
          <BookingStepper currentStep={2} />
        </View>

        <View className="mb-6">
          <Text className="text-sm font-semibold text-teal-600 mb-1 uppercase tracking-wider">Chọn điểm đón/trả</Text>
          <Text className="text-2xl font-bold text-slate-800">Lựa chọn điểm đón và điểm trả</Text>
        </View>

        <View className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 mb-6">
          <RouteStopSelect label="Điểm đón" stops={pickupStops} value={pickupStop?.id} onChange={setPickupStop} />
          <RouteStopSelect label="Điểm trả" stops={dropoffStops} value={dropoffStop?.id} onChange={setDropoffStop} />
        </View>

        <View className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 mb-6">
          <View className="flex-row items-center mb-5">
            <MapPin size={20} color="#1e293b" className="mr-2" />
            <Text className="text-lg font-bold text-slate-800">Lộ trình & Thời gian</Text>
          </View>
          
          {selectedTrip && sortedStops.length > 0 ? (
            <View className="ml-3 mt-2 border-l-2 border-slate-200 pl-6">
              {sortedStops.map((stop) => {
                const isFirst = stop.orderIndex === 1
                const stopTimeStr = formatStopRelativeTime(selectedTrip.departureTime, stop.timeOffsetMinutes)
                const isSelectedPickup = pickupStop?.id === stop.id
                const isSelectedDropoff = dropoffStop?.id === stop.id
                
                let nodeBg = 'bg-slate-300'
                let nodeBorder = 'border-white'

                if (isSelectedPickup) {
                  nodeBg = 'bg-blue-500'
                  nodeBorder = 'border-blue-100'
                } else if (isSelectedDropoff) {
                  nodeBg = 'bg-emerald-500'
                  nodeBorder = 'border-emerald-100'
                } else if (isFirst) {
                  nodeBg = 'bg-blue-600'
                  nodeBorder = 'border-blue-50'
                }

                return (
                  <View key={stop.id} className="mb-6 relative">
                    <View className={`absolute -left-[35px] w-4 h-4 rounded-full border-[3px] ${nodeBg} ${nodeBorder}`} />
                    
                    <View>
                      <Text className="text-base font-bold text-slate-800">{stop.pointName}</Text>
                      <View className="flex-row items-center flex-wrap mt-1">
                        <View className={`px-2 py-0.5 rounded-full border ${isFirst ? 'bg-blue-50 border-blue-200' : 'bg-slate-100 border-slate-200'} mr-2`}>
                          <Text className={`text-xs font-semibold ${isFirst ? 'text-blue-600' : 'text-slate-600'}`}>
                            {isFirst ? `Khởi hành: ${stopTimeStr}` : stopTimeStr}
                          </Text>
                        </View>
                        <Text className="text-xs text-slate-500">({stop.provinceName})</Text>
                      </View>

                      {(isSelectedPickup || isSelectedDropoff) && (
                        <View className="flex-row mt-2">
                          {isSelectedPickup && (
                            <View className="bg-blue-100 px-2 py-1 rounded">
                              <Text className="text-xs font-bold text-blue-700">Điểm đón đã chọn</Text>
                            </View>
                          )}
                          {isSelectedDropoff && (
                            <View className="bg-emerald-100 px-2 py-1 rounded">
                              <Text className="text-xs font-bold text-emerald-700">Điểm trả đã chọn</Text>
                            </View>
                          )}
                        </View>
                      )}

                      <View className="flex-row gap-2 mt-2">
                        {stop.isPickUp && (
                          <Text className="text-[10px] text-slate-500 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded">Có đón</Text>
                        )}
                        {stop.isDropOff && (
                          <Text className="text-[10px] text-slate-500 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded">Có trả</Text>
                        )}
                      </View>
                    </View>
                  </View>
                )
              })}
            </View>
          ) : (
            <Text className="text-slate-500 text-center">Không có thông tin lộ trình.</Text>
          )}
        </View>

        <View className="flex-row justify-between items-center mb-8 gap-4">
          <Button 
            variant="secondary" 
            onPress={() => router.back()} 
            className="flex-1"
            icon={<ArrowLeft size={18} color="#475569" />}
          >
            Quay lại
          </Button>
          <Button 
            onPress={handleConfirm} 
            disabled={!pickupStop || !dropoffStop}
            className="flex-1 bg-teal-700"
            icon={<ArrowRight size={18} color="white" />}
          >
            Xác nhận
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
