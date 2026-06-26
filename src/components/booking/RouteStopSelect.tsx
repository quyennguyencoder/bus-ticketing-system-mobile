import React from 'react'
import { RouteStopResponse } from '../../types/response'
import { Select } from '../ui/Select'

type RouteStopSelectProps = {
  label: string
  value?: string
  stops: RouteStopResponse[]
  onChange: (stop: RouteStopResponse | null) => void
}

export const RouteStopSelect = ({ label, value, stops, onChange }: RouteStopSelectProps) => {
  const options = [
    { label: 'Chọn điểm', value: '' },
    ...stops.map((stop) => ({
      label: `${stop.pointName} - ${stop.provinceName}`,
      value: stop.id,
    })),
  ]

  const handleChange = (selectedValue: string) => {
    const selectedStop = stops.find((stop) => stop.id === selectedValue) || null
    onChange(selectedStop)
  }

  return (
    <Select
      label={label}
      value={value || ''}
      options={options}
      onChange={handleChange}
    />
  )
}
