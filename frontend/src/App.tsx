import { useState } from 'react';
import './App.css';

interface Flight {
  id: number;
  number: string;
  from: string;
  to: string;
  price: number;
  seats: number;
}

function App() {
  const [flights] = useState<Flight[]>([
    { id: 1, number: 'LO-354', from: 'Warszawa', to: 'Monachium', price: 450, seats: 12 },
    { id: 2, number: 'LO-789', from: 'Kraków', to: 'Londyn', price: 200, seats: 45 },
    { id: 3, number: 'RY-101', from: 'Gdańsk', to: 'Oslo', price: 80, seats: 0 },
  ]);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>System Rezerwacji Lotów</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
        {flights.map((flight) => (
          <div key={flight.id} style={{ 
            border: '1px solid #ddd', 
            borderRadius: '8px', 
            padding: '1rem', 
            background: flight.seats === 0 ? '#f3f3f3' : 'white',
            color: '#333', 
            textAlign: 'left',
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
          }}>
            <div>
              <h3 style={{ margin: '0 0 5px 0', color: 'black' }}>{flight.from} ➝ {flight.to}</h3>
              <p style={{ margin: '0', fontSize: '14px' }}>
                Lot: <strong>{flight.number}</strong> | Cena: <span style={{color: '#007bff', fontWeight: 'bold'}}>{flight.price} PLN</span>
              </p>
              <small style={{ color: flight.seats > 0 ? 'green' : 'red' }}>
                Wolne miejsca: {flight.seats}
              </small>
            </div>
            
            <button 
              onClick={() => handleReserve(flight.number)}
              disabled={flight.seats === 0}
              style={{
                backgroundColor: flight.seats === 0 ? '#ccc' : '#007bff',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                cursor: flight.seats === 0 ? 'not-allowed' : 'pointer',
                fontWeight: 'bold'
              }}
            >
              {flight.seats === 0 ? 'Wyprzedane' : 'Rezerwuj'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;