import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, CSSProperties } from 'react'
import { Button, Form } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import {
  FaRandom,
  FaStepBackward,
  FaStepForward,
  FaRedoAlt,
  FaPlayCircle,
  FaPauseCircle,
  FaVolumeUp,
  FaVolumeMute,
} from 'react-icons/fa'
import { next, prev, togglePlay, toggleRepeat, toggleShuffle } from '../redux/playerSlice'
import { addRecent } from '../redux/recentSlice'
import './Player.css'

// CSSProperties non prevede le variabili CSS: le aggiungiamo al tipo
type FillStyle = CSSProperties & { '--fill': string }

const formatTime = (s: number) => {
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${String(sec).padStart(2, '0')}`
}

function Player() {
  const dispatch = useDispatch()
  const { queue, index, isPlaying, repeat, shuffle } = useSelector((s: RootState) => s.player)
  const song = queue[index]
  const audioRef = useRef<HTMLAudioElement>(null)
  const lastRecentIdRef = useRef<number | null>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.6)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !song) return
    if (isPlaying) {
      audio.play().catch(() => {})
      if (lastRecentIdRef.current !== song.id) {
        lastRecentIdRef.current = song.id
        dispatch(addRecent(song))
      }
    } else {
      audio.pause()
    }
  }, [song, isPlaying, dispatch])

  useEffect(() => {
    const audio = audioRef.current
    if (audio) audio.volume = volume
  }, [volume])

  const onEnded = () => {
    if (repeat) {
      const audio = audioRef.current
      if (!audio) return
      audio.currentTime = 0
      audio.play().catch(() => {})
    } else {
      dispatch(next())
    }
  }

  const seek = (e: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return
    const value = e.currentTarget.valueAsNumber
    audio.currentTime = value
    setCurrentTime(value)
  }

  const max = duration || 30
  const progressPct = (currentTime / max) * 100
  const progressStyle: FillStyle = { '--fill': `${progressPct}%` }
  const volumeStyle: FillStyle = { '--fill': `${volume * 100}%` }

  return (
    <footer className="app-player">
      <audio
        ref={audioRef}
        src={song?.preview}
        onLoadStart={() => {
          setCurrentTime(0)
          setDuration(0)
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={onEnded}
      />

      <div className="pl-song">
        {song && (
          <>
            <img src={song.album?.cover} alt="" />
            <div className="pl-song-info">
              <strong>{song.title}</strong>
              <small>{song.artist?.name}</small>
            </div>
          </>
        )}
      </div>

      <div className="pl-controls">
        <div className="pl-buttons">
          <Button
            variant="link"
            aria-label="Shuffle"
            aria-pressed={shuffle}
            className={shuffle ? 'pl-active' : ''}
            onClick={() => dispatch(toggleShuffle())}
          >
            <FaRandom />
          </Button>
          <Button variant="link" aria-label="Precedente" onClick={() => dispatch(prev())}>
            <FaStepBackward />
          </Button>
          <Button
            variant="link"
            className="pl-play"
            aria-label="Play/Pausa"
            onClick={() => dispatch(togglePlay())}
          >
            {isPlaying ? <FaPauseCircle /> : <FaPlayCircle />}
          </Button>
          <Button variant="link" aria-label="Successivo" onClick={() => dispatch(next())}>
            <FaStepForward />
          </Button>
          <Button
            variant="link"
            aria-label="Ripeti"
            className={repeat ? 'pl-active' : ''}
            onClick={() => dispatch(toggleRepeat())}
          >
            <FaRedoAlt />
          </Button>
        </div>
        <div className="pl-progress">
          <span>{formatTime(currentTime)}</span>
          <Form.Range
            className="pl-range"
            min={0}
            max={max}
            step={0.01}
            value={currentTime}
            disabled={!song}
            onChange={seek}
            style={progressStyle}
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="pl-volume">
        {volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
        <Form.Range
          className="pl-range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          style={volumeStyle}
        />
      </div>
    </footer>
  )
}

export default Player
