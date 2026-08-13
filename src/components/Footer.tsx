import { Box, Container, Divider, Link, Stack, Typography } from '@mui/material';

export default function Footer() {
  return <Box component="footer" sx={{ pb: 4, bgcolor: '#07090d' }}><Container maxWidth="lg">
    <Divider sx={{ mb: 4, borderColor: 'rgba(255,255,255,.1)' }} />
    <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={2}>
      <Typography color="text.secondary" variant="body2">© {new Date().getFullYear()} Suraj Sah. All rights reserved.</Typography>
      <Typography color="text.secondary" variant="body2">Powered by <Link href="https://gulashan.vercel.app/" target="_blank" rel="noopener noreferrer" color="text.primary">Gulshan</Link></Typography>
    </Stack>
  </Container></Box>;
}
