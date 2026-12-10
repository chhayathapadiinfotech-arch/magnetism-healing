import Image from 'next/image'
import { cn } from '@/lib/utils'

export function BrandLogo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <span className={cn('inline-flex items-center rounded-lg bg-card px-2 py-1 shadow-sm', className)}>
      <Image
        src="/images/sacred-energy-vastu-logo.webp"
        alt="Sacred Energy Vastu"
        width={770}
        height={340}
        priority={priority}
        className="h-full w-auto object-contain"
      />
    </span>
  )
}
