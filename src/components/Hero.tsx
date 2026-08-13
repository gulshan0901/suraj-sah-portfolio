import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import LinkedIn from '@mui/icons-material/LinkedIn';
import WhatsApp from '@mui/icons-material/WhatsApp';
import WorkOutlineRounded from '@mui/icons-material/WorkOutlineRounded';
import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import Image from 'next/image';

export default function Hero() {
  return <Box id="home" component="section" sx={{ minHeight: { xs: 'auto', md: 'min(100svh, 820px)' }, display: 'grid', alignItems: 'center', pt: { xs: 13, md: 11 }, pb: { xs: 8, md: 4 }, overflow: 'hidden', position: 'relative', background: 'radial-gradient(circle at 82% 38%, rgba(239,62,66,.15), transparent 29%), radial-gradient(circle at 10% 75%, rgba(86,214,201,.08), transparent 25%)' }}>
    <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: .16, backgroundImage: 'linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)', backgroundSize: '64px 64px', maskImage: 'linear-gradient(to bottom,black,transparent 90%)' }} />
    <Container maxWidth="lg" sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.28fr .72fr' }, alignItems: 'center', gap: { xs: 7, md: 5 } }}>
      <Box>
        <Chip label="F5 ENGINEER · DUBAI, UAE" sx={{ mb: 2.5, bgcolor: 'rgba(239,62,66,.1)', color: 'primary.light', border: '1px solid rgba(239,62,66,.3)', fontWeight: 800, letterSpacing: '.1em' }} />
        <Typography component="h1" variant="h1" sx={{ fontSize: { xs: '3.65rem', sm: '5.1rem', md: '5.6rem', lg: '6.5rem' }, lineHeight: .86 }}>SECURING<br /><Box component="span" sx={{ color: 'primary.main' }}>EVERY</Box> FLOW.</Typography>
        <Typography color="text.secondary" sx={{ mt: 3, maxWidth: 650, fontSize: { xs: '1.05rem', md: '1.12rem' }, lineHeight: 1.6 }}>I design, secure and modernize mission-critical application delivery—turning complex F5 estates into resilient, high-performing digital infrastructure.</Typography>
        <Stack direction="row" useFlexGap flexWrap={{ xs: 'wrap', lg: 'nowrap' }} gap={1} sx={{ mt: 3.5, alignItems: 'center' }}>
          <Button href="#experience" component="a" variant="contained" endIcon={<ArrowOutwardRounded />} sx={{ px: 2.25, whiteSpace: 'nowrap' }}>Explore my work</Button>
          <Button href="mailto:surajsah_7@live.com?subject=F5%20Engineering%20Opportunity" component="a" variant="outlined" color="inherit" startIcon={<WorkOutlineRounded />} sx={{ px: 1.75, whiteSpace: 'nowrap', borderColor: 'rgba(255,255,255,.16)' }}>Hire me</Button>
          <Button href="https://wa.me/917530942120" target="_blank" rel="noopener noreferrer" component="a" variant="outlined" color="inherit" startIcon={<WhatsApp />} sx={{ px: 1.75, whiteSpace: 'nowrap', borderColor: 'rgba(255,255,255,.16)' }}>Let’s connect</Button>
          <Button href="/resume/Suraj_Sah_Resume.pdf" download component="a" variant="contained" startIcon={<DescriptionOutlined />} sx={{ px: 1.8, whiteSpace: 'nowrap', bgcolor: 'rgba(239,62,66,.18)', border: '1px solid rgba(239,62,66,.6)', '&:hover': { bgcolor: 'primary.main' } }}>Resume</Button>
          <Button href="https://www.linkedin.com/in/connect2suraj/" target="_blank" rel="noopener noreferrer" component="a" variant="outlined" color="inherit" startIcon={<LinkedIn />} sx={{ px: 1.75, whiteSpace: 'nowrap', borderColor: 'rgba(255,255,255,.16)' }}>LinkedIn</Button>
        </Stack>
        <Stack direction="row" spacing={{ xs: 3, sm: 5 }} sx={{ mt: 4 }}>
          {[['12+', 'Years in security'], ['500+', 'Devices managed'], ['80K+', 'VIPs protected']].map(([metric, label]) => <Box key={label}><Typography variant="h5" fontWeight={800} fontFamily="Arial, sans-serif">{metric}</Typography><Typography variant="caption" color="text.secondary">{label}</Typography></Box>)}
        </Stack>
      </Box>
      <Box sx={{ position: 'relative', mx: { xs: 'auto', md: 0 }, width: '100%', maxWidth: { xs: 430, md: 360 } }}>
        <Box sx={{ position: 'absolute', inset: '-10px 18px 18px -10px', border: '1px solid rgba(239,62,66,.55)', borderRadius: 8, transform: 'rotate(-3deg)' }} />
        <Box sx={{ position: 'relative', aspectRatio: '3 / 4', maxHeight: { md: 610 }, borderRadius: 8, overflow: 'hidden', bgcolor: 'background.paper', boxShadow: '0 32px 80px rgba(0,0,0,.5)' }}>
          <Image src="/suraj-sah.png" alt="Suraj Sah, F5 Engineer, in an application security workspace" fill priority sizes="(max-width: 900px) 90vw, 390px" style={{ objectFit: 'cover', objectPosition: '50% 42%' }} />
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(7,9,13,.35),transparent 40%)' }} />
        </Box>
      </Box>
    </Container>
  </Box>;
}
