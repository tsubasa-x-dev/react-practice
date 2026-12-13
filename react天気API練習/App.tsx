import { useState } from 'react';

// APIから必要なデータだけを型定義
type WeatherData = {
  cityName: string;
  temperature: number;
  windspeed: number;
};

export default function WeatherApp() {
  const [city, setCity] = useState<string>('Tokyo');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    setIsLoading(true);
    setError(null);

        try {
      // 1. 都市名から緯度・経度を取得
      const geoParams = new URLSearchParams({
        name: city,
        count: '1',
        language: 'ja',
      });
      const geoHost = 'geocoding-api.' + 'open-meteo.com';
      const geoRes = await fetch(`https://${geoHost}/v1/search?${geoParams}`);

      if (!geoRes.ok) throw new Error('都市情報の取得に失敗しました');
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('該当する都市が見つかりませんでした');
      }

      const { latitude, longitude, name } = geoData.results[0];

      // 2. 緯度・経度から現在の天気を取得
      const weatherParams = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current_weather: 'true',
      });
      const weatherHost = 'api.' + 'open-meteo.com';
      const weatherRes = await fetch(
        `https://${weatherHost}/v1/forecast?${weatherParams}`
      );

      if (!weatherRes.ok) throw new Error('天気情報の取得に失敗しました');
      const weatherData = await weatherRes.json();

    setWeather({
        cityName: name,
        temperature: weatherData.current_weather.temperature,
        windspeed: weatherData.current_weather.windspeed,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : '予期せぬエラーが発生しました');
      setWeather(null);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div>
      <form onSubmit={fetchWeather}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="都市名を入力 (例: Tokyo, Osaka)"
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? '検索中...' : '天気を調べる'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {weather && !isLoading && (
        <div>
          <h2>{weather.cityName}の現在の天気</h2>
          <p>気温: {weather.temperature} ℃</p>
          <p>風速: {weather.windspeed} km/h</p>
        </div>
      )}
    </div>
  );
}
