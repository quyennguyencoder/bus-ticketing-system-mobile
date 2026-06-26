import React, { ReactNode } from 'react'
import { View, Text } from 'react-native'

export const EmptyState = ({ title, children }: { title: string; children?: ReactNode }) => (
  <View className="py-8 px-4 items-center justify-center">
    <Text className="text-lg font-bold text-slate-700 dark:text-slate-300 text-center mb-2">
      {title}
    </Text>
    {children ? (
      typeof children === 'string' || typeof children === 'number' ? (
        <Text className="text-sm text-slate-500 dark:text-slate-400 text-center">
          {children}
        </Text>
      ) : (
        children
      )
    ) : null}
  </View>
)
