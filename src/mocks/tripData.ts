export interface NoSignalPeriod {
  start: string
  end: string
}

export interface Trip {
  id: string
  nextCheckIn: string
  checkInTime: string
  tripName: string
  etaAtHome: string
  noSignalPeriod: NoSignalPeriod
  emergencyContact: string
}

export const trips: Trip[] = [
  {
    id: 'trip-1',
    nextCheckIn: '3/4',
    checkInTime: '20:30',
    tripName: 'Yellowstone 7-day Self-drive',
    etaAtHome: '9:00 p.m., 30th Jul, 2026',
    noSignalPeriod: {
      start: '27th Jul, 2026',
      end: '29th Jul, 2026',
    },
    emergencyContact: 'Victoria',
  },
  {
    id: 'trip-2',
    nextCheckIn: '3/4',
    checkInTime: '20:30',
    tripName: 'Yellowstone 7-day Self-drive',
    etaAtHome: '9:00 p.m., 30th Jul, 2026',
    noSignalPeriod: {
      start: '27th Jul, 2026',
      end: '29th Jul, 2026',
    },
    emergencyContact: 'Victoria',
  },
]
