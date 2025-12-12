import { type SensorReading } from "../types/sensor";
import "./SensorCard.css";

interface SensorCardProps {
  reading: SensorReading;
}

export default function SensorCard({ reading }: SensorCardProps) {
  const formatValue = (value: number | null, decimals = 1): string => {
    if (value === null) return "—";
    return value.toFixed(decimals);
  };

  const formatTime = (timestamp: number | null): string => {
    if (!timestamp) return "—";
    try {
      return new Date(timestamp).toLocaleString();
    } catch {
      return "—";
    }
  };

  const getHealthStatus = () => {
    // Optimal ranges for hydroponic plant growth
    const tempOk =
      reading.temperature !== null &&
      reading.temperature >= 18 &&
      reading.temperature <= 26;
    const humidityOk =
      reading.humidity !== null &&
      reading.humidity >= 60 &&
      reading.humidity <= 80;
    const phOk = reading.ph !== null && reading.ph >= 5.5 && reading.ph <= 6.5;

    if (tempOk && humidityOk && phOk) return "optimal";
    if (!tempOk || !humidityOk || !phOk) return "warning";
    return "unknown";
  };

  const getHealthDescription = () => {
    const status = getHealthStatus();
    if (status === "optimal") {
      return "All environmental parameters are within optimal range for hydroponic plant growth.";
    }
    if (status === "warning") {
      const issues = [];
      if (
        reading.temperature !== null &&
        (reading.temperature < 18 || reading.temperature > 26)
      ) {
        issues.push("temperature");
      }
      if (
        reading.humidity !== null &&
        (reading.humidity < 60 || reading.humidity > 80)
      ) {
        issues.push("humidity");
      }
      if (reading.ph !== null && (reading.ph < 5.5 || reading.ph > 6.5)) {
        issues.push("pH level");
      }
      return `Attention needed: ${issues.join(", ")} outside optimal range.`;
    }
    return "Monitoring environmental conditions...";
  };

  return (
    <div className={`sensor-card status-${getHealthStatus()}`}>
      <div className="card-header">
        <h2>{reading.deviceId}</h2>
        <div className="status-badge">{getHealthStatus()}</div>
      </div>

      <div className="card-body">
        <div className="image-section">
          {reading.imageUrl ? (
            <img
              src={reading.imageUrl}
              alt={`${reading.deviceId} plant growth`}
              className="plant-image"
            />
          ) : (
            <div className="no-image">
              <span>📷</span>
              <p>No image available</p>
            </div>
          )}
        </div>

        <div className="metrics-section">
          <div className="metric">
            <span className="metric-icon">🌡️</span>
            <div className="metric-content">
              <span className="metric-label">Temperature</span>
              <span className="metric-value">
                {formatValue(reading.temperature)}°C
              </span>
            </div>
          </div>

          <div className="metric">
            <span className="metric-icon">💧</span>
            <div className="metric-content">
              <span className="metric-label">Humidity</span>
              <span className="metric-value">
                {formatValue(reading.humidity)}%
              </span>
            </div>
          </div>

          <div className="metric">
            <span className="metric-icon">💡</span>
            <div className="metric-content">
              <span className="metric-label">Light Intensity</span>
              <span className="metric-value">
                {formatValue(reading.lightIntensity)} lux
              </span>
            </div>
          </div>

          <div className="metric">
            <span className="metric-icon">⚗️</span>
            <div className="metric-content">
              <span className="metric-label">pH Level</span>
              <span className="metric-value">{formatValue(reading.ph, 2)}</span>
            </div>
          </div>
        </div>

        <div className="health-description">
          <p>{getHealthDescription()}</p>
        </div>

        <div className="card-footer">
          <span className="last-update">
            Last updated: {formatTime(reading.updatedAt)}
          </span>
        </div>
      </div>
    </div>
  );
}
