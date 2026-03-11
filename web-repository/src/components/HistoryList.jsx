import { useState } from "react";

export default function HistoryList({ history, setHistory, onSelectIP }) {

  const [selected, setSelected] = useState([]);

  const toggleSelect = (index) => {

    if (selected.includes(index)) {

      setSelected(selected.filter(item => item !== index));

    } else {

      setSelected([...selected, index]);

    }

  };

  const deleteSelected = () => {

    const newHistory = history.filter((_, i) => !selected.includes(i));

    setHistory(newHistory);
    setSelected([]);

  };
  

  return (

    <div
      style={{
        marginTop: "20px",
        borderRadius: "8px",
        background: "#fff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        height: "250px"
      }}>

      <div
        style={{
          padding: "15px 20px",
          borderBottom: "1px solid #eee",
          fontWeight: "600"
        }}>
        Search History
      </div>

      <div
        style={{
          flex: "1",
          overflowY: "auto",
          padding: "10px 20px"
        }}>

        {history.length === 0 && (
          <p>No searches yet</p>
        )}

        {history.map((ip, i) => (

          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "6px 0",
              width: "fit-content"
            }}>

            <input
              type="checkbox"
              checked={selected.includes(i)}
              onChange={() => toggleSelect(i)}/>

            <span
              style={{
                fontFamily: "monospace",
                fontSize: "16px"
              }}
              onClick={() => onSelectIP(ip)}
            >
              {ip}
            </span>
          </div>
        ))}
      </div>

      {selected.length > 0 && (

        <div
          style={{
            padding: "12px 20px",
            borderTop: "1px solid #eee"
          }}
        >

          <button
            style={{
              width: "100%",
              padding: "8px",
              background: "#e74c3c",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
            onClick={deleteSelected}>
            Delete Selected
          </button>
        </div>
      )}
    </div>
  );
}