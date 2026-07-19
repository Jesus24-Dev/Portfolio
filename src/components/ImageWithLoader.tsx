import { useState, type ImgHTMLAttributes } from "react"

export default function ImageWithLoader(props: ImgHTMLAttributes<HTMLImageElement>) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="relative overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 bg-denim-800/60 animate-pulse rounded-2xl" />
      )}
      <img
        {...props}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`${props.className || ""} ${loaded ? "opacity-100" : "opacity-0"} transition-opacity duration-500`}
      />
    </div>
  )
}
