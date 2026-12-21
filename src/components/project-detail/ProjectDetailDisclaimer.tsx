import { ECOMMERCE_STOREFRONT_DISCLAIMER } from "@/content/media"

interface ProjectDetailDisclaimerProps {
  category: string
}

export default function ProjectDetailDisclaimer({
  category,
}: ProjectDetailDisclaimerProps) {
  const show =
    category === "zid-themes" ||
    category === "salla-themes" ||
    category === "legacy-products"

  if (!show) return null

  return (
    <p className="detail-disclaimer">{ECOMMERCE_STOREFRONT_DISCLAIMER}</p>
  )
}
