import { useState, useEffect } from "react";
import axios from "axios";
import GeoCard from "../components/GeoCard";
import HistoryList from "../components/HistoryList";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";

function ChangeMapView({ center }) {

  const map = useMap();
  map.setView(center, 10);

  return null;

}

export default function Home() {

  const [geo, setGeo] = useState({});
  const [ip, setIp] = useState("");
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  const loadUserGeo = async () => {
    const res = await axios.get("https://ipinfo.io/geo");
    setGeo(res.data);
  };

    const searchIP = async () => {

    const valid = /^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)(\.|$)){4}$/;
    if (!valid.test(ip)) {
      setError("Invalid IP Address");
      return;
    }
    setError("");

    const res = await axios.get(`https://ipinfo.io/${ip}/geo`);
    setGeo(res.data);
    setHistory([...history, ip]);
  };

    const clearSearch = () => {
    setIp("");
    loadUserGeo();
  };

    const logout = () => {

    localStorage.removeItem("token");
    window.location = "/login";
  };

  useEffect(() => {
    loadUserGeo();
  }, []);

  const selectHistoryIP = async (ip) => {

  const res = await axios.get(`https://ipinfo.io/${ip}/geo`);
  setGeo(res.data);

};



  return (

    <div
      style={{
        padding: "40px",
        background: "#f4f6f9",
        minHeight: "100vh"
      }}>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>

        <h2>IP Geolocation Dashboard</h2>

        <button
          style={{
            padding: "8px 15px",
            background: "#e74c3c",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
          onClick={logout}>
          Logout
        </button>
      </div>

      <div style={{display:"flex",justifyContent:"center",alignItems:"center",background:"#f4f6f9"}}>

        <input
          placeholder="Enter IP Address"
          value={ip}
          style={{
            padding: "10px",
            marginRight: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px"
          }}
          onChange={(e) => setIp(e.target.value)}/>

        <button
          style={{
            padding: "10px 15px",
            marginRight: "10px",
            background: "#4a6cf7",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
          onClick={searchIP}>
          Search
        </button>

        <button
          style={{
            padding: "10px 15px",
            background: "#777",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
          onClick={clearSearch}>
          Clear
        </button>

      </div>

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {error}
        </p>
      )}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          alignItems: "stretch"
        }}>

        <div
          style={{
            flex: "1",
            display: "flex"
          }}>
          <GeoCard geo={geo} />
        </div>

        <div style={{ flex: "2" }}>
          {geo.loc && (
            <MapContainer
              center={geo.loc.split(",")}
              zoom={10}
              style={{
                height: "500px",
                width: "100%",
                borderRadius: "8px"
              }}>

              <ChangeMapView center={geo.loc.split(",")} />
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
              <Marker position={geo.loc.split(",")}>
                <Popup>
                  IP Location
                </Popup>
              </Marker>
            </MapContainer>
          )}
        </div>
      </div>

      <div
        style={{
          marginTop: "25px",
          maxHeight: "250px",
        }}>

        <HistoryList
        history={history}
        setHistory={setHistory}
        onSelectIP={selectHistoryIP}
        />
      </div>
    </div>
  );
}