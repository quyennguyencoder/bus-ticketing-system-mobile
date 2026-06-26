import React from 'react'
import { View, Text } from 'react-native'
import { TripResponse, SeatResponse, RouteStopResponse } from '../../types/response'
import { formatCurrencyVnd, formatTime } from '../../utils/format'

type BookingSummaryProps = {
  trip: TripResponse | null
  seats: SeatResponse[]
  pickupStop?: RouteStopResponse | null
  dropoffStop?: RouteStopResponse | null
}

export const BookingSummary = ({ trip, seats, pickupStop, dropoffStop }: BookingSummaryProps) => {
  const total = (trip?.price || 0) * seats.length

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

  return (
    <View className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm mb-4">
      <Text className="text-base font-bold text-slate-800 dark:text-slate-200 mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">
        Tạm tính
      </Text>
      {trip ? (
        <>
          <View className="flex-row justify-between items-center py-2.5 border-b border-slate-100 dark:border-slate-800">
            <Text className="text-sm text-slate-500 dark:text-slate-400">Tuyến</Text>
            <Text className="text-sm font-semibold text-slate-800 dark:text-slate-200">{trip.routeName}</Text>
          </View>
          <View className="flex-row justify-between items-center py-2.5 border-b border-slate-100 dark:border-slate-800">
            <Text className="text-sm text-slate-500 dark:text-slate-400">Giờ đi</Text>
            <Text className="text-sm font-semibold text-slate-800 dark:text-slate-200">{formatTime(trip.departureTime)}</Text>
          </View>
        </>
      ) : null}
      <View className="flex-row justify-between items-center py-2.5 border-b border-slate-100 dark:border-slate-800">
        <Text className="text-sm text-slate-500 dark:text-slate-400">Ghế</Text>
        <Text className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          {seats.length ? seats.map((seat) => seat.seatCode).join(', ') : 'Chưa chọn'}
        </Text>
      </View>
      
      {pickupStop ? (
        <View className="flex-col items-start py-3 border-b border-slate-100 dark:border-slate-800">
          <Text className="text-[13px] text-slate-500 dark:text-slate-400">Điểm đón</Text>
          <Text className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            {pickupStop.pointName} <Text className="font-normal text-slate-500 dark:text-slate-400 text-xs">({pickupStop.provinceName})</Text>
          </Text>
          {trip && (
            <Text className="text-[11px] text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 px-1.5 py-0.5 rounded font-medium mt-1">
              Thời gian đón: {formatStopRelativeTime(trip.departureTime, pickupStop.timeOffsetMinutes)}
            </Text>
          )}
        </View>
      ) : (
        <View className="flex-row justify-between items-center py-2.5 border-b border-slate-100 dark:border-slate-800">
          <Text className="text-sm text-slate-500 dark:text-slate-400">Điểm đón</Text>
          <Text className="text-sm font-semibold text-slate-800 dark:text-slate-200">Chưa chọn</Text>
        </View>
      )}

      {dropoffStop ? (
        <View className="flex-col items-start py-3 border-b border-slate-100 dark:border-slate-800">
          <Text className="text-[13px] text-slate-500 dark:text-slate-400">Điểm trả</Text>
          <Text className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            {dropoffStop.pointName} <Text className="font-normal text-slate-500 dark:text-slate-400 text-xs">({dropoffStop.provinceName})</Text>
          </Text>
          {trip && (
            <Text className="text-[11px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-1.5 py-0.5 rounded font-medium mt-1">
              Thời gian trả: {formatStopRelativeTime(trip.departureTime, dropoffStop.timeOffsetMinutes)}
            </Text>
          )}
        </View>
      ) : (
        <View className="flex-row justify-between items-center py-2.5 border-b border-slate-100 dark:border-slate-800">
          <Text className="text-sm text-slate-500 dark:text-slate-400">Điểm trả</Text>
          <Text className="text-sm font-semibold text-slate-800 dark:text-slate-200">Chưa chọn</Text>
        </View>
      )}

      <View className="flex-row justify-between items-center pt-3 mt-1">
        <Text className="text-sm font-bold text-slate-700 dark:text-slate-300">Tổng tiền</Text>
        <Text className="text-base font-bold text-teal-700 dark:text-teal-400">
          {formatCurrencyVnd(total)}
        </Text>
      </View>
    </View>
  )
}
