import styled from 'styled-components';
import { Link } from 'react-router-dom';

const ServicesSection = styled.section`
  padding: 8rem 5% 5rem;
  background-color: #f9f9f9;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 3rem;
  color: #1a1a1a;
`;

const ServiceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const ServiceCard = styled.div`
  background: #fff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }

  h3 {
    color: #1a1a1a;
    margin-bottom: 1rem;
  }

  p {
    color: #666;
  }
`;

const CTAButton = styled(Link)`
  display: block;
  width: fit-content;
  margin: 0 auto;
  background-color: #1a1a1a;
  color: #fff;
  padding: 1rem 2rem;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  transition: background-color 0.3s;

  &:hover {
    background-color: #333;
  }
`;

const services = [
  {
    title: 'Wedding Videography',
    description: 'Capture every beautiful moment of your special day with our professional wedding videography services.',
  },
  {
    title: 'Corporate Events',
    description: 'High-quality video coverage for your business events, conferences, and corporate meetings.',
  },
  {
    title: 'Music Videos',
    description: 'Creative and professional music video production services for artists and bands.',
  },
  {
    title: 'Special Events',
    description: 'Document your special occasions like birthdays, anniversaries, and celebrations with our expert videography.',
  }
];

function Services() {
  return (
    <ServicesSection>
      <Title>Our Services</Title>
      <ServiceGrid>
        {services.map((service, index) => (
          <ServiceCard key={index}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </ServiceCard>
        ))}
      </ServiceGrid>
      <CTAButton to="/booking">Book a Service</CTAButton>
    </ServicesSection>
  );
}

export default Services;
