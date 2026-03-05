import React from 'react';
import { useNavigate } from 'react-router';
import { Container, FormCard, Input, Button, ErrorTexts } from './style';
import { Formik } from 'formik';
import * as Yup from 'yup';

function Home() {

  const nav = useNavigate();

  return (
    <Container>
      <Formik
        initialValues={{
          from: '',
          to: '',
          date: ''
        }}

        validationSchema={Yup.object({
          from: Yup.string()
            .trim()
            .required('From location is required'),

          to: Yup.string()
            .trim()
            .required('Destination is required'),

          date: Yup.date()
            .required('Travel date is required')
        })}

        onSubmit={(values) => {
          const isAuth = localStorage.getItem("isAuth");

          if (!isAuth) {
            alert("Please sign up or login first to search buses");
            nav('/signup');
          } else {
            nav('/bus', { state: values });
          }
        }}
      >
        {(formik) => (
          <FormCard onSubmit={formik.handleSubmit}>

            <Input
              type="text"
              name="from"
              placeholder="SOURCE :"
              value={formik.values.from}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.from && formik.errors.from}
            />
            {formik.touched.from && formik.errors.from && (
              <ErrorTexts>{formik.errors.from}</ErrorTexts>
            )}

            <Input
              type="text"
              name="to"
              placeholder="DESTINATION :"
              value={formik.values.to}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.to && formik.errors.to}
            />
            {formik.touched.to && formik.errors.to && (
              <ErrorTexts>{formik.errors.to}</ErrorTexts>
            )}

            <Input
              type="date"
              name="date"
              value={formik.values.date}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.date && formik.errors.date}
            />
            {formik.touched.date && formik.errors.date && (
              <ErrorTexts>{formik.errors.date}</ErrorTexts>
            )}

            <Button type="submit">
              SEARCH BUSES
            </Button>

          </FormCard>
        )}
      </Formik>
    </Container>
  );
}

export default Home;
