import { getBookingById, deleteBooking } from '../../../data/bookings'

export default function handler(req, res) {
  const { bookingId } = req.query

  if (req.method === 'GET') {
    // Get a specific booking
    const booking = getBookingById(bookingId)
    if (booking) {
      res.status(200).json(booking)
    } else {
      res.status(404).json({ error: 'Booking not found' })
    }
  } else if (req.method === 'DELETE') {
    // Cancel/Delete a booking
    const deleted = deleteBooking(bookingId)
    if (deleted) {
      res.status(200).json({ message: 'Booking cancelled successfully' })
    } else {
      res.status(404).json({ error: 'Booking not found' })
    }
  } else {
    res.setHeader('Allow', ['GET', 'DELETE'])
    res.status(405).json({ error: 'Method not allowed' })
  }
}

