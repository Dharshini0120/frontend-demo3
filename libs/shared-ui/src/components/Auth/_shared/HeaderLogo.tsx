'use client';
import Image from 'next/image';
import { Box } from '@mui/material';

type HeaderLogoProps = {
  src?: string;
  alt?: string;
};

export default function HeaderLogo({
  src = '/medical-logo.png',
  alt = 'Company Logo',
}: HeaderLogoProps) {
  return (
    <Box sx={{ mt: { xs: 0, xl: '13px' } }}>
      <Image
        src={src}
        alt={alt}
        width={100}
        height={100}
        quality={100}
        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
        priority
      />
    </Box>
  );
}
