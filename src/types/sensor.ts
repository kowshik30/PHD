export interface SensorData {
  temperature?: number;
  Temperature?: number;
  humidity?: number;
  Humidity?: number;
  Humidify?: number;
  Light_Intensity?: number;
  Light?: number;
  Lux?: number;
  ph?: number;
  Ph?: number;
  updatedAt?: number;
  updated_at?: number;
  updatedAtMillis?: number;
  ImageURL?: string;
  imageURL?: string;
  image?: string;
}

export interface SensorReading {
  deviceId: string;
  temperature: number | null;
  humidity: number | null;
  lightIntensity: number | null;
  ph: number | null;
  updatedAt: number | null;
  imageUrl: string | null;
}
