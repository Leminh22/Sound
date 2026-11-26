'use client';

import { createContext, useCallback, useContext, useRef, useState } from 'react';
import songs from '../data/songs.json';
import { setAudioTrack } from '../lib/music';

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(songs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState('');
  const audioRef = useRef(null);
  const currentSongRef = useRef(songs[0]);
  const playRequest = useRef(0);
  const attachAudio = useCallback(node => {
    audioRef.current = node;
    if (node) setAudioTrack(node, currentSongRef.current);
  }, []);

  const selectSong = useCallback(song => {
    if (currentSongRef.current.id === song.id) return;
    ++playRequest.current;
    currentSongRef.current = song;
    setCurrentSong(song);
    setIsPlaying(false);
    setError('');
    setAudioTrack(audioRef.current, song);
  }, []);

  async function startAudio() {
    const request = ++playRequest.current;
    setError('');
    try { await audioRef.current?.play(); }
    catch (error) {
      if (request !== playRequest.current || error.name === 'AbortError') return;
      setIsPlaying(false);
      setError('Không thể phát bài hát. Hãy thử lại bằng nút phát.');
    }
  }

  function playSong(song) {
    selectSong(song);
    startAudio();
  }

  function toggle() {
    if (audioRef.current && !audioRef.current.paused) {
      ++playRequest.current;
      audioRef.current?.pause();
    } else {
      startAudio();
    }
  }

  function skip(direction) {
    const index = songs.findIndex(song => song.id === currentSongRef.current.id);
    playSong(songs[(index + direction + songs.length) % songs.length]);
  }

  return <PlayerContext.Provider value={{
    currentSong, isPlaying, error, attachAudio, selectSong, playSong, toggle, skip,
    onPlay: () => { setIsPlaying(true); setError(''); },
    onPause: () => setIsPlaying(false),
    onError: () => { setIsPlaying(false); setError('Tệp nhạc hiện không khả dụng. Vui lòng thử bài khác.'); },
  }}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) throw new Error('usePlayer cần được dùng trong PlayerProvider.');
  return context;
}
