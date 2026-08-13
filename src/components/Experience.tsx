import { Box, Container, Typography } from '@mui/material';
import SectionTitle from './SectionTitle';
import { experience } from '@/data/portfolio';

export default function Experience() {
  return <Box id="experience" component="section" sx={{ py: { xs: 8, md: 11 }, bgcolor: '#0b0e13' }}><Container maxWidth="lg">
    <SectionTitle eyebrow="Career journey" title="A decade at the edge of application security." />
    <Box>{experience.map((item, index) => <Box key={item.role} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '220px 1fr' }, gap: { xs: 1.5, md: 7 }, py: { xs: 3.5, md: 4 }, borderTop: '1px solid rgba(255,255,255,.1)' }}>
      <Typography color={index === 0 ? 'primary.light' : 'text.secondary'} fontWeight={700}>{item.period}</Typography><Box><Typography component="h3" variant="h4" sx={{ fontSize: { xs: '1.55rem', md: '2.1rem' } }}>{item.role}</Typography><Typography sx={{ mt: .7, color: 'secondary.main', fontWeight: 700 }}>{item.company}</Typography><Typography color="text.secondary" sx={{ mt: 2, maxWidth: 760, lineHeight: 1.8 }}>{item.copy}</Typography></Box>
    </Box>)}</Box>
  </Container></Box>;
}
