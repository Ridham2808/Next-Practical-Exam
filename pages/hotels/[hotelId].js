import { useRouter } from 'next/router'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function HotelDetails() {
  const router = useRouter()
  const { hotelId } = router.query
  const [hotel, setHotel] = useState(null)
  const [bookingForm, setBookingForm] = useState({
    guestName: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  })

  useEffect(() => {
    if (hotelId) {
      // Sample hotel data
      const hotels = {
        1: { id: 1, name: 'Grand Hotel', city: 'Mumbai', price: 2500, rating: 4.5, description: 'Luxurious hotel in the heart of Mumbai with excellent amenities.' },
        2: { id: 2, name: 'Ocean View Resort', city: 'Goa', price: 3500, rating: 4.8, description: 'Beautiful beachfront resort with stunning ocean views.' },
        3: { id: 3, name: 'City Center Hotel', city: 'Delhi', price: 2000, rating: 4.2, description: 'Convenient location in central Delhi with modern facilities.' },
        4: { id: 4, name: 'Mountain Lodge', city: 'Shimla', price: 3000, rating: 4.6, description: 'Cozy mountain lodge with scenic hill station views.' }
      }
      setHotel(hotels[hotelId])
    }
  }, [hotelId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          hotelId: hotelId,
          hotelName: hotel.name,
          ...bookingForm
        })
      })
      const data = await response.json()
      if (response.ok) {
        alert('Booking created successfully!')
        setBookingForm({ guestName: '', checkIn: '', checkOut: '', guests: 1 })
      } else {
        alert('Error creating booking')
      }
    } catch (error) {
      alert('Error creating booking')
    }
  }

  if (!hotel) {
    return <div style={styles.container}>Loading...</div>
  }

  return (
    <div style={styles.container}>
      <Link href="/hotels">
        <button style={styles.backButton}>← Back to Hotels</button>
      </Link>
      <div style={styles.details}>
        <h1 style={styles.title}>{hotel.name}</h1>
        <p style={styles.info}>City: {hotel.city}</p>
        <p style={styles.info}>Price: ₹{hotel.price}/night</p>
        <p style={styles.info}>Rating: {hotel.rating} ⭐</p>
        <p style={styles.description}>{hotel.description}</p>
      </div>

      <div style={styles.bookingForm}>
        <h2 style={styles.formTitle}>Book This Hotel</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Guest Name:</label>
            <input
              type="text"
              value={bookingForm.guestName}
              onChange={(e) => setBookingForm({...bookingForm, guestName: e.target.value})}
              required
              style={styles.input}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Check-in Date:</label>
            <input
              type="date"
              value={bookingForm.checkIn}
              onChange={(e) => setBookingForm({...bookingForm, checkIn: e.target.value})}
              required
              style={styles.input}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Check-out Date:</label>
            <input
              type="date"
              value={bookingForm.checkOut}
              onChange={(e) => setBookingForm({...bookingForm, checkOut: e.target.value})}
              required
              style={styles.input}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Number of Guests:</label>
            <input
              type="number"
              min="1"
              value={bookingForm.guests}
              onChange={(e) => setBookingForm({...bookingForm, guests: parseInt(e.target.value)})}
              required
              style={styles.input}
            />
          </div>
          <button type="submit" style={styles.submitButton}>Create Booking</button>
        </form>
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '30px auto',
    padding: '20px'
  },
  backButton: {
    padding: '8px 16px',
    fontSize: '14px',
    backgroundColor: '#666',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginBottom: '20px'
  },
  details: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '30px'
  },
  title: {
    fontSize: '28px',
    marginBottom: '15px',
    color: '#333'
  },
  info: {
    fontSize: '16px',
    margin: '8px 0',
    color: '#666'
  },
  description: {
    fontSize: '14px',
    marginTop: '15px',
    color: '#555',
    lineHeight: '1.6'
  },
  bookingForm: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    backgroundColor: '#fff'
  },
  formTitle: {
    fontSize: '20px',
    marginBottom: '20px',
    color: '#333'
  },
  formGroup: {
    marginBottom: '15px'
  },
  label: {
    display: 'block',
    fontSize: '14px',
    marginBottom: '5px',
    color: '#333'
  },
  input: {
    width: '100%',
    padding: '10px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    boxSizing: 'border-box'
  },
  submitButton: {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    width: '100%',
    marginTop: '10px'
  }
}

