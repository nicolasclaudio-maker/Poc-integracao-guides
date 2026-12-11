'use client'

import * as React from 'react'
import Link from 'next/link'
import {
  AlertTriangle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Film,
  HelpCircle,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  GUIDE_BY_SLUG,
  stepIndexForField,
  type GuideMedia,
  type GuideSlug,
  type IntegrationGuide,
} from '@/lib/help/integration-guides'
import { renderBold } from '@/lib/help/render-bold'
import { cn } from '@/lib/utils'

const ENV_DEFAULT_ENABLED =
  process.env.NEXT_PUBLIC_POC_INTEGRATION_GUIDES !== 'false'

function readGuidesEnabled(): boolean {
  if (typeof document === 'undefined') return ENV_DEFAULT_ENABLED
  const override = document.documentElement.dataset.integrationGuides
  if (override === 'off') return false
  if (override === 'on') return true
  return ENV_DEFAULT_ENABLED
}

function subscribeGuidesEnabled(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener('integration-guides-flag-change', callback)
  return () =>
    window.removeEventListener('integration-guides-flag-change', callback)
}

function useGuidesEnabled(): boolean {
  return React.useSyncExternalStore(
    subscribeGuidesEnabled,
    readGuidesEnabled,
    () => ENV_DEFAULT_ENABLED,
  )
}

function readReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {}
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

function usePrefersReducedMotion(): boolean {
  return React.useSyncExternalStore(
    subscribeReducedMotion,
    readReducedMotion,
    () => false,
  )
}

export interface GuideStepMediaProps {
  media?: GuideMedia
  tier: IntegrationGuide['tier']
  stepTitle: string
  expanded?: boolean
  showPlaceholder?: boolean
}

export function GuideStepMedia({
  media,
  tier,
  stepTitle,
  expanded = false,
  showPlaceholder = true,
}: GuideStepMediaProps) {
  const reducedMotion = usePrefersReducedMotion()

  if (!media) {
    if (!showPlaceholder || tier === 'text') return null

    const label =
      tier === 'video'
        ? 'Vídeo curto (.webm) em produção'
        : 'Print anotado (.webp) em produção'

    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--border)] bg-[var(--bg-subtle)] px-4 text-center text-[var(--fg-muted)]',
          expanded ? 'min-h-72 py-10' : 'min-h-44 py-7',
        )}
      >
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
          {tier === 'video' ? (
            <Film className="h-5 w-5" />
          ) : (
            <ImageIcon className="h-5 w-5" />
          )}
        </div>
        <p className="text-sm font-medium text-[var(--fg)]">
          Mídia em produção
        </p>
        <p className="max-w-md text-xs text-[var(--fg-muted)]">
          {label} — passo &ldquo;{stepTitle}&rdquo;
        </p>
      </div>
    )
  }

  if (media.kind === 'video') {
    return (
      <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-black">
        <video
          key={media.src}
          src={media.src}
          poster={media.poster}
          aria-label={media.alt}
          autoPlay={!reducedMotion}
          muted
          loop
          playsInline
          controls={reducedMotion}
          preload="none"
          className={cn(
            'w-full object-contain',
            expanded ? 'max-h-[60vh]' : 'max-h-72',
          )}
        />
      </div>
    )
  }

  if (media.kind === 'youtube') {
    const startParam =
      media.startSeconds && media.startSeconds > 0
        ? `&start=${Math.floor(media.startSeconds)}`
        : ''
    const embedSrc = `https://www.youtube-nocookie.com/embed/${media.videoId}?rel=0${startParam}`
    const watchUrl = `https://www.youtube.com/watch?v=${media.videoId}${
      media.startSeconds && media.startSeconds > 0
        ? `&t=${Math.floor(media.startSeconds)}s`
        : ''
    }`

    return (
      <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-black">
        <div
          className={cn(
            'relative aspect-video w-full',
            expanded ? 'max-h-[60vh]' : 'max-h-72',
          )}
        >
          <iframe
            src={embedSrc}
            title={media.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--fg-muted)]">
          <span className="truncate">{media.title}</span>
          <a
            href={watchUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--accent-fg)] hover:underline"
          >
            Abrir no YouTube
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    )
  }

  if (media.kind === 'link') {
    return (
      <div className="flex flex-col items-start justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-fg)]">
            Material oficial de referência
          </p>
          <p className="text-sm text-[var(--fg-muted)]">{media.description}</p>
        </div>
        <Button variant="outline" size="sm" asChild className="shrink-0">
          <a href={media.href} target="_blank" rel="noreferrer">
            {media.label}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        className={cn(
          'w-full object-contain',
          expanded ? 'max-h-[60vh]' : 'max-h-72',
        )}
      />
    </div>
  )
}

export interface IntegrationGuideDialogProps {
  slug: GuideSlug
  open: boolean
  onOpenChange: (open: boolean) => void
  initialField?: string
}

export function IntegrationGuideDialog({
  slug,
  open,
  onOpenChange,
  initialField,
}: IntegrationGuideDialogProps) {
  if (!open) return null
  return (
    <IntegrationGuideDialogOpen
      slug={slug}
      onOpenChange={onOpenChange}
      initialField={initialField}
    />
  )
}

function IntegrationGuideDialogOpen({
  slug,
  onOpenChange,
  initialField,
}: Omit<IntegrationGuideDialogProps, 'open'>) {
  const guide = GUIDE_BY_SLUG[slug]
  const initialStep = React.useMemo(
    () => stepIndexForField(guide, initialField),
    [guide, initialField],
  )
  const [stepIndex, setStepIndex] = React.useState(initialStep)
  const [expanded, setExpanded] = React.useState(false)

  const totalSteps = guide.steps.length
  const safeIndex = Math.min(Math.max(stepIndex, 0), totalSteps - 1)
  const currentStep = guide.steps[safeIndex]
  const isFirst = safeIndex === 0
  const isLast = safeIndex === totalSteps - 1

  const handleContentKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      setStepIndex((prev) => Math.min(prev + 1, totalSteps - 1))
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setStepIndex((prev) => Math.max(prev - 1, 0))
    }
  }

  return (
    <AlertDialog open onOpenChange={onOpenChange}>
      <AlertDialogContent
        role="dialog"
        onOverlayClick={() => onOpenChange(false)}
        onEscapeKeyDown={() => onOpenChange(false)}
        onKeyDown={handleContentKeyDown}
        className={cn(
          'max-h-[90vh] overflow-y-auto transition-[max-width]',
          expanded ? 'max-w-5xl' : 'max-w-2xl',
        )}
      >
        <AlertDialogHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">
                  Passo {safeIndex + 1} de {totalSteps}
                </Badge>
                <Badge variant="secondary">
                  <Clock className="h-3 w-3" />~{guide.estimatedMinutes} min
                </Badge>
              </div>
              <AlertDialogTitle>{guide.title}</AlertDialogTitle>
              <AlertDialogDescription>{guide.summary}</AlertDialogDescription>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setExpanded((prev) => !prev)}
                aria-label={expanded ? 'Reduzir modal' : 'Ampliar modal'}
              >
                {expanded ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Reduzir</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Ampliar</span>
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => onOpenChange(false)}
                aria-label="Fechar guia"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </AlertDialogHeader>

        {/* Stepper progress pills (24px hit area, 8px visual bar) */}
        <ol
          className="flex items-center gap-1.5"
          aria-label="Passos do guia"
        >
          {guide.steps.map((step, idx) => (
            <li key={step.id} className="flex-1">
              <button
                type="button"
                aria-current={idx === safeIndex ? 'step' : undefined}
                aria-label={`Passo ${idx + 1}: ${step.title}`}
                onClick={() => setStepIndex(idx)}
                className="flex h-6 w-full cursor-pointer items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  className={cn(
                    'block h-2 w-full rounded-full transition',
                    idx === safeIndex
                      ? 'bg-[var(--accent)]'
                      : idx < safeIndex
                        ? 'bg-[var(--accent)]/40'
                        : 'bg-[var(--border)]',
                  )}
                />
              </button>
            </li>
          ))}
        </ol>

        {/* Active step only */}
        <div
          aria-live="polite"
          className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
        >
          {isFirst && guide.prerequisites.length > 0 && (
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs text-[var(--fg-muted)]">
              <p className="font-semibold text-[var(--fg)]">Pré-requisitos:</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                {guide.prerequisites.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-1.5">
            <h3 className="text-base font-semibold text-[var(--fg)]">
              {safeIndex + 1}. {currentStep.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
              {renderBold(currentStep.body)}
            </p>
          </div>

          <GuideStepMedia
            media={currentStep.media}
            tier={guide.tier}
            stepTitle={currentStep.title}
            expanded={expanded}
          />

          {currentStep.warning && (
            <div className="flex items-start gap-2.5 rounded-lg border border-[var(--amber)]/35 bg-[var(--amber-subtle)] px-3.5 py-2.5 text-xs text-[var(--amber-fg)]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <p>{currentStep.warning}</p>
            </div>
          )}

          {isLast && guide.troubleshooting.length > 0 && (
            <details className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm">
              <summary className="cursor-pointer font-medium text-[var(--fg)]">
                Problemas comuns ({guide.troubleshooting.length})
              </summary>
              <dl className="mt-3 space-y-2.5 text-xs">
                {guide.troubleshooting.map((item) => (
                  <div key={item.q} className="space-y-0.5">
                    <dt className="font-semibold text-[var(--fg)]">{item.q}</dt>
                    <dd className="text-[var(--fg-muted)]">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </details>
          )}
        </div>

        <AlertDialogFooter>
          <div className="flex items-center gap-2">
            <Link
              href={`/manual/integracoes/${guide.slug}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--fg-muted)] transition hover:text-[var(--accent-fg)]"
            >
              Abrir manual completo
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isFirst}
              onClick={() => setStepIndex((prev) => Math.max(prev - 1, 0))}
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </Button>
            {isLast ? (
              <Button
                type="button"
                size="sm"
                onClick={() => onOpenChange(false)}
              >
                Concluir
              </Button>
            ) : (
              <Button
                type="button"
                size="sm"
                onClick={() =>
                  setStepIndex((prev) => Math.min(prev + 1, totalSteps - 1))
                }
              >
                Próximo
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export interface IntegrationGuideButtonProps {
  slug: GuideSlug
  label?: string
  variant?: 'outline' | 'secondary' | 'ghost'
  size?: 'sm' | 'default'
  className?: string
}

export function IntegrationGuideButton({
  slug,
  label = 'Como configurar',
  variant = 'outline',
  size = 'sm',
  className,
}: IntegrationGuideButtonProps) {
  const enabled = useGuidesEnabled()
  const [open, setOpen] = React.useState(false)

  if (!enabled) return null

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={() => setOpen(true)}
        data-guide-trigger={slug}
        className={className}
      >
        <BookOpen className="h-3.5 w-3.5" />
        {label}
      </Button>
      <IntegrationGuideDialog
        slug={slug}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  )
}

export interface GuideFieldHintProps {
  slug: GuideSlug
  field: string
  label?: string
  className?: string
}

export function GuideFieldHint({
  slug,
  field,
  label = 'Onde encontro?',
  className,
}: GuideFieldHintProps) {
  const enabled = useGuidesEnabled()
  const [open, setOpen] = React.useState(false)

  if (!enabled) return null

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-guide-field-hint={`${slug}:${field}`}
        className={cn(
          'inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[var(--accent-fg)] transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]',
          className,
        )}
      >
        <HelpCircle className="h-3.5 w-3.5" />
        {label}
      </button>
      <IntegrationGuideDialog
        slug={slug}
        open={open}
        onOpenChange={setOpen}
        initialField={field}
      />
    </>
  )
}
