'use client';
import Image from 'next/image';

type Props = { src?: string; alt?: string };

export default function RightImage({ src = '/login_bg.svg', alt = 'Doctor' }: Props) {
  return <Image src={src} alt={alt} fill style={{ objectFit: 'cover', borderRadius: '24px' }} priority />;
}
