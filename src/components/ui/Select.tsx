import React, { useState } from 'react'
import { View, Text, TouchableOpacity, Modal, FlatList } from 'react-native'

export interface SelectOption {
  label: string
  value: string
}

export interface SelectProps {
  label: string
  value?: string
  options: SelectOption[]
  onChange?: (value: string) => void
  error?: string
  placeholder?: string
  className?: string
}

export const Select = ({
  label,
  value,
  options = [],
  onChange,
  error,
  placeholder = 'Chọn một mục...',
  className = '',
}: SelectProps) => {
  const [modalVisible, setModalVisible] = useState(false)

  const selectedOption = options.find((opt) => opt.value === value)

  const handleSelect = (val: string) => {
    if (onChange) {
      onChange(val)
    }
    setModalVisible(false)
  }

  return (
    <View className={`mb-4 w-full ${className}`}>
      <Text className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{label}</Text>

      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        className="w-full px-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg flex-row justify-between items-center"
      >
        <Text className="text-slate-900 dark:text-slate-100 text-sm">
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        <Text className="text-slate-400 dark:text-slate-500">▼</Text>
      </TouchableOpacity>

      {error ? (
        <Text className="text-xs text-red-500 mt-1">{error}</Text>
      ) : null}

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
          className="flex-1 justify-end bg-black/50"
        >
          <View className="bg-white dark:bg-slate-900 rounded-t-2xl p-4 max-h-[50%]">
            <View className="flex-row justify-between items-center pb-3 border-b border-slate-200 dark:border-slate-800 mb-2">
              <Text className="text-base font-bold text-slate-900 dark:text-slate-100">{label}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Đóng</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleSelect(item.value)}
                  className={`py-3 px-2 rounded-lg mb-1 flex-row justify-between items-center ${
                    item.value === value
                      ? 'bg-emerald-50 dark:bg-emerald-950/30'
                      : 'active:bg-slate-100 dark:active:bg-slate-800'
                  }`}
                >
                  <Text
                    className={`text-sm ${
                      item.value === value
                        ? 'font-semibold text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </Text>
                  {item.value === value && (
                    <Text className="text-emerald-600 dark:text-emerald-400 font-bold">✓</Text>
                  )}
                </TouchableOpacity>
              )}
              ListEmptyComponent={
                <View className="py-8 items-center">
                  <Text className="text-slate-400 dark:text-slate-500 text-sm">Không có lựa chọn nào</Text>
                </View>
              }
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  )
}
