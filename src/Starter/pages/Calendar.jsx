import { Quote } from "../../components/Text";
import { TextContent, Page } from "../../components/Section";
import CalendarComponent from "../../components/Calendar";
export default function Calendar() {
  return (
    <>
        <CalendarComponent
            EventsArray = {[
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
                title: 'Family Service',
                start: '11:00',
                end: '12:00',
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
            ]}
        />
    </>
  );
}