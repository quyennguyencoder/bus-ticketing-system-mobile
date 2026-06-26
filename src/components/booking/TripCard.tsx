import React from 'react'
import { View, Text } from 'react-native'
import { ArrowRight, Armchair, BusFront, Clock } from 'lucide-react-native'
import { TripResponse } from '../../types/response'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { formatCurrencyVnd, formatTime, formatTripDuration } from '../../utils/format'

export const TripCard = ({ trip, onSelect }: { trip: TripResponse; onSelect: () => void }) => (
  <View className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm mb-4 w-full">
    <View className="flex-row justify-between items-start mb-3">
      <View className="flex-1 mr-2">
        <Text className="text-base font-bold text-slate-800 dark:text-slate-200 mb-1.5">
          {trip.routeName}
        </Text>
        <Badge tone={trip.status === 'SCHEDULED' ? 'success' : 'neutral'}>
          {trip.status}
        </Badge>
      </View>
      <Text className="text-base font-extrabold text-teal-700 dark:text-teal-400">
        {formatCurrencyVnd(trip.price)}
      </Text>
    </View>

    <View className="flex-row flex-wrap items-center mb-4 border-t border-slate-100 dark:border-slate-800 pt-3">
      <View className="flex-row items-center mr-4 mb-2">
        <Clock size={14} color="#64748b" />
        <Text className="text-xs text-slate-500 dark:text-slate-400 ml-1">
          {formatTime(trip.departureTime)} - {formatTime(trip.arrivalTime)}
        </Text>
      </View>
      <View className="flex-row items-center mr-4 mb-2">
        <Text className="text-xs text-slate-400 dark:text-slate-500">
          {formatTripDuration(trip.departureTime, trip.arrivalTime)}
        </Text>
      </View>
      <View className="flex-row items-center mr-4 mb-2">
        <BusFront size={14} color="#64748b" />
        <Text className="text-xs text-slate-500 dark:text-slate-400 ml-1">
          {trip.busType}
        </Text>
      </View>
      <View className="flex-row items-center mb-2">
        <Armchair size={14} color="#64748b" />
        <Text className="text-xs text-slate-500 dark:text-slate-400 ml-1">
          {trip.availableSeatCount} ghế trống
        </Text>
      </View>
    </View>

    <Button onPress={onSelect} icon={<ArrowRight size={16} color="#fff" />}>
      Chọn chuyến
    </Button>
  </View>
)
