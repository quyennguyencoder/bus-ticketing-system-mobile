import React from 'react'
import { View, Text } from 'react-native'
import { AlertTriangle } from 'lucide-react-native'

export const ErrorState = ({ message }: { message: string }) => (
  <View className="py-8 px-4 items-center justify-center border border-red-200 dark:border-red-950/50 bg-red-50 dark:bg-red-950/20 rounded-xl">
    <AlertTriangle size={24} color="#ef4444" />
    <Text className="text-base font-bold text-red-800 dark:text-red-400 mt-2 text-center">
      Không tải được dữ liệu
    </Text>
    <Text className="text-sm text-red-600 dark:text-red-500 mt-1 text-center">
      {message}
    </Text>
  </View>
)
