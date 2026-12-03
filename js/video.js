var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window");
	video = document.querySelector("#player1");
    video.autoplay = false;
    video.loop = false;
});

//play & pause
document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
	video.play();
	document.querySelector("#volume").textContent = video.volume * 100 + "%";
});

document.querySelector("#pause").addEventListener("click", function() {
	console.log("Pause Video");
	video.pause();
});

// Slow & Speed Up
document.querySelector("#slower").addEventListener("click", function() {
	video.playbackRate *= 0.9;
	console.log(video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
    video.playbackRate /= 0.9;
    console.log(video.playbackRate);
});

//skip
document.querySelector("#skip").addEventListener("click", function() {
	if (video.currentTime + 10 > video.duration) {
		video.currentTime = 0;
	} else {
		video.currentTime += 10;
	}
	console.log(video.currentTime);
});

//mute
document.querySelector("#mute").addEventListener("click", function() {
	if (video.muted) {
		video.muted = false;
		document.querySelector("#mute").textContent = "Mute";
	} else {
		video.muted = true;
		document.querySelector("#mute").textContent = "Unmute";
	}
});

//volume slider
document.querySelector("#slider").addEventListener("input", function() {
    updateVolume();
});

function updateVolume() {
    video.volume = document.querySelector("#slider").value / 100;
    document.querySelector("#volume").textContent = video.volume * 100 + "%";
    console.log("Volume: " + video.volume);
}

//style
document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add("oldSchool");
});

//original
document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove("oldSchool");
});