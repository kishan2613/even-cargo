import { useState } from 'react'

const cities = {
  Delhi: '28.61,77.21',
  Aizawl: '23.73,92.72',
  Chandigarh: '30.73,76.78',
  Shimla: '31.10,77.17',
  Surat: '21.17,72.83',
  Bhubaneswar: '20.30,85.82',
}

export function FootprintMap() {
  const [city, setCity] = useState('Delhi')
  const marker = cities[city]
  const params = new URLSearchParams({ bbox: '67,7,98,37', layer: 'mapnik', marker })
  const [lat, lon] = marker.split(',')
  return <div className="footprint">
    <label htmlFor="map-city">Explore selected cities where we’ve worked</label>
    <select id="map-city" value={city} onChange={event => setCity(event.target.value)}>
      {Object.keys(cities).map(option => <option key={option}>{option}</option>)}
    </select>
    <iframe className="map" title={'Map of India highlighting ' + city} loading="lazy"
      src={'https://www.openstreetmap.org/export/embed.html?' + params} />
    <p className="map-caption"><a href={'https://www.openstreetmap.org/?mlat=' + lat + '&mlon=' + lon + '#map=6/' + lat + '/' + lon}>View {city} on OpenStreetMap ↗</a></p>
  </div>
}
