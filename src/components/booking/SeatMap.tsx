import React, { useState, useMemo } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { SeatStatus } from '../../types/enums'
import { SeatResponse } from '../../types/response'
import { Compass } from 'lucide-react-native'

type SeatMapProps = {
  seats: SeatResponse[]
  selectedSeatIds: string[]
  onToggle: (seat: SeatResponse) => void
}

export const SeatMap = ({ seats, selectedSeatIds, onToggle }: SeatMapProps) => {
  const [activeDeckTab, setActiveDeckTab] = useState<'lower' | 'upper'>('lower')

  // Sort seats alphanumeric (e.g. A01, A02, B01...)
  const sortedSeats = useMemo(() => {
    return [...seats].sort((a, b) => 
      a.seatCode.localeCompare(b.seatCode, undefined, { numeric: true, sensitivity: 'base' })
    )
  }, [seats])

  // Partition seats into Lower Deck (starts with A) and Upper Deck (starts with B)
  const { lowerDeck, upperDeck } = useMemo(() => {
    const lower: SeatResponse[] = []
    const upper: SeatResponse[] = []

    const hasLetterPrefix = sortedSeats.some(s => {
      const firstChar = s.seatCode.charAt(0).toUpperCase()
      return isNaN(Number(firstChar))
    })

    if (hasLetterPrefix) {
      sortedSeats.forEach(seat => {
        const firstChar = seat.seatCode.charAt(0).toUpperCase()
        if (firstChar === 'B' || firstChar === 'T') { // B or T for upper
          upper.push(seat)
        } else {
          lower.push(seat)
        }
      })
    } else {
      // Split half-half if no prefix and many seats
      if (sortedSeats.length > 20) {
        const half = Math.ceil(sortedSeats.length / 2)
        lower.push(...sortedSeats.slice(0, half))
        upper.push(...sortedSeats.slice(half))
      } else {
        lower.push(...sortedSeats)
      }
    }
    return { lowerDeck: lower, upperDeck: upper }
  }, [sortedSeats])

  // Split deck seats into rows of 3 columns
  const getRowsOf3 = (deckSeats: SeatResponse[]) => {
    const rows: SeatResponse[][] = []
    for (let i = 0; i < deckSeats.length; i += 3) {
      rows.push(deckSeats.slice(i, i + 3))
    }
    return rows
  }

  const lowerRows = useMemo(() => getRowsOf3(lowerDeck), [lowerDeck])
  const upperRows = useMemo(() => getRowsOf3(upperDeck), [upperDeck])

  const renderSeat = (seat: SeatResponse) => {
    const isSelected = selectedSeatIds.includes(seat.id)
    const isDisabled = seat.status !== SeatStatus.AVAILABLE

    let bgColor = 'bg-slate-50 border-slate-300 dark:bg-slate-800 dark:border-slate-700'
    let textColor = 'text-slate-700 dark:text-slate-300'
    let headrestColor = 'bg-slate-300 dark:bg-slate-600'

    if (isSelected) {
      bgColor = 'bg-teal-700 border-teal-700 dark:bg-teal-600 dark:border-teal-600'
      textColor = 'text-white'
      headrestColor = 'bg-teal-900'
    } else if (seat.status === SeatStatus.SOLD) {
      bgColor = 'bg-rose-100 border-rose-300 dark:bg-rose-950/20 dark:border-rose-900'
      textColor = 'text-rose-700 dark:text-rose-400'
      headrestColor = 'bg-rose-300 dark:bg-rose-800'
    } else if (seat.status === SeatStatus.HOLDING) {
      bgColor = 'bg-amber-50 border-amber-300 dark:bg-amber-950/20 dark:border-amber-900'
      textColor = 'text-amber-700 dark:text-amber-400'
      headrestColor = 'bg-amber-300 dark:bg-amber-800'
    }

    return (
      <TouchableOpacity
        key={seat.id}
        disabled={isDisabled}
        onPress={() => onToggle(seat)}
        className={`w-[30%] aspect-square rounded-t-xl rounded-b-md border-2 items-center justify-center relative p-1 ${bgColor}`}
      >
        <View className={`w-3/5 h-1.5 rounded-t rounded-b-sm absolute top-1 opacity-70 ${headrestColor}`} />
        <Text className={`text-xs font-extrabold mt-1 ${textColor}`}>
          {seat.seatCode}
        </Text>
      </TouchableOpacity>
    )
  }

  const renderDeckGrid = (rows: SeatResponse[][], isLowerDeck: boolean) => {
    return (
      <View className="bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-800 rounded-[24px] p-5 w-full max-w-[300px] mx-auto shadow-sm relative">
        <View className="h-2 bg-slate-700 dark:bg-slate-800 rounded-t-md mb-4" />

        {isLowerDeck && (
          <View className="flex-row justify-between items-center pb-3 border-b-2 border-dashed border-slate-200 dark:border-slate-800 mb-4">
            <View className="flex-row items-center space-x-1.5">
              <Compass size={20} color="#475569" />
              <Text className="text-xs font-semibold text-slate-500">Tài xế</Text>
            </View>
            <Text className="text-xs font-semibold text-slate-500">Cửa lên xuống</Text>
          </View>
        )}

        <View className="flex-col space-y-4">
          {rows.map((row, idx) => (
            <View key={idx} className="flex-row justify-between items-center">
              {row[0] ? renderSeat(row[0]) : <View className="w-[30%] aspect-square" />}
              {row[1] ? renderSeat(row[1]) : <View className="w-[30%] aspect-square" />}
              {row[2] ? renderSeat(row[2]) : <View className="w-[30%] aspect-square" />}
            </View>
          ))}
        </View>

        <View className="h-2.5 bg-slate-300 dark:bg-slate-800 rounded-b-xl mt-4" />
      </View>
    )
  }

  return (
    <View className="flex-col space-y-4 w-full">
      {upperDeck.length > 0 && (
        <View className="flex-row justify-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl max-w-[300px] mx-auto w-full mb-2">
          <TouchableOpacity
            onPress={() => setActiveDeckTab('lower')}
            className={`flex-1 py-2 rounded-lg items-center ${
              activeDeckTab === 'lower' ? 'bg-white dark:bg-slate-900 shadow-sm' : ''
            }`}
          >
            <Text
              className={`text-xs font-bold ${
                activeDeckTab === 'lower'
                  ? 'text-teal-700 dark:text-teal-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Tầng Dưới
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveDeckTab('upper')}
            className={`flex-1 py-2 rounded-lg items-center ${
              activeDeckTab === 'upper' ? 'bg-white dark:bg-slate-900 shadow-sm' : ''
            }`}
          >
            <Text
              className={`text-xs font-bold ${
                activeDeckTab === 'upper'
                  ? 'text-teal-700 dark:text-teal-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Tầng Trên
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <View className="items-center">
        {upperDeck.length > 0 ? (
          activeDeckTab === 'lower' ? (
            <View className="flex-col items-center w-full">
              <Text className="text-xs font-extrabold text-slate-500 mb-3 tracking-widest uppercase">
                TẦNG DƯỚI (Lower Deck)
              </Text>
              {renderDeckGrid(lowerRows, true)}
            </View>
          ) : (
            <View className="flex-col items-center w-full">
              <Text className="text-xs font-extrabold text-slate-500 mb-3 tracking-widest uppercase">
                TẦNG TRÊN (Upper Deck)
              </Text>
              {renderDeckGrid(upperRows, false)}
            </View>
          )
        ) : (
          <View className="flex-col items-center w-full">
            <Text className="text-xs font-extrabold text-slate-500 mb-3 tracking-widest uppercase">
              SƠ ĐỒ GHẾ
            </Text>
            {renderDeckGrid(lowerRows, true)}
          </View>
        )}
      </View>
    </View>
  )
}
