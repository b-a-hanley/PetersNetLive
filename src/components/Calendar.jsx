import { useMemo, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendarAlt, faClock } from '@fortawesome/free-regular-svg-icons'
import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { ButtonGroup } from './Button'
import { DefaultBanner } from './Text'
import { RRule } from 'rrule'

/*
const EventsArray = [
    {
      title: 'Traditional Service',
      start: '09:00',
      end: '10:00',
      location: 'Main Hall',
      rrule: {
        freq: 'WEEKLY',
        byweekday: ['SU'],
        dtstart: '2026-05-10T09:00:00'
      }
    },
    {
      title: 'Choir Practice',
      start: '18:30',
      end: '19:30',
      location: 'Music Room',
      rrule: {
        freq: 'WEEKLY',
        byweekday: ['FR'],
        dtstart: '2026-05-08T18:30:00'
      }
    }
]
*/
export default function CalendarComponent({ EventsArray }) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState('month')

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const weekdayMap = {
    MO: RRule.MO,
    TU: RRule.TU,
    WE: RRule.WE,
    TH: RRule.TH,
    FR: RRule.FR,
    SA: RRule.SA,
    SU: RRule.SU
  }

  const freqMap = {
    DAILY: RRule.DAILY,
    WEEKLY: RRule.WEEKLY,
    MONTHLY: RRule.MONTHLY,
    YEARLY: RRule.YEARLY
  }

  const hydratedEvents = useMemo(() => {
    return EventsArray.map((event) => ({
      ...event,
      rule: new RRule({
        ...event.rrule,
        freq: freqMap[event.rrule.freq],
        byweekday: event.rrule.byweekday?.map(
          (day) => weekdayMap[day]
        ),
        dtstart: new Date(event.rrule.dtstart)
      })
    }))
  }, [])

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const monthStart = new Date(year, month, 1)
  const monthEnd = new Date(year, month + 1, 0, 23, 59, 59)

  const expandedEvents = useMemo(() => {
    return hydratedEvents.flatMap((event) => {
      return event.rule
        .between(monthStart, monthEnd, true)
        .map((date) => ({
          ...event,
          occurrenceDate: date,
          dateKey: `${date.getFullYear()}-${String(
            date.getMonth() + 1
          ).padStart(2, '0')}-${String(
            date.getDate()
          ).padStart(2, '0')}`
        }))
    })
  }, [hydratedEvents, monthStart, monthEnd])

  const eventsByDate = useMemo(() => {
    return expandedEvents.reduce((acc, event) => {
      if (!acc[event.dateKey]) {
        acc[event.dateKey] = []
      }

      acc[event.dateKey].push(event)

      return acc
    }, {})
  }, [expandedEvents])

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const calendarDays = []

  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null)
  }

  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i)
  }

  const changeDate = (direction) => {
    if (view === 'month') {
      setCurrentDate(new Date(year, month + direction, 1))
    }

    if (view === 'week') {
      const newDate = new Date(currentDate)

      newDate.setDate(currentDate.getDate() + direction * 7)

      setCurrentDate(newDate)
    }

    if (view === 'day') {
      const newDate = new Date(currentDate)

      newDate.setDate(currentDate.getDate() + direction)

      setCurrentDate(newDate)
    }
  }

  const monthName = currentDate.toLocaleString('default', {
    month: 'long'
  })

  const today = new Date()

  const weekDays = useMemo(() => {
    const start = new Date(currentDate)

    start.setDate(currentDate.getDate() - currentDate.getDay())

    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(start)

      date.setDate(start.getDate() + i)

      return date
    })
  }, [currentDate])

  const renderEvent = (event, compact = false) => (
    <div
      key={`${event.title}-${event.start}-${event.dateKey}`}
      className="min-w-0 rounded-xl bg-zinc-100 px-3 py-3 text-zinc-700"
    >
      <p className="line-clamp-2 break-words text-xs font-semibold">
        {event.title}
      </p>

      <p className="mt-1 flex items-center gap-1 text-xs opacity-80">
        <FontAwesomeIcon icon={faClock} />
        {event.start} - {event.end}
      </p>

      {!compact && (
        <p className="mt-1 flex items-center gap-1 text-xs opacity-80">
          <FontAwesomeIcon icon={faLocationDot} />
          {event.location}
        </p>
      )}
    </div>
  )

  const renderEventAlt = (event) => (
    <div className="mt-1 space-y-1">
      <div className="rounded-xl bg-primary py-2 md:px-3">
        <p className="line-clamp-2 break-words text-xs font-semibold text-white">
          {event.title}
        </p>
      </div>
    </div>
  )

  return (
    <div className="py-3 pb-6">
      <div className="rounded-2xl bg-section-background p-1 shadow-xl md:p-6">
        <DefaultBanner>Calendar</DefaultBanner>

        <div className="mb-6 flex flex-col gap-4 px-3 lg:flex-row lg:items-center lg:justify-between">
          <ButtonGroup
            text=""
            orientation="horizontal"
            buttonArray={[
              {
                text: 'Previous',
                onClick: () => changeDate(-1)
              },
              {
                text: `${monthName} ${year}`,
                active: true
              },
              {
                text: 'Next',
                onClick: () => changeDate(1)
              }
            ]}
          />

          <ButtonGroup
            text=""
            orientation="horizontal"
            buttonArray={[
              {
                text: 'Month',
                onClick: () => setView('month'),
                active: view === 'month'
              },
              {
                text: 'Week',
                onClick: () => setView('week'),
                active: view === 'week'
              },
              {
                text: 'Day',
                onClick: () => setView('day'),
                active: view === 'day'
              },
              {
                text: 'List',
                onClick: () => setView('list'),
                active: view === 'list'
              }
            ]}
          />
        </div>

        {view === 'month' && (
          <>
            <div className="grid grid-cols-7 gap-1 md:gap-4">
              {days.map((day) => (
                <div
                  key={day}
                  className="rounded-xl bg-zinc-50 py-2 text-center text-[10px] font-semibold text-zinc-600 md:text-sm"
                >
                  <span className="hidden sm:inline">{day}</span>
                  <span className="sm:hidden">{day[0]}</span>
                </div>
              ))}
            </div>

            <div className="mt-2 grid grid-cols-7 gap-1 md:gap-4">
              {calendarDays.map((date, index) => {
                if (!date) {
                  return (
                    <div
                      key={`empty-${index}`}
                      className="min-h-[80px] md:min-h-[140px]"
                    />
                  )
                }

                const dateKey = `${year}-${String(
                  month + 1
                ).padStart(2, '0')}-${String(date).padStart(2, '0')}`

                const dayEvents = eventsByDate[dateKey]

                const isToday =
                  today.getDate() === date &&
                  today.getMonth() === month &&
                  today.getFullYear() === year

                return (
                  <div
                    key={date}
                    className="min-h-[80px] rounded-xl border border-zinc-200 bg-white py-2 transition md:min-h-[140px] md:rounded-3xl md:px-3"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`mb-3 px-1 text-xs font-bold md:text-lg ${
                          isToday
                            ? 'rounded-2xl bg-primary text-white'
                            : ''
                        }`}
                      >
                        {date}
                      </span>
                    </div>

                    <div className="block md:hidden">
                      {dayEvents?.map((event) =>
                        renderEventAlt(event)
                      )}
                    </div>

                    <div className="hidden space-y-3 md:block">
                      {dayEvents ? (
                        dayEvents.map((event) =>
                          renderEvent(event)
                        )
                      ) : (
                        <p className="text-sm text-zinc-400">
                          No events
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}

        {view === 'week' && (
          <div className="px-3">
            <div className="grid gap-4 md:grid-cols-7">
              {weekDays.map((date) => {
                const dateKey = `${date.getFullYear()}-${String(
                  date.getMonth() + 1
                ).padStart(2, '0')}-${String(
                  date.getDate()
                ).padStart(2, '0')}`

                const dayEvents = eventsByDate[dateKey]

                return (
                  <div
                    key={dateKey}
                    className="rounded-2xl border border-zinc-200 bg-white p-4"
                  >
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-zinc-500">
                        {days[date.getDay()]}
                      </p>

                      <p className="text-2xl font-bold text-zinc-900">
                        {date.getDate()}
                      </p>
                    </div>

                    <div className="space-y-2">
                      {dayEvents ? (
                        dayEvents.map((event) =>
                          renderEvent(event)
                        )
                      ) : (
                        <p className="text-sm text-zinc-400">
                          No events
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {view === 'day' && (
          <div className="px-3">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6">
              <div className="mb-6">
                <p className="text-sm text-zinc-500">
                  {days[currentDate.getDay()]}
                </p>

                <h2 className="text-3xl font-bold text-zinc-900">
                  {currentDate.getDate()} {monthName}
                </h2>
              </div>

              <div className="space-y-3">
                {eventsByDate[
                  `${currentDate.getFullYear()}-${String(
                    currentDate.getMonth() + 1
                  ).padStart(2, '0')}-${String(
                    currentDate.getDate()
                  ).padStart(2, '0')}`
                ] ? (
                  eventsByDate[
                    `${currentDate.getFullYear()}-${String(
                      currentDate.getMonth() + 1
                    ).padStart(2, '0')}-${String(
                      currentDate.getDate()
                    ).padStart(2, '0')}`
                  ].map((event) => renderEvent(event))
                ) : (
                  <p className="text-zinc-400">
                    No events scheduled
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {view === 'list' && (
          <div className="px-3">
            <div className="space-y-3">
              {expandedEvents.map((event) => (
                <div
                  key={`${event.dateKey}-${event.title}`}
                  className="rounded-2xl border border-zinc-200 bg-white p-4"
                >
                  <div className="mb-2">
                    <h3 className="line-clamp-2 break-words text-lg font-bold text-zinc-900">
                      {event.title}
                    </h3>
                  </div>

                  <div className="space-y-1 text-sm text-zinc-600">
                    <p className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faCalendarAlt} />
                      {event.dateKey}
                    </p>

                    <p className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faClock} />
                      {event.start} - {event.end}
                    </p>

                    <p className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faLocationDot} />
                      {event.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}