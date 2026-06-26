import React from 'react'
import { View, Text } from 'react-native'
import { ChevronRight } from 'lucide-react-native'

export const BookingStepper = ({ currentStep }: { currentStep: number }) => {
  const steps = [
    { id: 1, label: 'Chọn chỗ ngồi' },
    { id: 2, label: 'Chọn điểm đón trả' },
    { id: 3, label: 'Xác nhận & Thanh toán' },
  ]

  return (
    <View style={{ 
      flexDirection: 'row', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      backgroundColor: '#fff', 
      paddingVertical: 12,
      paddingHorizontal: 8, 
      borderRadius: 12, 
      borderWidth: 1,
      borderColor: '#e2e8f0',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.02,
      shadowRadius: 3,
      elevation: 1,
    }}>
      {steps.map((step, index) => {
        const isActive = step.id <= currentStep;
        return (
          <View key={step.id} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ 
              flexDirection: 'row',
              alignItems: 'center', 
            }}>
              <View style={{ 
                width: 20, 
                height: 20, 
                borderRadius: 10, 
                backgroundColor: isActive ? '#0f766e' : '#f1f5f9', 
                alignItems: 'center', 
                justifyContent: 'center', 
                borderWidth: isActive ? 0 : 1,
                borderColor: '#cbd5e1',
                marginRight: 6
              }}>
                <Text style={{
                  fontSize: 11,
                  color: isActive ? '#fff' : '#64748b',
                  fontWeight: '600'
                }}>
                  {step.id}
                </Text>
              </View>
              <Text style={{
                fontSize: 12,
                fontWeight: '600',
                color: isActive ? '#0f766e' : '#64748b'
              }}>
                {step.label}
              </Text>
            </View>
            {index < steps.length - 1 && (
              <ChevronRight size={14} color="#94a3b8" style={{ marginLeft: 6, marginRight: 6 }} />
            )}
          </View>
        )
      })}
    </View>
  )
}
