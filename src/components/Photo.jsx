import { useState } from 'react'

const photoCredit = 'https://www.shethepeople.tv/news/meet-the-man-behind-an-all-women-workforce/'

export function Photo({ src, alt }) {
  const [failed, setFailed] = useState(false)
  return <figure className="photo">
    {failed
      ? <a className="photo-fallback" href={photoCredit}>See Even Cargo’s delivery associates ↗</a>
      : <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />}
  </figure>
}
