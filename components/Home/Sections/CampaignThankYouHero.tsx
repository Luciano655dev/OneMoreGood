"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

import { useSiteLocale } from "@/app/hooks/useSiteLocale"
import colors from "@/components/colors"
import HandButton from "@/components/Home/Objects/HandButton"
import ProgressiveImage from "@/components/Home/Objects/ProgressiveImage"
import SalesPhotoLightbox from "@/components/Home/Objects/SalesPhotoLightbox"
import {
  salesPhotoSrc,
  type SalesPhotoId,
  type SalesRegion,
} from "@/data/salesPhotos"

type LineItem = { units: number; tilt: number } & (
  | { kind: "photo"; id: SalesPhotoId; aspect: string }
  | { kind: "tag"; region: SalesRegion }
)

const PORTRAIT = { units: 1.1, aspect: "3 / 4" }
const LANDSCAPE = { units: 1.5, aspect: "4 / 3" }

const lineItems: LineItem[] = [
  { kind: "photo", id: "us-skeleton-socks", tilt: -2, ...PORTRAIT },
  { kind: "photo", id: "br-hello-kitty-socks", tilt: 1.5, ...LANDSCAPE },
  { kind: "tag", region: "us", units: 1.1, tilt: -3 },
  { kind: "photo", id: "us-duck-socks", tilt: 1, ...PORTRAIT },
  { kind: "photo", id: "br-pink-socks-smile", tilt: -1.5, ...LANDSCAPE },
  { kind: "tag", region: "br", units: 1.1, tilt: 3 },
  { kind: "photo", id: "us-sales-booth", tilt: -1, ...PORTRAIT },
]

// The rope is a quadratic curve, so each item can be hung exactly where the
// rope passes over the middle of its column.
const ROPE_END_Y = 10
const ROPE_CONTROL_Y = 120
const ropeY = (x: number) =>
  ROPE_END_Y + 2 * x * (1 - x) * (ROPE_CONTROL_Y - ROPE_END_Y)

const totalUnits = lineItems.reduce((sum, item) => sum + item.units, 0)
const hungItems = lineItems.map((item, index) => {
  const unitsBefore = lineItems
    .slice(0, index)
    .reduce((sum, previous) => sum + previous.units, 0)
  return { ...item, y: ropeY((unitsBefore + item.units / 2) / totalUnits) }
})

export default function CampaignThankYouHero() {
  const router = useRouter()
  const { t } = useSiteLocale()
  const copy = t.home.campaignThankYou
  const proof = t.home.salesProof
  const [openPhoto, setOpenPhoto] = useState<SalesPhotoId | null>(null)

  return (
    <section
      className="relative"
      style={{ background: colors.accent, color: colors.paper }}
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-6 pt-12 lg:grid-cols-12 lg:items-end lg:pt-14">
        <h1 className="text-balance text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:col-span-8 lg:text-7xl">
          {copy.headline}{" "}
          <span
            className="mt-3 inline-block -rotate-1 whitespace-nowrap px-3 pb-1"
            style={{
              background: colors.sand,
              color: colors.ink,
              border: `2px solid ${colors.ink}`,
              boxShadow: `4px 4px 0 ${colors.ink}`,
            }}
          >
            {copy.headlineAccent}
          </span>
        </h1>

        <div className="lg:col-span-4">
          <p className="max-w-xl text-lg font-medium leading-relaxed">
            {copy.intro}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <HandButton
              variant="ghost"
              onClick={() => router.push("/collaborations")}
            >
              {copy.seeImpact} <ArrowRight size={18} />
            </HandButton>
            <a
              href="#who-we-help"
              className="py-2 font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
            >
              {copy.meetSemear}
            </a>
          </div>
        </div>
      </div>

      <div className="clothesline mt-6 overflow-x-auto overflow-y-hidden lg:mt-8">
        <div
          className="relative grid min-w-[1120px] items-start pb-12"
          style={{
            gridTemplateColumns: lineItems
              .map((item) => `minmax(0, ${item.units}fr)`)
              .join(" "),
          }}
        >
          <svg
            className="pointer-events-none absolute inset-x-0 top-0 h-20 w-full"
            viewBox="0 0 100 80"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d={`M0 ${ROPE_END_Y} Q50 ${ROPE_CONTROL_Y} 100 ${ROPE_END_Y}`}
              stroke={colors.sand}
              strokeWidth={4}
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {hungItems.map((item, index) => (
            <div
              key={item.kind === "photo" ? item.id : `tag-${item.region}`}
              className="px-2.5"
              style={{ paddingTop: item.y }}
            >
              <div
                className="hung relative"
                style={
                  {
                    "--tilt": `${item.tilt}deg`,
                    animationDelay: `${index * 70}ms`,
                  } as React.CSSProperties
                }
              >
                <span
                  className="absolute -top-3 left-1/2 z-10 h-8 w-3 -translate-x-1/2"
                  style={{
                    background: colors.clay,
                    border: `2px solid ${colors.ink}`,
                  }}
                  aria-hidden="true"
                />
                {item.kind === "photo" ? (
                  <button
                    type="button"
                    onClick={() => setOpenPhoto(item.id)}
                    aria-label={`${proof.openPhoto}: ${proof.photoAlts[item.id]}`}
                    className="block w-full p-2 focus-visible:outline-4 focus-visible:outline-offset-4"
                    style={{
                      background: colors.paper,
                      border: `2px solid ${colors.ink}`,
                      boxShadow: `4px 4px 0 ${colors.ink}`,
                    }}
                  >
                    <span
                      className="relative block overflow-hidden"
                      style={{ aspectRatio: item.aspect }}
                    >
                      <ProgressiveImage
                        src={salesPhotoSrc(item.id)}
                        alt=""
                        fill
                        priority
                        sizes="(max-width: 1120px) 210px, 20vw"
                        className="object-cover"
                      />
                    </span>
                  </button>
                ) : (
                  <div
                    className="hangTag px-2 pb-5 pt-9 text-center"
                    style={{
                      background: colors.sand,
                      color: colors.ink,
                      border: `2px solid ${colors.ink}`,
                      boxShadow: `4px 4px 0 ${colors.ink}`,
                    }}
                  >
                    <div className="hangTagValue whitespace-nowrap font-black leading-none">
                      {proof.regions[item.region].tagValue}
                    </div>
                    <div className="mt-2 text-sm font-bold leading-snug">
                      {proof.regions[item.region].tagLabel}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sockCuff" aria-hidden="true" />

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
