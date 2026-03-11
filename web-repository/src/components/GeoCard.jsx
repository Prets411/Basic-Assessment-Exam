export default function GeoCard({ geo }) {

  return (

    <div
      style={{
        width: "100%",
        padding:"20px",
        borderRadius:"8px",
        background:"#fff",
        boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
      }}
    >

      <h3>Geo Information</h3>

      <p><b>IP:</b> {geo.ip}</p>
      <p><b>City:</b> {geo.city}</p>
      <p><b>Region:</b> {geo.region}</p>
      <p><b>Country:</b> {geo.country}</p>
      <p><b>Location:</b> {geo.loc}</p>
      <p><b>Timezone:</b> {geo.timezone}</p>

    </div>

  )

}