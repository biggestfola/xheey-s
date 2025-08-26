import styled from 'styled-components';
import { Link } from 'react-router-dom';

const HeroSection = styled.section`
  height: 100vh;
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/images/image.jpg');
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: #fff;
  padding: 0 1rem;
`;

const Title = styled.h2`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
`;

const CTAButton = styled(Link)`
  background-color: #ffd700;
  color: #1a1a1a;
  padding: 1rem 2rem;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  transition: background-color 0.3s;

  &:hover {
    background-color: #ffed4a;
  }
`;

function Home() {
  return (
    <HeroSection>
      <Title>A place where beauty meets perfection</Title>
      <Subtitle>Professional videography services for your special occasions</Subtitle>
      <CTAButton to="/booking">Book Your Session</CTAButton>
    </HeroSection>
  );
}

export default Home;
