const songs = [
{
    title: "Shape of You",
    artist: "Ed Sheeran",
    src: "songs/shape_of_you.mp3"
},
{
    title: "Blinding Lights",
    artist: "The Weeknd",
    src: "songs/blinding_lights.mp3"
},
{
    title: "Perfect",
    artist: "Ed Sheeran",
    src: "songs/perfect.mp3"
},
{
    title: "Stay",
    artist: "The Kid LAROI & Justin Bieber",
    src: "songs/stay.mp3"
},
{
    title: "Believer",
    artist: "Imagine Dragons",
    src: "songs/believer.mp3"
}

];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const title = document.getElementById("title");
const artist = document.getElementById("artist");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const playlist = document.getElementById("playlist");

let currentSong = 0;

function loadSong(index){

    audio.src = songs[index].src;

    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;
}

loadSong(currentSong);

function playSong(){
    audio.play();
    playBtn.innerHTML =
    '<i class="fas fa-pause"></i>';
}

function pauseSong(){
    audio.pause();
    playBtn.innerHTML =
    '<i class="fas fa-play"></i>';
}

playBtn.addEventListener("click",()=>{

    if(audio.paused){
        playSong();
    }
    else{
        pauseSong();
    }
});

nextBtn.addEventListener("click",()=>{

    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong(currentSong);
    playSong();
});

prevBtn.addEventListener("click",()=>{

    currentSong--;

    if(currentSong < 0){
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    playSong();
});

audio.addEventListener("timeupdate",()=>{

    progress.value =
    (audio.currentTime / audio.duration) * 100 || 0;

    currentTime.textContent =
    formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata",()=>{

    duration.textContent =
    formatTime(audio.duration);
});

progress.addEventListener("input",()=>{

    audio.currentTime =
    (progress.value / 100) * audio.duration;
});

volume.addEventListener("input",()=>{

    audio.volume = volume.value;
});

function formatTime(time){

    let min = Math.floor(time / 60);
    let sec = Math.floor(time % 60);

    if(sec < 10) sec = "0" + sec;

    return `${min}:${sec}`;
}

audio.addEventListener("ended",()=>{

    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong(currentSong);
    playSong();
});

songs.forEach((song,index)=>{

    let li = document.createElement("li");

    li.textContent =
    `${song.title} - ${song.artist}`;

    li.addEventListener("click",()=>{

        currentSong = index;

        loadSong(currentSong);

        playSong();
    });

    playlist.appendChild(li);
});