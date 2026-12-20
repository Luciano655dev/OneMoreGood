"use client"

import { useState } from "react"

import { useSiteLocale } from "@/app/hooks/useSiteLocale"
import colors from "@/components/colors"
import ProgressiveImage from "@/components/Home/Objects/ProgressiveImage"
import SalesPhotoLightbox from "@/components/Home/Objects/SalesPhotoLightbox"
import SectionTitle from "@/components/Home/Objects/SectionTitle"
import {
  SALES_PHOTOS,
  salesPhotoSrc,
  type SalesPhotoId,
  type SalesRegion,
} from "@/data/salesPhotos"

const regions: SalesRegion[] = ["us", "br"]

// U.S. photos are portrait (two rows of four). Brazil photos are landscape:
// three larger ones, then a row of four.
function tileClass(region: SalesRegion, index: number) {
  if (region === "us") return "aspect-[3/4] md:col-span-3"
  if (index === 0) return "col-span-2 aspect-[3/2] md:col-span-4"
  return `aspect-[3/2] ${index < 3 ? "md:col-span-4" : "md:col-span-3"}`
}

export default function SalesProof() {
  const { t } = useSiteLocale()
  const copy = t.home.salesProof
  const [openPhoto, setOpenPhoto] = useState<SalesPhotoId | null>(null)

  return (
    <section id="sales" className="mx-auto max-w-7xl px-6 py-16 md:py-20">
      <SectionTitle title={copy.title} desc={copy.description} />

      {regions.map((region) => {
        const regionCopy = copy.regions[region]

        return (
          <div
            key={region}
            className="mt-12 grid gap-6 pt-6 lg:grid-cols-12 lg:gap-8"
            style={{ borderTop: `2px solid ${colors.ink}` }}
          >
            <div className="lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
              <h3 className="text-xl font-black">{regionCopy.name}</h3>
              <div
                className="mt-3 text-5xl font-black leading-none tracking-tight"
                style={{ color: colors.accent }}
              >
                {regionCopy.stat}
              </div>
              <p
                className="mt-3 max-w-xs leading-relaxed"
                style={{ color: colors.muted }}
              >
                {regionCopy.text}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4 lg:col-span-9">
              {SALES_PHOTOS.filter((photo) => photo.region === region).map(
                ({ id }, index) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setOpenPhoto(id)}
                    aria-label={`${copy.openPhoto}: ${copy.photoAlts[id]}`}
                    className={`salesTile relative overflow-hidden focus-visible:outline-4 focus-visible:outline-offset-4 ${tileClass(region, index)}`}
                    style={{
                      background: colors.sand,
                      border: `2px solid ${colors.ink}`,
                    }}
                  >
                    <ProgressiveImage
                      src={salesPhotoSrc(id)}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 50vw, 320px"
                      className="object-cover"
                    />
                  </button>
                )
              )}
            </div>
          </div>
        )
      })}

      {openPhoto ? (
        <SalesPhotoLightbox
          photoId={openPhoto}
          onChange={setOpenPhoto}
          onClose={() => setOpenPhoto(null)}
        />
      ) : null}
    </section>
  )
}
