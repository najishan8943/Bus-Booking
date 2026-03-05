import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { getdetails } from '../api'
import { BusContainer,BusTitle,BusGrid,BusCards,BusImage,BusDetails,BusNames,BusRoute,BusDriver,BusSeats,BusFare,BookBusButton } from './style'

function Bus() {
  const [busdata, setBusdata] = useState([])
  const nav = useNavigate()

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const response = await getdetails()
        setBusdata(response)
      } catch (err) {
        console.log(err.message)
      }
    }
    fetchdata()
  }, [])

  return (
    <BusContainer>
      <BusTitle>Available Buses</BusTitle>
      <BusGrid>
        {busdata.map((bus) => (
          <BusCards key={bus._id}>
            <BusImage src={bus.image} alt={bus.busName} />
            <BusDetails>
              <BusNames>{bus.busName}</BusNames>
              <BusRoute>Route: {bus.route}</BusRoute>
              <BusDriver>Driver: {bus.driverName}</BusDriver>
              <BusSeats>Seats: {bus.seats}</BusSeats>
              <BusFare>Fare: ₹{bus.fare}</BusFare>
              <BookBusButton onClick={() => nav('/book', { state: bus })}>
                Book Now
              </BookBusButton>
            </BusDetails>
          </BusCards>
        ))}
      </BusGrid>
    </BusContainer>
  )
}

export default Bus