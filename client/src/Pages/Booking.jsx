import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import {BookingContainers, BookingCard, BookingTitle, BookingText, SeatInput, TotalFare, BookNowButton} from './style'

function Booking() {
  const [booked, setBooked] = useState(1)
  const location = useLocation()
  const nav = useNavigate()

  const bus = location.state

  const totalfare = bus.fare * booked

  return (
    <BookingContainers>
      <BookingCard>
        <BookingTitle>{bus.busName}</BookingTitle>

        <BookingText>Fare per seat: ₹{bus.fare}</BookingText>

        <SeatInput type="number" value={booked}min={1}  onChange={(e) => setBooked(Number(e.target.value))} />

        <TotalFare>Total Fare: ₹{totalfare}</TotalFare>

        <BookNowButton onClick={() => nav('/success')}>
          BOOK NOW
        </BookNowButton>
      </BookingCard>
    </BookingContainers>
  )
}

export default Booking
