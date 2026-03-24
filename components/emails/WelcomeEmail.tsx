import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from '@react-email/components';
import * as React from 'react';

interface WelcomeEmailProps {
  userFirstname: string;
}

export const WelcomeEmail = ({
  userFirstname = 'there',
}: WelcomeEmailProps) => (
  <Html>
    <Head />
    <Preview>Welcome to New Horizon - Your professional journey begins here.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Img
          src="https://raw.githubusercontent.com/username/repo/main/public/images/new_horizon_logo.png"
          width="50"
          height="50"
          alt="New Horizon"
          style={logo}
        />
        <Heading style={heading}>Welcome to New Horizon, {userFirstname}!</Heading>
        <Section style={section}>
          <Text style={text}>
            We&apos;re thrilled to have you join our community of world-class professionals and innovative companies.
          </Text>
          <Text style={text}>
            New Horizon is designed to help you elevate your career path by connecting you with curated opportunities that match your skills and ambitions.
          </Text>
          <Button style={button} href="http://localhost:3000/jobs">
            Explore Jobs
          </Button>
        </Section>
        <Hr style={hr} />
        <Text style={footer}>
          New Horizon Platform • Lagos, Nigeria
        </Text>
      </Container>
    </Body>
  </Html>
);

export default WelcomeEmail;

const main = {
  backgroundColor: '#f6f9fc',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
};

const logo = {
  margin: '0 auto',
};

const heading = {
  fontSize: '24px',
  letterSpacing: '-0.5px',
  lineHeight: '1.3',
  fontWeight: '700',
  color: '#484848',
  padding: '17px 0 0',
  textAlign: 'center' as const,
};

const section = {
  padding: '0 48px',
};

const button = {
  backgroundColor: '#fbbe15',
  borderRadius: '12px',
  color: '#1a1a1a',
  fontSize: '14px',
  fontWeight: 'bold',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'block',
  width: '100%',
  padding: '12px',
  marginTop: '24px',
};

const text = {
  color: '#484848',
  fontSize: '16px',
  lineHeight: '24px',
  textAlign: 'left' as const,
};

const hr = {
  borderColor: '#e6ebf1',
  margin: '20px 0',
};

const footer = {
  color: '#8898aa',
  fontSize: '12px',
  lineHeight: '16px',
  textAlign: 'center' as const,
};
