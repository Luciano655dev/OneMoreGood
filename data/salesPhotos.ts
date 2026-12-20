export type SalesRegion = "us" | "br"

export const SALES_PHOTOS = [
  { id: "us-sales-booth", region: "us" },
  { id: "us-skeleton-socks", region: "us" },
  { id: "us-duck-socks", region: "us" },
  { id: "us-two-supporters", region: "us" },
  { id: "us-staff-supporter", region: "us" },
  { id: "us-student-supporter", region: "us" },
  { id: "us-sock-table", region: "us" },
  { id: "us-thank-you-tag", region: "us" },
  { id: "br-pink-socks-smile", region: "br" },
  { id: "br-classroom-friends", region: "br" },
  { id: "br-teacher-supporter", region: "br" },
  { id: "br-brasil-socks", region: "br" },
  { id: "br-hello-kitty-socks", region: "br" },
  { id: "br-sock-meetup", region: "br" },
  { id: "br-sock-circle", region: "br" },
] as const satisfies ReadonlyArray<{ id: string; region: SalesRegion }>

export type SalesPhotoId = (typeof SALES_PHOTOS)[number]["id"]

export const salesPhotoSrc = (id: SalesPhotoId) => `/community/sales/${id}.jpg`
