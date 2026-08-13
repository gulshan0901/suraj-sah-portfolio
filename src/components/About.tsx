import LocationOnOutlined from '@mui/icons-material/LocationOnOutlined';
import SecurityRounded from '@mui/icons-material/SecurityRounded';
import { Box, Container, Paper, Stack, Typography } from '@mui/material';
import SectionTitle from './SectionTitle';

export default function About() {
  return <Box id="about" component="section" sx={{ py: { xs: 10, md: 14 }, bgcolor: '#0b0e13' }}><Container maxWidth="lg">
    <SectionTitle eyebrow="About Suraj" title="Security-minded. Delivery-focused." />
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.5fr .5fr' }, gap: 3, alignItems: 'stretch' }}>
      <Typography sx={{ fontSize: { xs: '1.25rem', md: '1.7rem' }, lineHeight: 1.55, maxWidth: 820 }}>I’m an F5 Engineer with 12+ years across application security, network security and enterprise delivery. I help teams protect critical applications, modernize large F5 environments and execute complex migrations without compromising availability.</Typography>
      <Stack spacing={2}>
        <Paper variant="outlined" sx={{ p: 2.5, bgcolor: 'rgba(255,255,255,.02)', borderColor: 'rgba(255,255,255,.1)' }}><LocationOnOutlined color="primary" /><Typography fontWeight={800} sx={{ mt: 1 }}>Dubai, United Arab Emirates</Typography><Typography color="text.secondary" variant="body2">Currently based in the UAE</Typography></Paper>
        <Paper variant="outlined" sx={{ p: 2.5, bgcolor: 'rgba(255,255,255,.02)', borderColor: 'rgba(255,255,255,.1)' }}><SecurityRounded color="secondary" /><Typography fontWeight={800} sx={{ mt: 1 }}>F5 Certified Solution Expert</Typography><Typography color="text.secondary" variant="body2">Certified across the F5 stack</Typography></Paper>
      </Stack>
    </Box>
  </Container></Box>;
}
