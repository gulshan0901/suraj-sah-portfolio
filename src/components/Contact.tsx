import CallOutlined from '@mui/icons-material/CallOutlined';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import LinkedIn from '@mui/icons-material/LinkedIn';
import LocationOnOutlined from '@mui/icons-material/LocationOnOutlined';
import WhatsApp from '@mui/icons-material/WhatsApp';
import { Box, Button, Container, Link, Paper, Stack, Typography } from '@mui/material';
import SectionTitle from './SectionTitle';

const details = [
  { icon: <CallOutlined />, label: 'Call', value: '+971 52 534 8754', href: 'tel:+971525348754' },
  { icon: <WhatsApp />, label: 'WhatsApp', value: '+91 75309 42120', href: 'https://wa.me/917530942120' },
  { icon: <EmailOutlined />, label: 'Email', value: 'surajsah_7@live.com', href: 'mailto:surajsah_7@live.com' },
  { icon: <LocationOnOutlined />, label: 'Location', value: 'Dubai, United Arab Emirates' },
];

export default function Contact() {
  return <Box id="contact" component="section" sx={{ py: { xs: 10, md: 15 } }}><Container maxWidth="lg">
    <SectionTitle eyebrow="Contact" title="Let’s secure what matters." intro="Available for F5 engineering, WAF implementation, platform modernization and application security opportunities." />
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2 }}>
      {details.map(item => <Paper key={item.label} variant="outlined" sx={{ p: 3, bgcolor: 'rgba(17,21,28,.55)', borderColor: 'rgba(255,255,255,.1)', display: 'flex', gap: 2.5, alignItems: 'center' }}>
        <Box sx={{ color: item.label === 'WhatsApp' ? 'secondary.main' : 'primary.light', display: 'flex' }}>{item.icon}</Box><Box><Typography variant="overline" color="text.secondary">{item.label}</Typography><Typography fontWeight={800}>{item.href ? <Link href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} underline="hover">{item.value}</Link> : item.value}</Typography></Box>
      </Paper>)}
    </Box>
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}><Button component="a" href="mailto:surajsah_7@live.com?subject=F5%20Engineering%20Opportunity" variant="contained">Hire Suraj</Button><Button component="a" href="https://www.linkedin.com/in/connect2suraj/" target="_blank" rel="noopener noreferrer" color="inherit" startIcon={<LinkedIn />}>Connect on LinkedIn</Button></Stack>
  </Container></Box>;
}
