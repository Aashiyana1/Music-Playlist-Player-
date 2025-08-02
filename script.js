class MusicPlayer {
    constructor() {
        this.currentTrackIndex = 0;
        this.isPlaying = false;
        this.playlist = [
            {
                title: "Sample Track 1",
                artist: "Artist 1",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
                albumArt: "https://picsum.photos/200/200?random=1",
                duration: "3:45"
            },
            {
                title: "Sample Track 2", 
                artist: "Artist 2",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
                albumArt: "https://picsum.photos/200/200?random=2",
                duration: "4:20"
            },
            {
                title: "Sample Track 3",
                artist: "Artist 3", 
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
                albumArt: "https://picsum.photos/200/200?random=3",
                duration: "3:15"
            },
            {
                title: "Sample Track 4",
                artist: "Artist 4",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", 
                albumArt: "https://picsum.photos/200/200?random=4",
                duration: "5:10"
            },
            {
                title: "Sample Track 5",
                artist: "Artist 5",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
                albumArt: "https://picsum.photos/200/200?random=5", 
                duration: "4:05"
            }
        ];
        
        this.initializeElements();
        this.setupEventListeners();
        this.renderPlaylist();
        this.updateTrackInfo();
    }

    initializeElements() {
        this.audioPlayer = document.getElementById('audioPlayer');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.progressFill = document.getElementById('progressFill');
        this.progressBar = document.querySelector('.progress-bar');
        this.currentTimeSpan = document.getElementById('currentTime');
        this.totalTimeSpan = document.getElementById('totalTime');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.playlistContainer = document.getElementById('playlist');
        this.trackTitle = document.getElementById('trackTitle');
        this.trackArtist = document.getElementById('trackArtist');
        this.albumArt = document.getElementById('albumArt');
        this.playerContainer = document.querySelector('.player-container');
    }

    setupEventListeners() {
        // Play/Pause button
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        
        // Previous/Next buttons
        this.prevBtn.addEventListener('click', () => this.previousTrack());
        this.nextBtn.addEventListener('click', () => this.nextTrack());
        
        // Progress bar
        this.progressBar.addEventListener('click', (e) => this.seekTo(e));
        
        // Volume control
        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
        
        // Audio events
        this.audioPlayer.addEventListener('timeupdate', () => this.updateProgress());
        this.audioPlayer.addEventListener('ended', () => this.nextTrack());
        this.audioPlayer.addEventListener('loadedmetadata', () => this.updateTotalTime());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    renderPlaylist() {
        this.playlistContainer.innerHTML = '';
        
        this.playlist.forEach((track, index) => {
            const playlistItem = document.createElement('div');
            playlistItem.className = 'playlist-item';
            if (index === this.currentTrackIndex) {
                playlistItem.classList.add('active');
            }
            
            playlistItem.innerHTML = `
                <img src="${track.albumArt}" alt="${track.title}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAiIHkxPSIwIiB4Mj0iNTAiIHkyPSI1MCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojNjY3ZWVhO3N0b3Atb3BhY2l0eToxIi8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6Izc2NGJhMjtzdG9wLW9wYWNpdHk6MSIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNOCA1djE0bDExLTd6Ii8+Cjwvc3ZnPgo8L3N2Zz4K'">
                <div class="playlist-item-info">
                    <h4>${track.title}</h4>
                    <p>${track.artist}</p>
                </div>
                <span class="playlist-item-duration">${track.duration}</span>
            `;
            
            playlistItem.addEventListener('click', () => this.playTrack(index));
            this.playlistContainer.appendChild(playlistItem);
        });
    }

    playTrack(index) {
        if (index >= 0 && index < this.playlist.length) {
            this.currentTrackIndex = index;
            const track = this.playlist[index];
            
            this.audioPlayer.src = track.src;
            this.updateTrackInfo();
            this.renderPlaylist();
            
            this.audioPlayer.play().then(() => {
                this.isPlaying = true;
                this.updatePlayPauseButton();
                this.playerContainer.classList.add('playing');
            }).catch(error => {
                console.error('Error playing track:', error);
            });
        }
    }

    togglePlayPause() {
        if (this.audioPlayer.src) {
            if (this.isPlaying) {
                this.audioPlayer.pause();
                this.isPlaying = false;
                this.playerContainer.classList.remove('playing');
            } else {
                this.audioPlayer.play();
                this.isPlaying = true;
                this.playerContainer.classList.add('playing');
            }
            this.updatePlayPauseButton();
        } else {
            // If no track is loaded, play the first track
            this.playTrack(0);
        }
    }

    previousTrack() {
        const newIndex = this.currentTrackIndex > 0 ? this.currentTrackIndex - 1 : this.playlist.length - 1;
        this.playTrack(newIndex);
    }

    nextTrack() {
        const newIndex = this.currentTrackIndex < this.playlist.length - 1 ? this.currentTrackIndex + 1 : 0;
        this.playTrack(newIndex);
    }

    updatePlayPauseButton() {
        const icon = this.playPauseBtn.querySelector('i');
        if (this.isPlaying) {
            icon.className = 'fas fa-pause';
        } else {
            icon.className = 'fas fa-play';
        }
    }

    updateProgress() {
        if (this.audioPlayer.duration) {
            const progress = (this.audioPlayer.currentTime / this.audioPlayer.duration) * 100;
            this.progressFill.style.width = progress + '%';
            this.currentTimeSpan.textContent = this.formatTime(this.audioPlayer.currentTime);
        }
    }

    seekTo(event) {
        const rect = this.progressBar.getBoundingClientRect();
        const clickX = event.clientX - rect.left;
        const progressBarWidth = rect.width;
        const seekTime = (clickX / progressBarWidth) * this.audioPlayer.duration;
        this.audioPlayer.currentTime = seekTime;
    }

    setVolume(value) {
        this.audioPlayer.volume = value / 100;
    }

    updateTrackInfo() {
        const track = this.playlist[this.currentTrackIndex];
        this.trackTitle.textContent = track.title;
        this.trackArtist.textContent = track.artist;
        this.albumArt.src = track.albumArt;
    }

    updateTotalTime() {
        this.totalTimeSpan.textContent = this.formatTime(this.audioPlayer.duration);
    }

    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    handleKeyboard(event) {
        switch(event.code) {
            case 'Space':
                event.preventDefault();
                this.togglePlayPause();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                this.previousTrack();
                break;
            case 'ArrowRight':
                event.preventDefault();
                this.nextTrack();
                break;
            case 'ArrowUp':
                event.preventDefault();
                this.volumeSlider.value = Math.min(100, parseInt(this.volumeSlider.value) + 10);
                this.setVolume(this.volumeSlider.value);
                break;
            case 'ArrowDown':
                event.preventDefault();
                this.volumeSlider.value = Math.max(0, parseInt(this.volumeSlider.value) - 10);
                this.setVolume(this.volumeSlider.value);
                break;
        }
    }
}

// Initialize the music player when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MusicPlayer();
});

// Add some additional features
document.addEventListener('DOMContentLoaded', () => {
    // Add drag and drop functionality for playlist items
    const playlistContainer = document.getElementById('playlist');
    
    // Add visual feedback for audio loading
    const audioPlayer = document.getElementById('audioPlayer');
    
    audioPlayer.addEventListener('loadstart', () => {
        document.body.style.cursor = 'wait';
    });
    
    audioPlayer.addEventListener('canplay', () => {
        document.body.style.cursor = 'default';
    });
    
    // Add right-click context menu for playlist items
    playlistContainer.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        // You can add context menu functionality here
    });
    
    // Add touch support for mobile devices
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next track
                document.getElementById('nextBtn').click();
            } else {
                // Swipe right - previous track
                document.getElementById('prevBtn').click();
            }
        }
    }
}); 