import Image from "next/image"
import type { LogoProps } from "@/types"

export default function Logo({ variant = "full", width = 100, height = 100 }: LogoProps) {
  const logoPath: Record<string, string> = {
    full: "/images/logo-municipal.png",
    login: "/images/logo-login.png",
    compact: "/images/logo-municipal.png",
  }

  return (
    <Image
      src={logoPath[variant] || logoPath.full}
      alt="Logo Municipalidad de Puente Piedra"
      width={width}
      height={height}
      className="object-contain"
      priority
    />
  )
}
