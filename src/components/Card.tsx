import { Card as BootstrapCard, CardBody } from 'react-bootstrap'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import { FaHeart, FaRegHeart, FaPlay, FaPause } from 'react-icons/fa'
import { togglePlay } from '../redux/playerSlice'
import { togglePreferiti } from '../redux/likedSlice'
import type { Song } from '../types/deezer'
import './Card.css'

interface CardProps {
  image?: string
  artistName?: string
  title: string
  songId?: number
  song?: Song
  onPlay?: () => void
}

export default function Card({ image, artistName, title, songId, song, onPlay }: CardProps) {
  const dispatch = useDispatch()
  const { queue, index, isPlaying } = useSelector((s: RootState) => s.player)
  const liked = useSelector((s: RootState) => s.liked)
  const isCurrent = songId !== undefined && queue[index]?.id === songId
  const isCardPlaying = isCurrent && isPlaying
  const isLiked = songId !== undefined && liked.some((s) => s.id === songId)

  // se il brano e' gia' quello corrente: play/pausa, altrimenti lo fa partire
  const handleClick = () => {
    if (isCurrent) dispatch(togglePlay())
    else if (onPlay) onPlay()
  }

  const handleLike = () => {
    if (song) dispatch(togglePreferiti(song))
  }

  return (
    <BootstrapCard
      className={`song-card${isCurrent ? ' is-current' : ''}${isCardPlaying ? ' is-playing' : ''}`}
    >
      <div className="cover-wrap">
        {/* scorciatoia per il mouse: da tastiera si usa il pulsante play-overlay */}
        <button
          type="button"
          className="cover-btn"
          tabIndex={-1}
          aria-hidden="true"
          onClick={handleClick}
          style={{ cursor: onPlay ? 'pointer' : 'default' }}
        >
          <img src={image} alt="" />
        </button>
        {onPlay && (
          <button
            type="button"
            className="play-overlay"
            aria-label={isCardPlaying ? 'Pausa' : 'Riproduci'}
            onClick={handleClick}
          >
            {isCardPlaying ? <FaPause /> : <FaPlay />}
          </button>
        )}
      </div>
      <CardBody>
        <p className="meta">Track: &ldquo;{title}&rdquo;</p>
        <p className="meta">
          Artist:{' '}
          {artistName ? (
            <Link to={`/artista/${encodeURIComponent(artistName)}`}>{artistName}</Link>
          ) : (
            artistName
          )}
        </p>
        {song?.album?.id && song?.album?.title && (
          <p className="meta">
            Album: <Link to={`/album/${song.album.id}`}>{song.album.title}</Link>
          </p>
        )}
        <button
          type="button"
          className={`heart-btn${isLiked ? ' is-liked' : ''}`}
          aria-label={isLiked ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
          onClick={handleLike}
        >
          {isLiked ? <FaHeart className="heart" /> : <FaRegHeart className="heart" />}
        </button>
      </CardBody>
    </BootstrapCard>
  )
}
