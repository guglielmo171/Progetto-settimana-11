import { Col } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import { useGetpopQuery, useGetrockQuery, useGethiphopQuery } from '../redux/songapi'
import SongSection from '../components/SongSection'
import RowCard from '../components/RowCard'
import Card from '../components/Card'
import { playQueue } from '../redux/playerSlice'

function Home() {
  const dispatch = useDispatch()
  const recent = useSelector((state: RootState) => state.recent)

  const pop = useGetpopQuery()
  const rock = useGetrockQuery()
  const hipHop = useGethiphopQuery()

  return (
    <>
      {recent.length > 0 && (
        <RowCard>
          <h2 className="page-title">Ascoltati di recente</h2>
          {recent.slice(0, 4).map((obj, i) => (
            <Col key={obj.id} sm={12} md={4} lg={3}>
              <Card
                image={obj.album?.cover}
                artistName={obj.artist?.name}
                songId={obj.id}
                song={obj}
                title={obj.title}
                onPlay={() => dispatch(playQueue({ queue: recent, index: i }))}
              />
            </Col>
          ))}
        </RowCard>
      )}
      <SongSection
        title="Pop"
        songs={pop.data?.data}
        isLoading={pop.isLoading}
        isError={pop.isError}
      />
      <SongSection
        title="Rock"
        songs={rock.data?.data}
        isLoading={rock.isLoading}
        isError={rock.isError}
      />
      <SongSection
        title="Hip Hop"
        songs={hipHop.data?.data}
        isLoading={hipHop.isLoading}
        isError={hipHop.isError}
      />
    </>
  )
}

export default Home
