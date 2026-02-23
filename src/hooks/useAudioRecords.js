import { useState, useEffect } from "react";

export default function useAudioRecords(refreshInterval = 3000) {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const dataFolder = "/data/";

    const loadRecords = async () => {
      try {
        const indexResponse = await fetch(`${dataFolder}index.json?cacheBust=${Date.now()}`);
        if (!indexResponse.ok) {
          console.warn("No se pudo acceder a index.json");
          return;
        }

        const files = await indexResponse.json();
        if (!Array.isArray(files)) {
          console.warn("index.json no tiene el formato esperado");
          return;
        }

        // Cargar cada archivo listado
        const data = await Promise.all(
          files.map(async (file) => {
            try {
              const res = await fetch(`${dataFolder}${file}?cacheBust=${Date.now()}`);
              if (!res.ok) throw new Error(`Error al cargar ${file}`);
              const json = await res.json();
              return json;
            } catch (err) {
              console.warn(`No se pudo leer ${file}:`, err);
              return null;
            }
          })
        );

        // Filtrar los válidos
        setRecords(data.filter(Boolean));
      } catch (error) {
        console.error("Error al leer archivos de métricas:", error);
      }
    };

    // Cargar al inicio
    loadRecords();

    // Refrescar automáticamente
    const interval = setInterval(loadRecords, refreshInterval);
    return () => clearInterval(interval);
  }, [refreshInterval]);

  return records;
}