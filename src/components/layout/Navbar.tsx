import React from 'react'
import { View, Text } from 'react-native'

export const Navbar = () => {
  return (
    <View className="p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <Text className="text-slate-800 dark:text-slate-200 font-bold text-center">BusTicket</Text>
    </View>
  )
}
