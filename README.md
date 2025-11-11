# Hotel Booking System

A simple Next.js application for hotel booking.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- View list of hotels at `/hotels`
- View hotel details at `/hotels/[hotelId]`
- Create bookings via API
- List and manage bookings via API

## API Endpoints

- GET `/api/bookings` - List all bookings
- POST `/api/bookings` - Create a new booking
- GET `/api/bookings/[bookingId]` - Get a specific booking
- DELETE `/api/bookings/[bookingId]` - Cancel a booking

## Project Structure

```
pages/
  index.js                    # Home page
  hotels/
    index.js                  # Hotels listing (regular route)
    [hotelId].js              # Hotel details (dynamic route)
  api/
    bookings/
      index.js                # GET/POST bookings
      [bookingId].js          # GET/DELETE booking
data/
  bookings.js                 # Shared data store
```

