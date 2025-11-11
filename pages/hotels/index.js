import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function HotelsList() {
  const [hotels, setHotels] = useState([])

  useEffect(() => {
    // Sample hotel data
    const sampleHotels = [
      { id: 1, name: 'Grand Hotel', city: 'Mumbai', price: 2500, rating: 4.5 },
      { id: 2, name: 'Ocean View Resort', city: 'Goa', price: 3500, rating: 4.8 },
      { id: 3, name: 'City Center Hotel', city: 'Delhi', price: 2000, rating: 4.2 },
      { id: 4, name: 'Mountain Lodge', city: 'Shimla', price: 3000, rating: 4.6 }
    ]
    setHotels(sampleHotels)
  }, [])

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Available Hotels</h1>
      <div style={styles.hotelList}>
        {hotels.map(hotel => (
          <div key={hotel.id} style={styles.hotelCard}>
            <h2 style={styles.hotelName}>{hotel.name}</h2>
            <p style={styles.detail}>City: {hotel.city}</p>
            <p style={styles.detail}>Price: ₹{hotel.price}/night</p>
            <p style={styles.detail}>Rating: {hotel.rating} ⭐</p>
            <Link href={`/hotels/${hotel.id}`}>
              <button style={styles.viewButton}>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '30px auto',
    padding: '20px'
  },
  title: {
    fontSize: '28px',
    marginBottom: '30px',
    color: '#333',
    textAlign: 'center'
  },
  hotelList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '20px'
  },
  hotelCard: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  hotelName: {
    fontSize: '20px',
    marginBottom: '10px',
    color: '#333'
  },
  detail: {
    fontSize: '14px',
    margin: '8px 0',
    color: '#666'
  },
  viewButton: {
    marginTop: '15px',
    padding: '10px 20px',
    fontSize: '14px',
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    width: '100%'
  }
}

