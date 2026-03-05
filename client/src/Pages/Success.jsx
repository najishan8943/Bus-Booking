import React from 'react'
import { useNavigate } from 'react-router'
import {SuccessContainer, SuccessCard, SuccessIcon, SuccessTitle, SuccessText, BackButton} from './style'

function Success() {
  const nav = useNavigate()

  return (
    <SuccessContainer>
      <SuccessCard>
        <SuccessIcon>✔</SuccessIcon>
        <SuccessTitle>Booking Successful!</SuccessTitle>
        <SuccessText>
          Your bus ticket has been booked successfully.
        </SuccessText>

        <BackButton onClick={() => nav('/')}>
          Back to Home
        </BackButton>
      </SuccessCard>
    </SuccessContainer>
  )
}

export default Success
