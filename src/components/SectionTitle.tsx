import { Box, Typography } from '@mui/material';

export default function SectionTitle({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return <Box sx={{ mb: { xs: 5, md: 7 }, maxWidth: 760 }}>
    <Typography color="primary.light" fontWeight={800} letterSpacing=".16em" textTransform="uppercase" variant="overline">{eyebrow}</Typography>
    <Typography component="h2" variant="h2" sx={{ mt: 1, fontSize: { xs: '2.25rem', md: '4rem' }, lineHeight: 1.05 }}>{title}</Typography>
    {intro && <Typography color="text.secondary" sx={{ mt: 2.5, fontSize: '1.05rem', lineHeight: 1.8 }}>{intro}</Typography>}
  </Box>;
}
