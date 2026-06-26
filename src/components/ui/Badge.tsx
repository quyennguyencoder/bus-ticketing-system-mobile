import React from 'react'
import { View, Text } from 'react-native'

interface BadgeProps {
  children: React.ReactNode
  tone?: 'success' | 'danger' | 'warning' | 'info' | 'neutral' | string
}

export const Badge = ({ children, tone = 'neutral' }: BadgeProps) => {
  let containerStyle = 'px-2.5 py-0.5 rounded-full self-start '
  let textStyle = 'text-xs font-semibold '

  switch (tone) {
    case 'success':
      containerStyle += 'bg-emerald-100 dark:bg-emerald-950/50'
      textStyle += 'text-emerald-800 dark:text-emerald-400'
      break
    case 'danger':
      containerStyle += 'bg-rose-100 dark:bg-rose-950/50'
      textStyle += 'text-rose-800 dark:text-rose-400'
      break
    case 'warning':
      containerStyle += 'bg-amber-100 dark:bg-amber-950/50'
      textStyle += 'text-amber-800 dark:text-amber-400'
      break
    case 'info':
      containerStyle += 'bg-sky-100 dark:bg-sky-950/50'
      textStyle += 'text-sky-800 dark:text-sky-400'
      break
    case 'neutral':
    default:
      containerStyle += 'bg-slate-100 dark:bg-slate-800/80'
      textStyle += 'text-slate-800 dark:text-slate-300'
      break
  }

  return (
    <View className={containerStyle}>
      {typeof children === 'string' || typeof children === 'number' ? (
        <Text className={textStyle}>{children}</Text>
      ) : (
        children
      )}
    </View>
  )
}
