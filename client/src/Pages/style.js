import styled from 'styled-components';

// Full-page container with background
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
  background: linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)),
              url('https://images.unsplash.com/photo-1713281247772-12a5e88acafa?w=1200&auto=format&fit=crop&q=80');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  overflow-x: hidden;
  font-family: 'Inter', sans-serif;
`;

// Navbar
export const Nav = styled.nav`
  width: 100%;
  height: 75px;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 5%;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  box-sizing: border-box;
`;

// Logo
export const Logo = styled.h3`
  color: #1e293b;
  font-size: 22px;
  font-weight: 800;
  margin: 0;
  span {
    color: #007bff;
  }
`;

// Menu
export const Menu = styled.ul`
  display: flex;
  list-style: none;
  gap: 30px;
  margin: 0;
  padding: 0;

  @media (max-width: 768px) {
    display: none; // simple responsive hiding
  }
`;

// Menu item
export const MenuItem = styled.li`
  color: #64748b;
  font-weight: 500;
  font-size: 15px;
  cursor: pointer;
  transition: color 0.2s;

  &:hover {
    color: #007bff;
  }
`;

// Form card
export const FormCard = styled.form`
  background: #ffffff;
  padding: 40px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  width: 90%;
  max-width: 450px;
  margin: 60px auto; // centered naturally
  box-shadow: 0 20px 25px rgba(0,0,0,0.2);
  box-sizing: border-box;
`;

// Input
export const Input = styled.input`
  padding: 14px 16px;
  border: 1px solid ${({ error }) => (error ? "#ef4444" : "#e2e8f0")};
  border-radius: 8px;
  width: 100%;
  font-size: 16px;
  color: #1e293b;
  background-color: #f8fafc;
  outline: none;
  transition: all 0.2s ease;

  &:focus {
    border-color: ${({ error }) => (error ? "#ef4444" : "#007bff")};
    background-color: #ffffff;
    box-shadow: 0 0 0 3px
      ${({ error }) =>
        error
          ? "rgba(239, 68, 68, 0.2)"
          : "rgba(0, 123, 255, 0.15)"};
  }

  &::placeholder {
    color: #94a3b8;
  }
`;

// Button
export const Button = styled.button`
  padding: 14px;
  border: none;
  border-radius: 8px;
  background-color: #007bff;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 10px;

  &:hover {
    background-color: #0056b3;
  }
`;

//error
export const ErrorTexts = styled.span`
  color: #ef4444;
  font-size: 13px;
  margin-bottom: 8px;
  font-weight: 500;
`;


// Footer
export const FooterContainer = styled.footer`
  width: 100%;
  background: #1e293b;
  color: #f1f5f9;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 5%;
  box-sizing: border-box;
  margin-top: auto;
`;

// Footer top (links & socials)
export const FooterTop = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 1100px;
  margin-bottom: 25px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 20px;
    text-align: center;
  }
`;

// Footer links
export const Links = styled.div`
  display: flex;
  gap: 25px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
    align-items: center;
  }
`;

export const LinkItem = styled.a`
  color: #cbd5e1;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;

  &:hover {
    color: #ffffff;
  }
`;

// Social icons
export const Socials = styled.div`
  display: flex;
  gap: 20px;
`;

export const SocialIcon = styled.a`
  font-size: 18px;
  color: #cbd5e1;
  text-decoration: none;

  &:hover {
    color: #ffffff;
  }
`;

// Footer bottom
export const FooterBottom = styled.div`
  width: 100%;
  max-width: 1100px;
  border-top: 1px solid #334155;
  padding-top: 20px;
  text-align: center;
  font-size: 13px;
  color: #94a3b8;
`;



/*-----------*/

export const Containers = styled.div`
  max-width: 1000px;
  margin: 20px auto;
  padding: 0 20px;
  font-family: 'Inter', sans-serif;
`;

export const FilterList = styled.ul`
  display: flex;
  gap: 20px;
  list-style: none;
  padding: 0;
  margin-bottom: 20px;

  li {
    padding: 8px 15px;
    background-color: #f1f5f9;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.2s;

    &:hover {
      background-color: #007bff;
      color: #fff;
    }
  }
`;

export const FilterButton = styled.button`
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  margin-bottom: 20px;

  &:hover {
    background-color: #0056b3;
  }
`;

export const BusCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(6px);
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0,0,0,0.25);
  }

  /* Optional bus icon background */
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    right: 15px;
    transform: translateY(-50%);
    width: 60px;
    height: 60px;
    background-image: url('https://img.icons8.com/color/96/bus.png');
    background-size: contain;
    background-repeat: no-repeat;
    opacity: 0.3;
  }
`;

export const BusName = styled.h3`
  margin: 0;
  color: #1e293b;
`;

export const BusTime = styled.span`
  color: #64748b;
`;

export const BusPrice = styled.p`
  font-weight: 600;
  color: #007bff;
  margin: 0;
`;

export const BookButton = styled.button`
  padding: 10px;
  background-color: #00bfff;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  width: 120px;
  align-self: flex-start;

  &:hover {
    background-color: #009acd;
  }
`;


/*------------*/


export const BookingContainer = styled.div`
  max-width: 500px;
  margin: 50px auto;
  padding: 30px 25px;
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(8px);
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  font-family: 'Inter', sans-serif;
  text-align: center;
`;

export const Title = styled.h3`
  color: #1e293b;
  margin-bottom: 20px;
`;

export const Info = styled.p`
  font-size: 16px;
  color: #64748b;
  margin: 8px 0;
`;

export const TotalAmount = styled.p`
  font-size: 18px;
  font-weight: 700;
  color: #007bff;
  margin: 15px 0;
`;

export const PaymentButton = styled.button`
  padding: 12px 25px;
  background: linear-gradient(90deg, #007bff, #00bfff);
  color: white;
  font-weight: 600;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0,123,255,0.3);

  &:hover {
    background: linear-gradient(90deg, #0056b3, #009acd);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0,123,255,0.4);
  }
`;


/*------------*/
import { keyframes } from "styled-components";

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

/* MAIN CONTAINER WITH FULL BACKGROUND IMAGE */
export const Container1 = styled.div`
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background-image: url("https://wallpaperaccess.com/full/1628893.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    /* Dark overlay for readability */
    background: rgba(15, 23, 42, 0.5);
    z-index: 1;
  }

  @media (max-width: 900px) {
    padding: 20px;
  }
`;

/* FORM CARD FLOATING ABOVE BACKGROUND */
export const FormBox = styled.div`
  position: relative;
  z-index: 2; /* above overlay */
  background: #ffffff;
  border-radius: 20px;
  width: 480px; /* wider rectangle */
  max-width: 95%;
  padding: 40px 50px; /* more spacious */
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(226, 232, 240, 0.8);
  animation: ${fadeInUp} 0.8s ease-out;

  p {
    font-size: 13px;
    color: #e11d48;
    margin-top: -8px;
    margin-bottom: 16px;
    font-weight: 500;
  }

  @media (max-width: 600px) {
    width: 100%;
    padding: 35px 25px;
  }
`;

/* TITLE */
export const Title1 = styled.h2`
  text-align: center; /* centered looks better on full-page background */
  margin-bottom: 32px;
  font-size: 32px;
  font-weight: 800;
  color: #0f172a; /* near-black */
`;

/* INPUTS */
export const Input1 = styled.input`
  width: 100%;
  padding: 14px 18px;
  margin-bottom: 20px;
  border-radius: 12px;
  border: 1.5px solid #e2e8f0;
  font-size: 15px;
  background: #f9fafb;
  color: #1e293b;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    outline: none;
    border-color: #4f46e5;
    box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
    background: #ffffff;
  }
`;

/* BUTTON */
export const Button1 = styled.button`
  width: 100%;
  padding: 16px;
  background: #4f46e5;
  color: #ffffff;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 16px;
  margin-top: 12px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #4338ca;
    transform: translateY(-1px);
    box-shadow: 0 10px 15px -3px rgba(79, 70, 229, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

/*____________*/


/* Page */
export const LoginPage = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #6e83e1ff, #373a40ff);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

/* Card */
export const LoginCard = styled.div`
  width: 1100px;
  height: 620px;
  background: #ffffff;
  border-radius: 22px;
  display: flex;
  overflow: hidden;
  box-shadow: 0 40px 90px rgba(0, 0, 0, 0.45);

  @media (max-width: 900px) {
    width: 100%;
    height: auto;
    flex-direction: column;
  }
`;

/* LEFT IMAGE */
export const LoginImageSection = styled.div`
  width: 55%;
  background-image: url("https://img.freepik.com/premium-photo/long-wooden-walkway-across-sea-island-with-bungalows-maldives-tropical-island_124507-62355.jpg");
  background-size: cover;
  background-position: center;
  position: relative;

  @media (max-width: 900px) {
    display: none;
  }
`;

/* Dark overlay */
export const LoginOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(2, 6, 23, 0.2),
    rgba(2, 6, 23, 0.85)
  );
  color: white;
  padding: 50px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  h2 {
    font-size: 34px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  p {
    font-size: 16px;
    opacity: 0.9;
  }
`;

/* RIGHT FORM */
export const LoginFormSection = styled.div`
  width: 45%;
  padding: 70px 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 900px) {
    width: 100%;
    padding: 40px 24px;
  }
`;

export const LoginTitle = styled.h2`
  font-size: 30px;
  font-weight: 700;
  color: #020617;
`;

export const LoginSubtitle = styled.p`
  font-size: 15px;
  color: #475569;
  margin-bottom: 30px;
`;

/* Inputs */
export const LoginInputGroup = styled.div`
  margin-bottom: 18px;
`;

export const LoginInput = styled.input`
  width: 100%;
  padding: 15px;
  border-radius: 10px;
  border: 1.5px solid #cbd5e1;
  font-size: 15px;

  &:focus {
    outline: none;
    border-color: #0f172a;
    box-shadow: 0 0 0 4px rgba(15, 23, 42, 0.15);
  }
`;

export const ErrorText = styled.p`
  color: #dc2626;
  font-size: 13px;
  margin-top: 6px;
`;

/* Button */
export const LoginButton = styled.button`
  margin-top: 24px;
  padding: 14px;
  border-radius: 10px;
  border: none;
  background: #020617;
  color: white;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #0f172a;
  }
`;

/* Links */
export const LoginLinkText = styled.p`
  font-size: 14px;
  color: #475569;
  margin-top: 18px;
  cursor:pointer;
  text-align: ${(props) => props.align || "center"};

  span {
    color: #2563eb;
    font-weight: 600;
    cursor: pointer;
  }
`;


/*___________*/
export const AuthWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #eef2f3, #cfd9df);
`;

export const AuthCard = styled.div`
  background: #fff;
  padding: 32px;
  width: 100%;
  max-width: 380px;
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
  text-align: center;
`;

export const AuthTitle = styled.h2`
  color: #333;
  margin-bottom: 6px;
`;

export const AuthSubText = styled.p`
  font-size: 14px;
  color: #777;
  margin-bottom: 20px;
`;

export const AuthInput = styled.input`
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  margin-bottom: 18px;
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: #6c63ff;
  }
`;

export const AuthButton = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: #6c63ff;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #554ce8;
  }
`;

/*-------------*/


export const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #eef2f3, #cfd9df);
`;

export const FormContainer = styled.div`
  background: #fff;
  padding: 32px;
  width: 100%;
  max-width: 380px;
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
  text-align: center;
`;

export const FormTitle = styled.h2`
  color: #333;
  margin-bottom: 6px;
`;

export const FormHint = styled.p`
  font-size: 14px;
  color: #777;
  margin-bottom: 20px;
`;

export const FormInput = styled.input`
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  margin-bottom: 18px;
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: #6c63ff;
  }
`;

export const FormButton = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: #6c63ff;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #554ce8;
  }
`;

/*-----------*/


export const ResetScreen = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #fdfbfb, #ebedee);
`;

export const ResetPanel = styled.div`
  background: #ffffff;
  padding: 34px;
  width: 100%;
  max-width: 400px;
  border-radius: 18px;
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.14);
  text-align: center;
`;

export const ResetHeading = styled.h2`
  color: #222;
  margin-bottom: 8px;
`;

export const ResetNote = styled.p`
  font-size: 14px;
  color: #666;
  margin-bottom: 22px;
`;

export const ResetField = styled.input`
  width: 100%;
  padding: 13px;
  border-radius: 12px;
  border: 1px solid #ddd;
  margin-bottom: 20px;
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: #ff6b6b;
  }
`;

export const ResetAction = styled.button`
  width: 100%;
  padding: 13px;
  border-radius: 12px;
  border: none;
  background: #ff6b6b;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #e05555;
  }
`;


/*---------------*/

export const BusContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`

export const BusTitle = styled.h2`
  text-align: center;
  margin-bottom: 30px;
  font-size: 2rem;
  color: #333;
`

export const BusGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
`

export const BusCards = styled.div`
  display: flex;
  flex-direction: column;
  width: 280px;
  border: 1px solid #ddd;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
  background: #fff;

  &:hover {
    transform: translateY(-5px);
  }
`

export const BusImage = styled.img`
  width: 100%;
  height: 160px;
  object-fit: cover;
`

export const BusDetails = styled.div`
  padding: 15px;
  display: flex;
  flex-direction: column;
  gap: 5px;
`

export const BusNames = styled.h3`
  margin: 0;
  font-size: 1.2rem;
  color: #222;
`

export const BusRoute = styled.p`
  margin: 0;
  font-size: 0.95rem;
  color: #555;
`

export const BusDriver = styled.p`
  margin: 0;
  font-size: 0.95rem;
  color: #555;
`

export const BusSeats = styled.p`
  margin: 0;
  font-size: 0.95rem;
  color: #555;
`

export const BusFare = styled.p`
  margin: 0;
  font-size: 1rem;
  font-weight: bold;
  color: #111;
`

export const BookBusButton = styled.button`
  margin-top: 10px;
  padding: 10px;
  background-color: #007bff;
  border: none;
  border-radius: 6px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #0056b3;
  }
`


/*______*/



export const BookingContainers = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: url("https://images.unsplash.com/photo-1544620347-c4fd4a3d5957")
    no-repeat center center/cover;
`

export const BookingCard = styled.div`
  width: 380px;
  padding: 35px;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
  text-align: center;
`

export const BookingTitle = styled.h2`
  font-size: 24px;
  margin-bottom: 20px;
  color: #1b2631;
`

export const BookingText = styled.p`
  font-size: 15px;
  color: #555;
  margin-bottom: 10px;
`

export const SeatInput = styled.input`
  width: 100px;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ddd;
  margin: 15px 0;
  font-size: 16px;
  text-align: center;
  outline: none;

  &:focus {
    border-color: #2e86de;
    box-shadow: 0 0 5px rgba(46, 134, 222, 0.5);
  }
`

export const TotalFare = styled.h3`
  color: #28b463;
  margin: 15px 0;
`

export const BookNowButton = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: none;
  background: linear-gradient(45deg, #2e86de, #1b4f72);
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
`

/*_________*/


export const SuccessContainer = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #ecffc0, #c2e9c8);
`

export const SuccessCard = styled.div`
  background: white;
  padding: 40px;
  border-radius: 15px;
  text-align: center;
  width: 350px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
`

export const SuccessIcon = styled.div`
  font-size: 60px;
  color: #97dcb4;
  margin-bottom: 20px;
`

export const SuccessTitle = styled.h2`
  margin-bottom: 10px;
  color: #2c3e50;
`

export const SuccessText = styled.p`
  color: #555;
  margin-bottom: 20px;
`

export const BackButton = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background-color: #2e86de;
  color: white;
  cursor: pointer;
  font-weight: bold;
  transition: 0.3s ease;

  &:hover {
    background-color: #1b4f72;
  }
`
