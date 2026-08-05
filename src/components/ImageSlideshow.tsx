'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const images = [
  '/images/7K4A0289-Edit_compressed.webp',
  '/images/7K4A0310-Edit_compressed.webp',
  '/images/7K4A0327-Edit_compressed.webp',
  '/images/7K4A0399-Edit_compressed.webp',
  '/images/7K4A8108-Edit_compressed.webp',
  '/images/7K4A8144-Edit_compressed.webp',
];

export default function ImageSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, overflow: 'hidden' }}>
      {images.map((src, index) => (
        <div
          key={src}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: index === currentIndex ? 1 : 0,
            transition: 'opacity 1.5s ease-in-out',
          }}
        >
          <Image
            src={src}
            alt="Hotel Property"
            fill
            style={{ objectFit: 'cover' }}
            priority={index === 0}
          />
        </div>
      ))}
      {/* Dark overlay to ensure text is readable */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        zIndex: 1,
      }} />
    </div>
  );
}
