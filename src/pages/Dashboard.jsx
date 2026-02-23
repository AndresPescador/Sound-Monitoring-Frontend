import DashboardPage from "../features/dashboard/DashboardPage";
import useAudioRecords from "../hooks/useAudioRecords";

export default function Dashboard() {
  const records = useAudioRecords();

  console.log("Datos cargados desde .txt:", records);

  return <DashboardPage data={records} />;
}