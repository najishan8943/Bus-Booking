import { useState } from "react";
import { resetPassword } from "../api";
import { useNavigate, useLocation } from "react-router";
import { ResetScreen,ResetPanel,ResetHeading,ResetNote,ResetField,ResetAction } from "./style";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const nav = useNavigate();
  const location = useLocation();
  const { resetToken } = location.state || {};

  const handleReset = async () => {
    if (!password) {
      alert("Please enter a new password");
      return;
    }

    try {
      await resetPassword({ token: resetToken, password });
      alert("Password reset successful! Login now.");
      nav("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Error resetting password");
    }
  };

  return (
    <ResetScreen>
      <ResetPanel>
        <ResetHeading>Reset Password</ResetHeading>
        <ResetNote>Create a strong new password</ResetNote>

        <ResetField
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}/>

        <ResetAction onClick={handleReset}>Reset Password</ResetAction>
      </ResetPanel>
    </ResetScreen>
  );
}

export default ResetPassword;
