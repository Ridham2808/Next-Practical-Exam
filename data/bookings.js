// Shared bookings data store
let bookings = [
  { id: 1, hotelId: '1', hotelName: 'Grand Hotel', guestName: 'John Doe', checkIn: '2024-01-15', checkOut: '2024-01-17', guests: 2 },
  { id: 2, hotelId: '2', hotelName: 'Ocean View Resort', guestName: 'Jane Smith', checkIn: '2024-01-20', checkOut: '2024-01-22', guests: 3 }
]

export function getAllBookings() {
  return bookings
}

export function getBookingById(id) {
  return bookings.find(b => b.id === parseInt(id))
}

export function createBooking(bookingData) {
  const newBooking = {
    id: bookings.length + 1,
    ...bookingData
  }
  bookings.push(newBooking)
  return newBooking
}

export function deleteBooking(id) {
  const index = bookings.findIndex(b => b.id === parseInt(id))
  if (index !== -1) {
    bookings.splice(index, 1)
    return true
  }
  return false
}

