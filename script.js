
const songs = [
  { 
    title: "Lost in the City Lights",
    artist: "Cosmo Sheldrake",
    src: "audio/lost-in-city-lights-145038.mp3",
    cover: "covers/cover-1.jpg",
  },
  { 
    title: "Forest Lillaby",
    artist: "Lesfm",
    src: "audio/forest-lullaby-110624.mp3",
    cover: "covers/cover-2.jpg",
  }
  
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
    const percent = (duration.value/duration.max) * 100
    duration.style.background = `linear-gradient(to right, #C93B76 ${percent}%, #E5E7EB ${percent}%)`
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

