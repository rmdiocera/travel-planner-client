import { parseTime } from '@internationalized/date'

export function formatTime(time: string | null): string | null {
  if (time) {
    const parsedTime = parseTime(time)
    
    const period = parsedTime.hour >= 12 ? 'PM' : 'AM'
    const hour = parsedTime.hour % 12 || 12
    const minute = String(parsedTime.minute).padStart(2, '0')

    return `${hour}:${minute} ${period}`;
  }

  return null
}

// True when the stops that have a start time aren't in start-time order. Untimed stops are ignored,
// and equal times count as in order.
export function timesOutOfOrder(stops: { start_time: string | null }[]): boolean {
  const times = stops.map(stop => stop.start_time).filter((time): time is string => !!time)
  return times.some((time, index) => index > 0 && time < times[index - 1]!)
}
