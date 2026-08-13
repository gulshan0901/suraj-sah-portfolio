import VerifiedRounded from '@mui/icons-material/VerifiedRounded';
import { Box, Chip, Container, Paper, Stack, Typography } from '@mui/material';
import { certifications } from '@/data/portfolio';
import SectionTitle from './SectionTitle';

export default function Credentials() {
  return <Box id="credentials" component="section" sx={{ py: { xs: 10, md: 16 } }}><Container maxWidth="lg">
    <SectionTitle eyebrow="Credentials" title="Certified across the F5 stack." intro="Deep, validated expertise spanning application security, access, traffic management and DNS." />
    <Stack direction="row" useFlexGap flexWrap="wrap" gap={1.5}>{certifications.map(x => <Chip key={x} icon={<VerifiedRounded />} label={x} variant="outlined" sx={{ height: 48, px: 1, borderColor: 'rgba(255,255,255,.18)', fontWeight: 700, fontSize: '.95rem' }} />)}</Stack>
    <Paper variant="outlined" sx={{ mt: 7, p: { xs: 3, md: 5 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' }, gap: 3, bgcolor: 'rgba(86,214,201,.04)', borderColor: 'rgba(86,214,201,.25)' }}><Typography color="secondary.main" fontWeight={800} letterSpacing=".12em" variant="overline">Education</Typography><Box><Typography variant="h5">B.Tech in Computer Science Engineering</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>Synergy Institute of Engineering and Technology · Graduated cum laude</Typography></Box></Paper>
  </Container></Box>;
}
