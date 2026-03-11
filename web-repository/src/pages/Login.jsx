import { useState, useEffect } from "react";
import api from "../services/api";

export default function Login(){

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [bg, setBg] = useState("");

  const landscapes = [
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e"
  ];

  useEffect(() => {

    const changeBackground = () => {
      const random = landscapes[Math.floor(Math.random() * landscapes.length)];
      setBg(random);
    };

    changeBackground();

    const interval = setInterval(changeBackground, 8000);

    return () => clearInterval(interval);

  }, []);

  const login = async () => {

    try{

      const res = await api.post("/login",{
        email,
        password
      });

      localStorage.setItem("token",res.data.token);
      window.location="/";

    }catch{

      setError("Invalid credentials");

    }

  }

  return(

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 1s ease-in-out"
      }}
    >

      <div
        style={{
          width: "340px",
          padding: "35px",
          borderRadius: "16px",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.25)",
          boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
          color: "#fff"
        }}
      >

        <h2
          style={{
            textAlign: "center",
            marginBottom: "25px",
            fontWeight: "600",
            letterSpacing: "1px"
          }}
        >
          Login
        </h2>

        {error && (
          <p style={{color:"red",textAlign:"center"}}>
            {error}
          </p>
        )}

        <input
          placeholder="Email"
          style={{
            width:"100%",
            padding:"12px",
            marginTop:"10px",
            borderRadius:"6px",
            border:"1px solid #ccc",
            boxSizing:"border-box"
          }}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          style={{
            width:"100%",
            padding:"12px",
            marginTop:"10px",
            borderRadius:"6px",
            border:"1px solid #ccc",
            boxSizing:"border-box"
          }}
          onChange={(e)=>setPassword(e.target.value)}
        />
        
        <button
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            background: "linear-gradient(135deg,#4a6cf7,#6a8cff)",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "500",
            transition: "0.2s"
          }}
          onClick={login}
        >
          Login
        </button>

      </div>

    </div>

  )

}