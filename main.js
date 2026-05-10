/* CLOCK */

function updateClock(){

  const now = new Date();

  let h =
  now.getHours().toString().padStart(2,"0");

  let m =
  now.getMinutes().toString().padStart(2,"0");

  const time = h + ":" + m;

  document.getElementById("clock").innerText =
  time;

  document.getElementById("timeSmall").innerText =
  time;
}

setInterval(updateClock,1000);

updateClock();

/* GPS SPEED */

if(navigator.geolocation){

  navigator.geolocation.watchPosition(pos => {

    let speed =
    pos.coords.speed;

    if(speed == null){

      speed = 0;

    }else{

      speed =
      speed * 3.6;
    }

    document.getElementById("speed").innerText =
    Math.round(speed);

  });

}

/* BATTERY */

navigator.getBattery().then(battery => {

  function updateBattery(){

    const level =
    Math.floor(battery.level * 100);

    document.getElementById("battery").innerText =
    level + "%";
  }

  updateBattery();

  battery.addEventListener(
    "levelchange",
    updateBattery
  );

});

/* MUSIC */

const audio =
document.getElementById("audio");

const playBtn =
document.getElementById("playBtn");

let playing = false;

function playMusic(){

  if(!playing){

    audio.play();

    playBtn.innerHTML = "⏸";

    playing = true;

  }else{

    audio.pause();

    playBtn.innerHTML = "▶";

    playing = false;
  }
}

function nextSong(){

  alert("Nächster Song");
}

function prevSong(){

  alert("Vorheriger Song");
}

/* RANDOM TEMP */

setInterval(()=>{

  let temp =
  Math.floor(Math.random()*10)+20;

  document.getElementById("temp").innerText =
  temp + "°";

},4000);