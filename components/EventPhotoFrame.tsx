'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

type EventPhotoFrameProps = {
  src: string;
  alt: string;
  /** Card thumbnails in the events grid */
  variant?: 'card' | 'modal';
  className?: string;
  /** e.g. Featured badge — rendered above images with z-index */
  overlay?: ReactNode;
};

/**
 * Mixed portrait/landscape photos: blurred cover backdrop + sharp contain foreground
 * so every shot sits in a uniform frame without harsh crops or empty bands.
 */
export function EventPhotoFrame({ src, alt, variant = 'card', className, overlay }: EventPhotoFrameProps) {
  const isCard = variant === 'card';

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden bg-slate-900/[0.06]',
        isCard ? 'aspect-[5/3] min-h-[11.5rem]' : 'aspect-[16/9] min-h-[14rem] sm:min-h-[17.5rem] max-h-[420px]',
        className
      )}
    >
      {/* Ambient fill — same image, cover + blur so frame always looks full */}
      <Image
        src={src}
        alt=""
        fill
        sizes={isCard ? '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw' : '(max-width: 896px) 100vw, 896px'}
        className="object-cover scale-[1.12] blur-2xl opacity-70 saturate-110"
        aria-hidden
        priority={false}
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-slate-950/[0.08] via-transparent to-slate-950/[0.12]"
        aria-hidden
      />

      {/* Sharp photo — full subject visible */}
      <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-3">
        <div className="relative h-full w-full">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={isCard ? '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw' : '(max-width: 896px) 100vw, 896px'}
            className="object-contain object-center drop-shadow-sm"
          />
        </div>
      </div>

      {overlay ? <div className="absolute inset-0 z-10 pointer-events-none">{overlay}</div> : null}
    </div>
  );
}
