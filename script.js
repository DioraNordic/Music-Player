
const songs = [
  { 
    title: "Bones",
    artist: "Imagine Dragons",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/cant-stop-me-cant-even-slow-me-down.mp3",
    cover: "cover1.jpg",
  },
  { 
    title: "Hello",
    artist: "Adele",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/the-surest-way-out-is-through.mp3",
    cover: "cover2.jpg",
  },
  { 
    title: "Studio54",
    artist: "T.O.P",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/chasing-that-feeling.mp3",
    cover: "cover3.jpg",
  },
];

const songTitle = document.getElementById('song-title')
const songArtist = document.getElementById('song-artist')
const songCover = document.getElementById('song-cover')
const playBtn = document.getElementById('play')
const prevBtn = document.getElementById('prev')
const nextBtn = document.getElementById('next')
const duration = document.getElementById('duration')
const currentTime = document.getElementById("current-time")
const totalTime = document.getElementById("total-time")



let currentSongIndex = 0


const musicPlayer = new Audio()


const loadSong = ()=>{
  const currentSong = songs[currentSongIndex]
  musicPlayer.src = currentSong.src
  songTitle.textContent = currentSong.title
  songArtist.textContent = currentSong.artist
  songCover.src = currentSong.cover
 
 
}

  loadSong()

nextBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex+1)%songs.length
  loadSong()
})

prevBtn.addEventListener('click', ()=>{
  currentSongIndex = (songs.length+currentSongIndex-1)%songs.length
  loadSong()
})

musicPlayer.addEventListener('play', () => {
  
  playBtn.textContent = "Pause"
})

musicPlayer.addEventListener('pause', () => {
  playBtn.textContent = "Play"
})

playBtn.addEventListener('click',()=>{
  if(musicPlayer.paused){
    musicPlayer.play()
    
  }else{
    musicPlayer.pause()
   
  }
})

musicPlayer.addEventListener('ended', () => {
  currentSongIndex = (currentSongIndex+1)%songs.length
  loadSong()
  musicPlayer.play()
 
})

musicPlayer.addEventListener("loadedmetadata", () =>{
  duration.max = musicPlayer.duration
  totalTime.textContent = time(duration.max)
})

musicPlayer.addEventListener("timeupdate", () => {
  duration.value = musicPlayer.currentTime
  currentTime.textContent = time(duration.value)
})

duration.addEventListener('input', () => {
  musicPlayer.currentTime = duration.value
  currentTime.textContent = time(duration.value)
  
})

const time = (seconds) => {
  let min = Math.floor(seconds/60)
  let sec = Math.floor(seconds%60)
  return String(min)+":"+String(sec).padStart(2,"0")
}

