import LocationOnOutlined from '@mui/icons-material/LocationOnOutlined';
import SecurityRounded from '@mui/icons-material/SecurityRounded';
import { Box, Container, Paper, Stack, Typography } from '@mui/material';

export default function About() {
  return <Box id="about" component="section" sx={{ py: { xs: 8, md: 10 }, bgcolor: '#0b0e13' }}><Container maxWidth="lg">
    <Typography color="primary.light" fontWeight={800} letterSpacing=".16em" textTransform="uppercase" variant="overline">About Suraj</Typography>
    <Box sx={{ mt: 1.5, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.35fr .65fr' }, gap: { xs: 4, md: 7 }, alignItems: 'start' }}>
      <Box>
        <Typography component="h2" variant="h2" sx={{ fontSize: { xs: '2.5rem', md: '3.8rem' }, lineHeight: 1.02, maxWidth: 800 }}>Security expertise.<br /><Box component="span" color="text.secondary">Business resilience.</Box></Typography>
        <Box sx={{ mt: 4, pl: { xs: 2.5, md: 3.5 }, borderLeft: '3px solid', borderColor: 'primary.main' }}>
          <Typography sx={{ fontSize: { xs: '1.1rem', md: '1.35rem' }, lineHeight: 1.7, maxWidth: 820 }}>I’m an F5 Engineer with 12+ years across application security, network security and enterprise delivery. I help teams protect critical applications, modernize large F5 environments and execute complex migrations without compromising availability.</Typography>
        </Box>
      </Box>
      <Stack spacing={1.5}>
        <Paper variant="outlined" sx={{ p: 2.5, display: 'flex', gap: 2, alignItems: 'center', bgcolor: 'rgba(255,255,255,.025)', borderColor: 'rgba(255,255,255,.1)' }}><Box sx={{ width: 44, height: 44, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: 'rgba(239,62,66,.1)', color: 'primary.light', flexShrink: 0 }}><LocationOnOutlined /></Box><Box><Typography fontWeight={800}>Dubai, UAE</Typography><Typography color="text.secondary" variant="body2">Currently based in the Emirates</Typography></Box></Paper>
        <Paper variant="outlined" sx={{ p: 2.5, display: 'flex', gap: 2, alignItems: 'center', bgcolor: 'rgba(255,255,255,.025)', borderColor: 'rgba(255,255,255,.1)' }}><Box sx={{ width: 44, height: 44, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: 'rgba(86,214,201,.09)', color: 'secondary.main', flexShrink: 0 }}><SecurityRounded /></Box><Box><Typography fontWeight={800}>F5 Certified Solution Expert</Typography><Typography color="text.secondary" variant="body2">Certified across the F5 stack</Typography></Box></Paper>
      </Stack>
    </Box>
  </Container></Box>;
}
