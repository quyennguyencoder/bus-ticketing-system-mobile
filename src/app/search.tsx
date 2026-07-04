import React, { useState, useEffect } from 'react'
import { View, Text, ScrollView, Alert } from 'react-native'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { Search } from 'lucide-react-native'
import { TripCard } from '../components/booking/TripCard'
import { Button } from '../components/ui/Button'
import { Select } from '../components/ui/Select'
import { Input } from '../components/ui/Input'
import { EmptyState } from '../components/ui/EmptyState'
import { Spinner } from '../components/ui/Spinner'
import { tripService } from '../services/trip.service'
import { TripResponse } from '../types/response'
import { getApiErrorMessage } from '../utils/api-error'
import provincesData from '../constants/provinces.json'
import { useBookingStore } from '../stores/booking.store'
import { SafeAreaView } from 'react-native-safe-area-context'

const provinceOptions = provincesData.map(p => ({ label: p.name, value: p.code }))
const sortOptions = [
  { label: 'Mặc định', value: 'DEFAULT' },
  { label: 'Giá tăng dần', value: 'PRICE_ASC' },
  { label: 'Giá giảm dần', value: 'PRICE_DESC' },
  { label: 'Giờ đi tăng dần', value: 'TIME_ASC' },
  { label: 'Giờ đi giảm dần', value: 'TIME_DESC' }
]

export default function SearchScreen() {
  const router = useRouter()
  const params = useLocalSearchParams<{ from?: string; to?: string; date?: string }>()
  const setSelectedTrip = useBookingStore((state) => state.setSelectedTrip)
  
  const [trips, setTrips] = useState<TripResponse[]>([])
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  
  const today = "2026-06-01"
  
  const [form, setForm] = useState({
    provinceFromCode: params.from || '30',
    provinceToCode: params.to || '43',
    departureDate: params.date || today,
    sortOption: 'DEFAULT',
  })

  const handleSearch = async () => {
    setLoading(true)
    let sortByPrice = ''
    let sortByTime = ''
    if (form.sortOption === 'PRICE_ASC') sortByPrice = 'ASC'
    else if (form.sortOption === 'PRICE_DESC') sortByPrice = 'DESC'
    else if (form.sortOption === 'TIME_ASC') sortByTime = 'ASC'
    else if (form.sortOption === 'TIME_DESC') sortByTime = 'DESC'

    try {
      const response = await tripService.searchTrips(
        form.provinceFromCode,
        form.provinceToCode,
        form.departureDate,
        0,
        20,
        sortByPrice,
        sortByTime,
      )
      setTrips(response.data?.content || [])
    } catch (error) {
      Alert.alert('Lỗi tìm kiếm', getApiErrorMessage(error))
    } finally {
      setLoading(false)
      setInitialLoading(false)
    }
  }

  useEffect(() => {
    handleSearch()
  }, [])

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View className="mb-6">
          <Text className="text-sm font-semibold text-teal-600 mb-1 uppercase tracking-wider">Đặt vé xe</Text>
          <Text className="text-2xl font-bold text-slate-800 mb-2">Tìm chuyến phù hợp</Text>
          <Text className="text-sm text-slate-500">Chọn điểm đi, điểm đến và ngày khởi hành để xem các chuyến đang mở bán.</Text>
        </View>

        <View className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 mb-6">
          <Select
            label="Điểm đi"
            value={form.provinceFromCode}
            onChange={(value) => setForm({ ...form, provinceFromCode: value })}
            options={provinceOptions}
          />
          <Select
            label="Điểm đến"
            value={form.provinceToCode}
            onChange={(value) => setForm({ ...form, provinceToCode: value })}
            options={provinceOptions}
          />
          <Input
            label="Ngày đi (YYYY-MM-DD)"
            value={form.departureDate}
            onChangeText={(text) => setForm({ ...form, departureDate: text })}
            placeholder="2026-06-01"
          />
          <Select
            label="Sắp xếp theo"
            value={form.sortOption}
            onChange={(value) => setForm({ ...form, sortOption: value })}
            options={sortOptions}
          />
          <Button 
            className="mt-2"
            onPress={handleSearch} 
            disabled={loading || initialLoading} 
            icon={<Search size={20} color="white" />}
          >
            {loading || initialLoading ? 'Đang tìm...' : 'Tìm chuyến'}
          </Button>
        </View>

        {loading || initialLoading ? (
          <View className="py-10">
             <Spinner />
             <Text className="text-center text-slate-500 mt-4">Đang tìm chuyến...</Text>
          </View>
        ) : trips.length === 0 ? (
          <EmptyState title="Chưa có chuyến phù hợp">Thử đổi ngày khởi hành hoặc điểm đến khác.</EmptyState>
        ) : (
          <View className="flex-col pb-10">
            {trips.map((trip) => (
              <TripCard
                key={trip.id}
                trip={trip}
                onSelect={() => {
                  setSelectedTrip(trip)
                  router.push(`/trip/${trip.id}`)
                }}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}
