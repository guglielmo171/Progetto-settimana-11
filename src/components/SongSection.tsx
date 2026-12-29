import { Col } from 'react-bootstrap'
import { useDispatch } from 'react-redux'
import Card from '../components/Card'
import RowCard from '../components/RowCard'
import { playQueue } from '../redux/playerSlice'
import type { Song } from '../types/deezer'

interface SongSectionProps {
  title: string
  songs?: Song[]
  isLoading: boolean
  isError: boolean
}

const NO_SONGS: Song[] = []

export default function SongSection({
  title,
  songs = NO_SONGS,
  isLoading,
  isError,
}: SongSectionProps) {
  const dispatch = useDispatch()

  if (isLoading)
    return (
      <RowCard>
        <h2 className="page-title">{title}</h2>
        <p>Caricamento...</p>
      </RowCard>
    )
  if (isError)
    return (
      <RowCard>
        <h2 className="page-title">{title}</h2>
        <p>Errore nel caricamento dei dati</p>
      </RowCard>
    )

  const visibleSongs = songs.slice(0, 4)
  return (
    <RowCard>
      <h2 className="page-title">{title}</h2>
      {visibleSongs.map((obj, i) => (
        <Col key={obj.id} sm={12} md={4} lg={3}>
          <Card
            image={obj.album?.cover}
            artistName={obj.artist?.name}
            songId={obj.id}
            title={obj.title}
            song={obj}
            onPlay={() => dispatch(playQueue({ queue: visibleSongs, index: i }))}
          />
        </Col>
      ))}
    </RowCard>
  )
}
