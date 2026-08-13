import { Box, Container, Paper, Typography } from '@mui/material';
import SectionTitle from './SectionTitle';
import { capabilities } from '@/data/portfolio';

export default function Expertise() {
  return <Box id="expertise" component="section" sx={{ py: { xs: 10, md: 16 } }}><Container maxWidth="lg">
    <SectionTitle eyebrow="Core expertise" title="Built for pressure. Engineered for trust." intro="From the edge to the application, I combine security depth with delivery discipline to keep essential services protected and available." />
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2,1fr)' }, gap: 2 }}>
      {capabilities.map(([title, copy], i) => <Paper key={title} variant="outlined" sx={{ p: { xs: 3, md: 4.5 }, bgcolor: 'rgba(17,21,28,.55)', borderColor: 'rgba(255,255,255,.1)', transition: 'border-color .25s, transform .25s', '&:hover': { borderColor: 'primary.main', transform: 'translateY(-4px)' } }}>
        <Typography color="primary.light" fontFamily="Arial, sans-serif" fontWeight={800}>0{i + 1}</Typography><Typography component="h3" variant="h5" sx={{ mt: 5, mb: 1.5 }}>{title}</Typography><Typography color="text.secondary" lineHeight={1.75}>{copy}</Typography>
      </Paper>)}
    </Box>
  </Container></Box>;
}
