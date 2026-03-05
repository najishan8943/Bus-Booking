import { useState } from "react";
import { verifyOtp } from "../api";
import { useNavigate, useLocation } from "react-router";
import { PageWrapper,FormContainer,FormTitle,FormHint,FormInput,FormButton } from "./style";

function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const nav = useNavigate();
  const location = useLocation();
  const { email } = location.state || {};

  const handleVerify = async () => {
    if (!otp) {
      alert("Please enter OTP");
      return;
    }

    try {
      const res = await verifyOtp({ email, userOtp: Number(otp) });
      const { resetToken } = res;

      alert("OTP verified! Enter new password.");
      nav("/reset", { state: { resetToken } });
    } catch (err) {
      alert(err.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <PageWrapper>
      <FormContainer>
        <FormTitle>Verify OTP</FormTitle>
        <FormHint>
          Enter the OTP sent to <b>{email}</b>
        </FormHint>

        <FormInput
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <FormButton onClick={handleVerify}>
          Verify OTP
        </FormButton>
      </FormContainer>
    </PageWrapper>
  );
}

export default VerifyOtp;