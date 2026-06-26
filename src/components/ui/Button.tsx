import { ReactNode } from 'react'
import { TouchableOpacity, Text, TouchableOpacityProps, View } from 'react-native'

type ButtonProps = TouchableOpacityProps & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  icon?: ReactNode
  title?: string
  children?: ReactNode
}

export const Button = ({ className = '', variant = 'primary', icon, title, children, ...props }: ButtonProps) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'primary': return 'bg-blue-600'
      case 'secondary': return 'bg-gray-200'
      case 'ghost': return 'bg-transparent'
      case 'danger': return 'bg-red-600'
      default: return 'bg-blue-600'
    }
  }

  const getTextClass = () => {
    switch (variant) {
      case 'primary':
      case 'danger': return 'text-white'
      case 'secondary': return 'text-gray-900'
      case 'ghost': return 'text-blue-600'
      default: return 'text-white'
    }
  }

  return (
    <TouchableOpacity 
      className={`flex-row items-center justify-center p-3 rounded-lg ${getVariantClass()} ${className}`} 
      {...props}
    >
      {icon && <View className="mr-2">{icon}</View>}
      {title ? (
        <Text className={`font-semibold ${getTextClass()}`}>{title}</Text>
      ) : (
        typeof children === 'string' ? <Text className={`font-semibold ${getTextClass()}`}>{children}</Text> : children
      )}
    </TouchableOpacity>
  )
}
