const moodBtns = document.querySelectorAll('.js-feel-btn');
const calmBtn = document.querySelector('.js-calm-btn');
const excBtn = document.querySelector('.js-exc-btn');
const loveBtn = document.querySelector('.js-love-btn');
const playlistDisplay = document.querySelector('.js-playlists-display');
const playlist = document.querySelector('.js-playlist');
const closeButton = document.querySelector('.js-close-playlist-button');


const songs = {
    calm : [
         {title: "Breathe", artist: "Cobhams Asuquo", src: "music/calm/breathe.mp3"},
         {title: "Holiday", artist: "Greatman Takit", src: "music/calm/holiday.mp3"},
         {title: "Cobhams Asuquo", artist: "", src: "music/calm/i still choose to worship.mp3"},
         {title: "Trillions", artist: "Alicia Keys", src: "music/calm/trillions.mp3"},
         {title: "", src : "", artist: ""}
    ],
    
    excited : [
         {title: "Correct", src : "music/exciting/correct.mp3", artist: "Greatman Takit"},
         {title: "Good Day", src : "music/exciting/good day.mp3", artist: "Forest Frank"},
         {title: "UP", src : "music/exciting/UP.mp3", artist: "Forest Frank"},
         {title: "", src : "", artist: ""},
         {title: "", src : "", artist: ""},
    ],

    love : [
        {title: "Dandelion", artist: "Ruth B", src: "music/love/Dandelions.mp3"},
        {title: "Perfect", artist: "Ed Sheran", src: "music/love/perfect.mp3"},
        {title: "Iyawo mi", src : "music/love/iyawo mi.mp3", artist: "Timi Dakole"},
        {title: "", src : "", artist: ""},
        {title: "", src : "", artist: ""},
    ],

    sad:[
        {title: "28", src : "music/sad/28.mp3", artist: "Ruth B"},
        {title: "Finding Efe", src : "music/sad/finding efe.mp3", artist: "Johnny Drille"},
        {title: "", src : "music/sad/hurts.mp3", artist: "Johnny Drille"},
        {title: "Someone like you", src : "music/sad/someone like you.mp3", artist: "Adele"},
        {title: "", src : "", artist: ""},
        
    ],

    focus: [
         {title: "Keys", src : "music/focus/keys.mp3", artist: "Alicia keys"},
         {title: "", src : "", artist: ""},
         {title: "", src : "", artist: ""},
         {title: "", src : "", artist: ""},
    ],

    nostalgic:[
        {title: "Fire on the Mountain", src : "music/nostalgia/fire on the mountain.mp3", artist: "Asa"},
        {title: "Greenland", src : "music/nostalgia/greenland.mp3", artist: "Ty Bello"},
        {title: "Home Free", src : "music/nostalgia/home free.mp3", artist: "Lord knows"},
        {title: "", src : "", artist: ""},
        
    ],

    wild: [
        {title: "Outlaws", src: "music/wild/Outlaws.mp3", artist: "Alessia Cara"},
        {title: "Wild Things", src: "music/wild/wild things.mp3", artist: "Alessia Cara"},
        {title: "Finidi Gearge", src: "music/wild/finidi george.mp3", artist: "Greatman Takit"},
        {title: "Walk with me", src: "music/wild/walk with me.mp3", artist: "Lord knows"},
    ]
};


moodBtns.forEach((button) => {
    button.addEventListener('click', () => {
          playlistDisplay.style.display = "grid";
        const selectedMood = button.dataset.mood;
        const moodSongs = songs[selectedMood];

        if (moodSongs) {
            const playlistHtml = moodSongs.map(song => `
                
            <div class="song-div">
                <p class="song-title">${song.title}</p>
                <p class="artist-name">By: ${song.artist}</p>
                <div class="audio-div">
                    <audio src="${song.src}" controls></audio>
                </div>
            </div>
        `).join('');
        playlist.innerHTML = playlistHtml;
        } else{
            playlistDisplay.style.display = "none";
        }
        })
});

closeButton.addEventListener('click', () => {
    playlistDisplay.style.display = "none";
});




  




