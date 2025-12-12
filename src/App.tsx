import { useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue } from "firebase/database";
import SensorCard from "./components/SensorCard";
import { type SensorData, type SensorReading } from "./types/sensor";
import "./App.css";

const firebaseConfig = {
  apiKey: "AIzaSyA6sbgEfeTBvT_zQbdJtErAzK_8s7rcO",
  authDomain: "myproject-d8e61.firebaseapp.com",
  databaseURL: "https://myproject-d8e61-default-rtdb.firebaseio.com",
  projectId: "myproject-d8e61",
  storageBucket: "myproject-d8e61.firebasestorage.app",
  messagingSenderId: "270167245798",
  appId: "1:270167245798:web:b38511a3b10deaf5d9cc27",
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

function App() {
  const [readings, setReadings] = useState<SensorReading[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const sensorsRef = ref(database, "sensors");

    const unsubscribe = onValue(
      sensorsRef,
      (snapshot) => {
        try {
          const data = snapshot.val();

          if (!data) {
            setReadings([]);
            setLoading(false);
            return;
          }

          const parsedReadings: SensorReading[] = Object.entries(data).map(
            ([deviceId, sensorData]) => {
              const sd = sensorData as SensorData;

              return {
                deviceId,
                temperature: sd.temperature ?? sd.Temperature ?? null,
                humidity: sd.humidity ?? sd.Humidity ?? sd.Humidify ?? null,
                lightIntensity:
                  sd.Light_Intensity ?? sd.Light ?? sd.Lux ?? null,
                ph: sd.ph ?? sd.Ph ?? null,
                updatedAt:
                  sd.updatedAt ?? sd.updated_at ?? sd.updatedAtMillis ?? null,
                imageUrl: sd.ImageURL ?? sd.imageURL ?? sd.image ?? null,
              };
            }
          );

          setReadings(parsedReadings);
          setLoading(false);
          setError(null);
        } catch (err) {
          console.error("Error parsing sensor data:", err);
          setError("Failed to parse sensor data");
          setLoading(false);
        }
      },
      (err) => {
        console.error("Firebase error:", err);
        setError(`Database error: ${err.message}`);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>
            <span className="plant-icon highlight-green">🌱</span> UV
            Hydroponics plant Monitoring System
          </h1>
          <p className="project-description">
            Real-time monitoring of plant growth in UV hydroponics chamber. This
            system tracks environmental parameters including temperature,
            humidity, light intensity, and pH levels, along with visual
            documentation of plant development.
          </p>
          <div className="tech-info">
            <span className="tech-badge">ESP32 Sensors</span>
            <span className="tech-badge">Raspberry Pi Camera</span>
            <span className="tech-badge">Real-time Firebase</span>
          </div>
        </div>
      </header>

      <main className="app-main">
        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading sensor data...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && readings.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">📡</span>
            <h2>No Devices Connected</h2>
            <p>Waiting for sensor data from Raspberry Pi devices...</p>
          </div>
        )}

        {!loading && !error && readings.length > 0 && (
          <div className="sensor-grid">
            {readings.map((reading) => (
              <SensorCard key={reading.deviceId} reading={reading} />
            ))}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>PhD Research Project - Plant Growth Monitoring System</p>
        <p className="footer-note">
          Monitoring optimal conditions: Temperature 18-26°C • Humidity 60-80% •
          pH 5.5-6.5
        </p>
      </footer>
    </div>
  );
}

export default App;
