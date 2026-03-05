import React, { useState } from "react";
import {Container1,FormBox, Title1,Input1,Button1} from "./style";
import { signupPage } from "../api";
import { useNavigate } from "react-router";
import { Formik } from "formik";
import * as Yup from "yup";
import { Link } from "react-router";

const SignupSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string()
    .email("Invalid email")
    .required("Email is required"),
  mobile: Yup.string()
  .matches(/^[0-9]{10}$/, "Mobile number must be exactly 10 digits")
  .required("Mobile is required"),
  password: Yup.string()
    .min(6, "Minimum 6 characters")
    .matches(/[A-Z]/, "Must contain 1 uppercase")
    .matches(/[a-z]/, "Must contain 1 lowercase")
    .matches(/[0-9]/, "Must contain 1 number")
    .matches(/[@$!%*?&]/, "Must contain 1 special character")
    .required("Password is required"),
});

function Signup() {
  const nav = useNavigate();
  const [success, setSuccess] = useState("");

  return (
    <Container1>
      <FormBox>
        <Title1>Create Account</Title1>
        <Formik
          initialValues={{
            name: "",
            email: "",
            mobile: "",
            password: "",
          }}
          validationSchema={SignupSchema}
          onSubmit={async (values, { resetForm }) => {
            try {
              await signupPage(values);
              setSuccess("Signup successful 🎉");
              resetForm();

              setTimeout(() => {
                nav("/login");
              }, 1500);
            } catch (err) {
              console.log(err.message);
            }
          }}>
          {({ handleChange, handleSubmit, errors, touched }) => (
            <>
              <Input1
                type="text"
                name="name"
                placeholder="Full Name"
                onChange={handleChange} />
              {touched.name && errors.name && <p>{errors.name}</p>}

              <Input1
                type="email"
                name="email"
                placeholder="Email Address"
                onChange={handleChange} />
              {touched.email && errors.email && <p>{errors.email}</p>}

              <Input1
                type="text"
                name="mobile"
                placeholder="Mobile Number"
                onChange={handleChange} />
              {touched.mobile && errors.mobile && <p>{errors.mobile}</p>}

              <Input1
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange} />
              {touched.password && errors.password && (<p>{errors.password}</p> )}

              <Button1 onClick={handleSubmit}> Create Account </Button1> <br /> <br />
              <Link to={'/login'}><p>Already have an Account?</p></Link>
              {success && ( <p style={{ color: "green", marginTop: "12px", textAlign: "center" }}>  {success} </p>  )}
            </>
          )}
        </Formik>
      </FormBox>
    </Container1>
  );
}

export default Signup;
