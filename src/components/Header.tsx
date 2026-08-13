'use client';

import CloseRounded from '@mui/icons-material/CloseRounded';
import DownloadRounded from '@mui/icons-material/DownloadRounded';
import MenuRounded from '@mui/icons-material/MenuRounded';
import { AppBar, Box, Button, Container, Drawer, IconButton, Link, Stack, Toolbar, Typography } from '@mui/material';
import { useState } from 'react';

const links = [['About', '#about'], ['Expertise', '#expertise'], ['Experience', '#experience'], ['Credentials', '#credentials'], ['Contact', '#contact']];

export default function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <AppBar position="fixed" elevation={0} sx={{ bgcolor: 'rgba(7,9,13,.86)', backdropFilter: 'blur(18px)', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
      <Container maxWidth="lg"><Toolbar disableGutters sx={{ minHeight: 68 }}>
        <Link href="#home" underline="none" aria-label="Suraj Sah, back to top" sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexShrink: 0 }}>
          <Box aria-hidden sx={{ width: 12, height: 12, bgcolor: 'primary.main', borderRadius: '50%', boxShadow: '0 0 20px #ef3e42' }} />
          <Typography fontFamily="Arial, sans-serif" fontWeight={800}>SURAJ SAH</Typography>
        </Link>
        <Box component="nav" aria-label="Main navigation" sx={{ ml: 'auto', display: { xs: 'none', lg: 'flex' }, gap: 3 }}>
          {links.map(([label, href]) => <Link key={label} href={href} color="text.secondary" underline="none" sx={{ fontSize: '.92rem', '&:hover, &:focus-visible': { color: 'text.primary' } }}>{label}</Link>)}
        </Box>
        <Button component="a" href="/resume/Suraj_Sah_Resume.pdf" download variant="contained" startIcon={<DownloadRounded />} sx={{ ml: { xs: 'auto', lg: 3 }, minHeight: 40, px: 2.5, display: { xs: 'none', sm: 'inline-flex' }, color: '#fff', boxShadow: '0 8px 24px rgba(239,62,66,.24)', '&:hover': { bgcolor: 'primary.light', boxShadow: '0 10px 30px rgba(239,62,66,.35)' } }}>Resume</Button>
        <IconButton aria-label="Open navigation menu" onClick={() => setOpen(true)} color="inherit" sx={{ ml: { xs: 'auto', sm: 1 }, display: { lg: 'none' } }}><MenuRounded /></IconButton>
      </Toolbar></Container>
    </AppBar>
    <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: 'min(86vw, 360px)', p: 3, bgcolor: '#0b0e13' } }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}><IconButton aria-label="Close navigation menu" onClick={() => setOpen(false)}><CloseRounded /></IconButton></Box>
      <Stack component="nav" aria-label="Mobile navigation" spacing={1} sx={{ mt: 4 }}>
        {links.map(([label, href]) => <Button key={label} component="a" href={href} onClick={() => setOpen(false)} color="inherit" sx={{ justifyContent: 'flex-start', fontSize: '1.25rem' }}>{label}</Button>)}
        <Button component="a" href="/resume/Suraj_Sah_Resume.pdf" download variant="contained" startIcon={<DownloadRounded />} sx={{ mt: 2 }}>Download resume</Button>
      </Stack>
    </Drawer>
  </>;
}
