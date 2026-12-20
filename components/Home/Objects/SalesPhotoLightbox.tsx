"use client"

import { useLayoutEffect, useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

import { useSiteLocale } from "@/app/hooks/useSiteLocale"
import colors from "@/components/colors"
import {
  SALES_PHOTOS,
  salesPhotoSrc,
  type SalesPhotoId,
} from "@/data/salesPhotos"

type SalesPhotoLightboxProps = {
  photoId: SalesPhotoId
  onChange: (id: SalesPhotoId) => void
  onClose: () => void
}

const controlStyle = {
  border: `2px solid ${colors.ink}`,
  background: colors.paper,
  color: colors.ink,
}

export default function SalesPhotoLightbox({
  photoId,
  onChange,
  onClose,
}: SalesPhotoLightboxProps) {
  const { t } = useSiteLocale()
  const copy = t.home.salesProof
  const dialogRef = useRef<HTMLDialogElement>(null)
  const index = SALES_PHOTOS.findIndex((photo) => photo.id === photoId)

  // A modal <dialog> traps focus and restores it on close. This must be a layout
  // effect so close() runs before React removes the dialog from the page.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    dialog?.showModal()

    return () => {
      document.body.style.overflow = previousOverflow
      dialog?.close()
    }
  }, [])

  function step(offset: number) {
    const next = (index + offset + SALES_PHOTOS.length) % SALES_PHOTOS.length
    onChange(SALES_PHOTOS[next].id)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={copy.modalTitle}
      className="m-auto w-[min(64rem,calc(100vw-2rem))] max-w-none backdrop:bg-black/80"
      style={{
        background: colors.paper,
        color: colors.ink,
        border: `2px solid ${colors.ink}`,
      }}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1)
        if (event.key === "ArrowRight") step(1)
      }}
    >
      <div
        className="flex items-center justify-between gap-4 px-4 py-3"
        style={{
          background: colors.sand,
          borderBottom: `2px solid ${colors.ink}`,
        }}
      >
        <div className="text-sm font-black tabular-nums">
          {index + 1} / {SALES_PHOTOS.length}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="p-2.5"
            style={controlStyle}
            onClick={() => step(-1)}
            aria-label={copy.previousPhoto}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="p-2.5"
            style={controlStyle}
            onClick={() => step(1)}
            aria-label={copy.nextPhoto}
          >
            <ChevronRight size={20} />
          </button>
          <button
            type="button"
            className="p-2.5"
            style={controlStyle}
            onClick={onClose}
            aria-label={copy.closePhoto}
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="relative h-[min(70vh,44rem)] bg-black">
        <Image
          key={photoId}
          src={salesPhotoSrc(photoId)}
          alt={copy.photoAlts[photoId]}
          fill
          quality={82}
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-contain"
        />
      </div>
      <p className="px-4 py-3 text-sm font-semibold" aria-live="polite">
        {copy.photoAlts[photoId]}
      </p>
    </dialog>
  )
}
