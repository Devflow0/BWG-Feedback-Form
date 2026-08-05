'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  value: number;
  onChange: (value: number) => void;
}

export default function StarRating({ value, onChange }: StarRatingProps) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className="focus:outline-none transition-transform hover:scale-110"
          style={{ background: 'transparent', border: 'none' }}
        >
          <Star
            size={36}
            fill={(hover || value) >= star ? 'var(--color-fg)' : 'transparent'}
            color={(hover || value) >= star ? 'var(--color-fg)' : 'var(--color-border-hover)'}
            className="transition-colors duration-200"
            strokeWidth={1}
          />
        </button>
      ))}
    </div>
  );
}
