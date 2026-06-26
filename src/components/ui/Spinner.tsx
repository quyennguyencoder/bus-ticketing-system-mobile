import React from 'react'
import { View, Text, ActivityIndicator } from 'react-native'

export const Spinner = ({ label = 'Dang tai' }: { label?: string }) => (
  <View className="flex-row items-center justify-center py-4">
    <ActivityIndicator size="small" color="#0f766e" />
    <Text className="text-sm text-slate-500 dark:text-slate-400 ml-2">{label}</Text>
  </View>
)
