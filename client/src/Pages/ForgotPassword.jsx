import { useState } from "react";
import { sendOtp } from "../api";
import { useNavigate } from "react-router";
import { AuthWrapper,AuthCard,AuthTitle,AuthSubText,AuthInput,AuthButton } from "./style";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const nav = useNavigate();

  const handleSendOtp = async () => {
    try {
      await sendOtp({ email });
      alert("OTP sent! Check your email.");
      nav("/verify", { state: { email } });
    } catch (err) {
      alert(err.response?.data?.message || "Error sending OTP");
    }
  };

  return (
    <AuthWrapper>
      <AuthCard>
        <AuthTitle>Forgot Password</AuthTitle>
        <AuthSubText>Enter your registered email</AuthSubText>

        <AuthInput
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}/>

        <AuthButton onClick={handleSendOtp}>Send OTP </AuthButton>
      </AuthCard>
    </AuthWrapper>
  );
}

export default ForgotPassword