import * as React from 'react'
import { cn } from '@/lib/utils'

const SIZE_CLASSES = {
  sm: 'h-[30px] text-xs px-2.5',
  md: 'h-9 text-sm px-3',
  lg: 'h-[42px] text-sm px-3.5',
} as const

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  size?: keyof typeof SIZE_CLASSES
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      size = 'md',
      ...props
    },
    ref,
  ) => {
    const hasAffix = leftIcon || rightIcon
    const isInvalid = Boolean(
      error ||
        props['aria-invalid'] === true ||
        props['aria-invalid'] === 'true',
    )
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label className="text-sm font-medium leading-none">
            {label}
          </label>
        )}
        {hasAffix ? (
          <div
            className={cn(
              'flex w-full items-center gap-2 rounded-md border-[1.5px] border-input bg-card shadow-xs transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/25',
              SIZE_CLASSES[size],
              isInvalid &&
                'border-destructive focus-within:border-destructive focus-within:ring-destructive/25',
              className,
            )}
          >
            {leftIcon && (
              <span className="shrink-0 text-muted-foreground">{leftIcon}</span>
            )}
            <input
              type={type}
              className="h-full w-full flex-1 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
              ref={ref}
              {...props}
            />
            {rightIcon && (
              <span className="shrink-0 text-muted-foreground">
                {rightIcon}
              </span>
            )}
          </div>
        ) : (
          <input
            type={type}
            className={cn(
              'flex w-full rounded-md border-[1.5px] border-input bg-card shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50',
              SIZE_CLASSES[size],
              isInvalid &&
                'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/25',
              className,
            )}
            ref={ref}
            {...props}
          />
        )}
        {error ? (
          <p className="text-xs text-destructive">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-muted-foreground">{helperText}</p>
        ) : null}
      </div>
    )
  },
)
Input.displayName = 'Input'

export { Input }
