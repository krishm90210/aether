import { useState } from "react";

function App() {
  const [results, setResults] = useState<string[]>([]);
  const [airport, setAirport] = useState("");
  const [budget, setBudget] = useState("");

  const flights = [
    { destination: "Tokyo", price: 650 },
    { destination: "Denver", price: 120 },
    { destination: "Seattle", price: 180 },
    { destination: "London", price: 850 },
    { destination: "Miami", price: 220 },
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          width: "400px",
        }}
      >
        <h1
  style={{
    color: "#111827",
    fontSize: "3rem",
    marginBottom: "0.5rem",
  }}
>
  Aether ✈️
</h1>
        <h3>Your AI Travel Assistant</h3>

        <p>Home Airport</p>
        <input
          placeholder="ORD"
          value={airport}
          onChange={(e) => setAirport(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            boxSizing: "border-box",
          }}
        />

        <p>Budget ($)</p>
        <input
          placeholder="500"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={() => {
            const maxBudget = Number(budget);

            const filteredFlights = flights
              .filter((flight) => flight.price <= maxBudget)
              .map(
                (flight) =>
                  `${airport.toUpperCase()} → ${flight.destination} - $${flight.price}`
              );

            setResults(filteredFlights);
          }}
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          Search Flights
        </button>

        <ul style={{ marginTop: "20px" }}>
          {results.map((flight) => (
            <li key={flight}>{flight}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;