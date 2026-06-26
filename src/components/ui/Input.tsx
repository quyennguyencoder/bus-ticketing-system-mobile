import { TextInput, TextInputProps, View, Text } from 'react-native'

type InputProps = TextInputProps & {
  label: string
  error?: string
}

export const Input = ({ label, error, className = '', ...props }: InputProps) => (
  <View className={`mb-4 ${className}`}>
    <Text className="text-sm font-medium text-gray-700 mb-1">{label}</Text>
    <TextInput 
      className={`border p-3 rounded-lg bg-white ${error ? 'border-red-500' : 'border-gray-300'}`}
      placeholderTextColor="#9ca3af"
      {...props} 
    />
    {error ? <Text className="text-sm text-red-500 mt-1">{error}</Text> : null}
  </View>
)
