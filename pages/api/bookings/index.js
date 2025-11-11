import { getAllBookings, createBooking } from '../../../data/bookings'

export default function handler(req, res) {
  if (req.method === 'GET') {
    // List all bookings
    const bookings = getAllBookings()
    res.status(200).json(bookings)
  } else if (req.method === 'POST') {
    // Create a new booking
    const newBooking = createBooking({
      hotelId: req.body.hotelId,
      hotelName: req.body.hotelName,
      guestName: req.body.guestName,
      checkIn: req.body.checkIn,
      checkOut: req.body.checkOut,
      guests: req.body.guests
    })
    res.status(201).json(newBooking)
  } else {
    res.setHeader('Allow', ['GET', 'POST'])
    res.status(405).json({ error: 'Method not allowed' })
  }
}

