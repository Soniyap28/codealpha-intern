const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

const songs = [
  {
    name: "Kanimaa",
    artist: "Santhosh Narayanan",
    src: "Kanimaa - Retro - MassTamilan.mp3"
  },
  {
    name: "Muththa Mazhai",
    artist: "Dhee",
    src: "Muththa Mazhai - MassTamilan.mp3"
  },
  {
    name: "Usuraiya tholaichen",
    artist: "Stephen",
    src: "Usuraiya Tholaichaen - MassTamilan.mp3"
  }
];

let songIndex = 0;

function loadSong(song) {
  title.textContent = song.name;
  artist.textContent = song.artist;
  audio.src = song.src;
  highlightCurrentSong();
}

function playSong() {
  audio.play();
  playBtn.innerHTML = "❚❚";
}

function pauseSong() {
  audio.pause();
  playBtn.innerHTML = "►";
}

function highlightCurrentSong() {
  const items = playlist.querySelectorAll("li");
  items.forEach((item, index) => {
    item.classList.toggle("active", index === songIndex);
  });
}

function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

audio.addEventListener("ended", nextSong); // autoplay

songs.forEach((song, index) => {
  const li = document.createElement("li");
  li.textContent = `${song.name} - ${song.artist}`;
  li.addEventListener("click", () => {
    songIndex = index;
    loadSong(songs[songIndex]);
    playSong();
  });
  playlist.appendChild(li);
});

loadSong(songs[songIndex]);
