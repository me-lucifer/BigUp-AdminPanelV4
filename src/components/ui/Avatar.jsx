import { cn } from '../../lib/cn.js';
import { initials } from '../../lib/format.js';

const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-16 h-16 text-lg' };

export function Avatar({ name, photoUrl, size = 'md', className }) {
  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={name}
        className={cn('rounded-full object-cover bg-ink-raised', sizes[size], className)}
        loading="lazy"
      />
    );
  }
  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center bg-gradient-to-br from-brand-light to-brand-mid text-white font-semibold',
        sizes[size],
        className
      )}
    >
      {initials(name)}
    </div>
  );
}
