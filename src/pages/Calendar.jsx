import CalendarPage from "../components/calendar/CalendarPage";
import useAudioRecords from "../hooks/useAudioRecords";

export default function Calendar() {
  const records = useAudioRecords();
  return <CalendarPage records={records} />;
}