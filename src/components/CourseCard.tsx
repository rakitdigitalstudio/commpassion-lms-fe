import { useTranslation } from 'react-i18next'

import { Button, type ButtonVariant } from '@/components/Button'
import { Card } from '@/components/Card'
import { CourseCoverImage, CourseProgressRow, CourseStatsRow } from '@/components/CourseCardParts'
import type { CourseCardProps } from '@/components/CourseCard.types'
import type { Status } from '@/components/StatusBadge'
import { formatIdr } from '@/lib/format-currency'

const ctaVariantByStatus: Record<Status, ButtonVariant> = {
  'in-progress': 'primary',
  completed: 'success',
  'not-started': 'accent',
}

/**
 * Composes the atoms in CourseCardParts.tsx rather than branching inside
 * one big block, so a future card layout can reuse just the pieces it
 * needs. Public props (the `CourseCardProps` discriminated union) are
 * unchanged from before this refactor — see StyleGuide.tsx.
 */
export function CourseCard(props: CourseCardProps) {
  const { t } = useTranslation()

  return (
    <Card padded={false} className="overflow-hidden">
      <CourseCoverImage
        title={props.title}
        instructorName={props.instructorName}
        imageSrc={props.imageSrc}
        bannerClassName={props.bannerClassName}
      />

      <div className="flex flex-col gap-5 p-5">
        <div className="flex flex-col gap-2">
          <p className="text-h3 font-medium">{props.title}</p>
          <p className="text-sm text-muted">By {props.instructorName}</p>
        </div>

        {props.variant === 'catalog' && props.owned ? (
          <Button variant="primary" className="w-full" onClick={props.onViewClick}>
            {t('explore.viewCourse')}
          </Button>
        ) : props.variant === 'catalog' ? (
          <div className="flex items-center gap-3">
            <p className="flex-1 font-bold">{formatIdr(props.price)}</p>
            <Button variant="accent" className="w-[120px]" onClick={props.onBuyClick}>
              {t('explore.buyNow')}
            </Button>
          </div>
        ) : (
          <>
            <CourseStatsRow
              moduleCount={props.moduleCount}
              completedModules={props.completedModules}
            />
            <CourseProgressRow status={props.status} progress={props.progress} />
            <Button
              variant={ctaVariantByStatus[props.status]}
              className="w-full"
              onClick={props.onCtaClick}
            >
              {props.ctaLabel}
            </Button>
          </>
        )}
      </div>
    </Card>
  )
}
