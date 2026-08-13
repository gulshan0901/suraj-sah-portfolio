import CallOutlined from '@mui/icons-material/CallOutlined';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import LinkedIn from '@mui/icons-material/LinkedIn';
import LocationOnOutlined from '@mui/icons-material/LocationOnOutlined';
import WhatsApp from '@mui/icons-material/WhatsApp';
import { Box, Button, Container, Link, Paper, Stack, Typography } from '@mui/material';
import SectionTitle from './SectionTitle';

const details = [
  { icon: <CallOutlined />, label: 'Call', value: '+971 52 534 8754', href: 'tel:+971525348754' },
  { icon: <WhatsApp />, label: 'WhatsApp', value: '+91 75309 42120', href: 'https://wa.me/917530942120?text=Hi%20Suraj%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20F5%20engineering%20opportunity%20with%20you.' },
  { icon: <EmailOutlined />, label: 'Email', value: 'surajsah_7@live.com', href: 'mailto:surajsah_7@live.com' },
  { icon: <LocationOnOutlined />, label: 'Location', value: 'Dubai, United Arab Emirates' },
];

export default function Contact() {
  return <Box id="contact" component="section" sx={{ py: { xs: 8, md: 11 } }}><Container maxWidth="lg">
    <SectionTitle eyebrow="Contact" title="Let’s secure what matters." intro="Available for F5 engineering, WAF implementation, platform modernization and application security opportunities." />
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2 }}>
      {details.map(item => <Paper key={item.label} variant="outlined" sx={{ p: 3, position: 'relative', overflow: 'hidden', bgcolor: item.label === 'WhatsApp' ? 'rgba(17,21,28,.82)' : 'rgba(17,21,28,.55)', borderColor: item.label === 'WhatsApp' ? 'rgba(86,214,201,.28)' : 'rgba(255,255,255,.1)', display: 'flex', gap: 2.5, alignItems: 'center', transition: 'border-color .2s, transform .2s', '&:hover': { borderColor: item.label === 'WhatsApp' ? 'secondary.main' : 'rgba(239,62,66,.45)', transform: 'translateY(-2px)' }, ...(item.label === 'WhatsApp' && { '&::after': { content: '"MESSAGE"', position: 'absolute', right: 18, top: 18, color: 'secondary.main', fontSize: '.65rem', fontWeight: 900, letterSpacing: '.12em' } }) }}>
        <Box sx={{ width: 46, height: 46, borderRadius: 2, bgcolor: item.label === 'WhatsApp' ? 'rgba(86,214,201,.12)' : 'rgba(239,62,66,.1)', color: item.label === 'WhatsApp' ? 'secondary.main' : 'primary.light', display: 'grid', placeItems: 'center', flexShrink: 0 }}>{item.icon}</Box><Box><Typography variant="overline" color="text.secondary">{item.label}</Typography><Typography fontWeight={800}>{item.href ? <Link href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} underline="hover" color={item.label === 'WhatsApp' ? 'text.primary' : undefined} aria-label={item.label === 'WhatsApp' ? `Chat with Suraj on WhatsApp at ${item.value}` : undefined}>{item.value}</Link> : item.value}</Typography></Box>
      </Paper>)}
    </Box>
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}><Button component="a" href="https://wa.me/917530942120?text=Hi%20Suraj%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20F5%20engineering%20opportunity%20with%20you." target="_blank" rel="noopener noreferrer" variant="outlined" startIcon={<WhatsApp />} sx={{ color: 'secondary.main', borderColor: 'rgba(86,214,201,.55)', bgcolor: 'rgba(86,214,201,.06)', '&:hover': { borderColor: 'secondary.main', bgcolor: 'rgba(86,214,201,.12)' } }}>Message on WhatsApp</Button><Button component="a" href="mailto:surajsah_7@live.com?subject=F5%20Engineering%20Opportunity" variant="outlined">Hire Suraj</Button><Button component="a" href="https://www.linkedin.com/in/connect2suraj/" target="_blank" rel="noopener noreferrer" color="inherit" startIcon={<LinkedIn />}>Connect on LinkedIn</Button></Stack>
  </Container></Box>;
}
