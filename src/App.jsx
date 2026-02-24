import {useState, useEffect} from 'react'
import './App.css'
import { MapContainer, TileLayer} from 'react-leaflet'
import Markerposition from './components/markerposition.jsx'
import 'leaflet/dist/leaflet.css'

function App() {
  
  const [address, setAddress] = useState(null)
  const [ipAddress, setIpAddress] = useState("")
  const checkIpAddress =
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/gi
  const checkDomain =
    /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9](?:\.[a-zA-Z]{2,})+/

  useEffect(() => {
    try {
      const getInitialData = async () => {
        const res = await fetch(`https://geo.ipify.org/api/v2/country,city?apiKey=${import.meta.env.VITE_API_KEY}&ipAddress=192.212.174.101`)
        const data = await res.json()
        setAddress(data)
      }

      getInitialData()

    } catch(error) {
      console.trace(error)
    }
  }, [])

  async function getEnteredAddress() {
    const res = await fetch(`https://geo.ipify.org/api/v2/country,city?apiKey=${import.meta.env.VITE_API_KEY}&${
      checkIpAddress.test(ipAddress) ? `ipAddress=${ipAddress}` : checkDomain.test(ipAddress) ? `domain=${ipAddress}` : ""
    }`)
    const data = await res.json()
    setAddress(data)
  }

 // const position = [address.location.lat, address.location.lng]

  function handleSubmit(e) {
    e.preventDefault()
    getEnteredAddress()
    setIpAddress("")
  }

  return (
    <>
      <main className="container">
        <section className="header-section">
          <div className="header-input">
            <picture>
              <source media="(max-width: 1024px)" srcSet="./images/pattern-bg-desktop.png" />
              <img src="./images/pattern-bg-mobile.png" alt="Background image" />
            </picture>
            <h1>IP Address Tracker</h1>
            <form 
              onSubmit={handleSubmit}
              autoComplete="off"
            >
              <input 
                type="text" 
                placeholder="Search for any IP address or domain"
                value={ipAddress}
                onChange={(e) => setIpAddress(e.target.value)}
                required
              />
                    
              <button >
                <img src="./images/icon-arrow.svg" alt="Search arrow" />
              </button>
            </form>
          </div>
                  
          {address && 
            <>
              <section className="search-section">
                <div>
                  <h4>IP ADDRESS</h4>
                  <p>{address.ip}</p>
                </div>

                <div>
                  <h4>LOCATION</h4>
                  <p>{address.location.city}, {address.location.region}</p>
                </div>

                <div>
                  <h4>TIMEZONE</h4>
                  <p>UTC {address.location.timezone}</p>
                </div>

                <div>
                  <h4>ISP</h4>
                  <p>{address.isp}</p>
                </div>

              </section>

              <div className="map-section">
                <MapContainer 
                  center={[address.location.lat, address.location.lng]} 
                  zoom={13} 
                  scrollWheelZoom={true}
                  style={{ height: "1000px", width: "100%" }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Markerposition address={address} />
                </MapContainer>
              </div>
            </>
          } 
        </section>
      </main>
    </>
  )
}

export default App
