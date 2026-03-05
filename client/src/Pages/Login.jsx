import React, { useState } from "react";
import {
  LoginPage,
  LoginCard,
  LoginImageSection,
  LoginOverlay,
  LoginFormSection,
  LoginTitle,
  LoginSubtitle,
  LoginInputGroup,
  LoginInput,
  LoginButton,
  LoginLinkText,
  ErrorText
} from "./style";

import { Formik } from "formik";
import * as Yup from "yup";
import { loginPage } from "../api";
import { useNavigate } from "react-router";

const LoginSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

function Login() {
  const nav = useNavigate();
  const [error, setError] = useState("");

  return (
    <LoginPage>
      <LoginCard>
        <LoginImageSection>
          <LoginOverlay>
            <h2>Explore the World</h2>
            <p>Your journey starts here</p>
          </LoginOverlay>
        </LoginImageSection>

        <LoginFormSection>
          <LoginTitle>Welcome Back</LoginTitle>
          <LoginSubtitle>Sign in to continue</LoginSubtitle>

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={LoginSchema}
            onSubmit={async (values, { resetForm }) => {
              try {
                await loginPage(values);
                localStorage.setItem("isAuth", "true");
                resetForm();
                nav("/");
              } catch {
                setError("Invalid email or password");
              }
            }}>
            {({ handleChange, handleSubmit, errors, touched }) => (
              <>
                <LoginInputGroup>
                  <LoginInput
                    type="email"
                    name="email"
                    placeholder="Email address"
                    onChange={handleChange} />
                  {touched.email && errors.email && (<ErrorText>{errors.email}</ErrorText> )}
                </LoginInputGroup>

                <LoginInputGroup>
                  <LoginInput
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange} />
                  {touched.password && errors.password && (<ErrorText>{errors.password}</ErrorText>)}
                </LoginInputGroup>

                {error && <ErrorText>{error}</ErrorText>}
                <LoginButton onClick={handleSubmit}>Login Securely</LoginButton>
                <LoginLinkText align="right" onClick={() => nav("/forgot-password")}>Forgot password?</LoginLinkText>
              </>
            )}
          </Formik>
        </LoginFormSection>
      </LoginCard>
    </LoginPage>
  );
}

export default Login;
