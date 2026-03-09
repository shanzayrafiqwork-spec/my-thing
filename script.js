

function createStar() {
  var star = document.createElement("div"); 
  star.classList.add("star");               

  
  var size = Math.random() * 3 + 1;
  star.style.width  = size + "px";
  star.style.height = size + "px";

  
  star.style.left = Math.random() * 100 + "%";
  star.style.top  = Math.random() * 100 + "%";


  star.style.animationDelay = Math.random() * 4 + "s";

  
  document.getElementById("stars-container").appendChild(star);
}


for (var i = 0; i < 200; i++) {
  createStar();
}



var particleColors = ["#f0c040", "#ff8040", "#40d0a0", "#ff60a0", "#80a0ff"];

function createParticle() {
  var p = document.createElement("div");
  p.classList.add("particle");

  // Random size
  var size = Math.random() * 6 + 3;
  p.style.width  = size + "px";
  p.style.height = size + "px";

  
  var color = particleColors[Math.floor(Math.random() * particleColors.length)];
  p.style.backgroundColor = color;

  
  p.style.left = Math.random() * 100 + "%";


  var duration = Math.random() * 6 + 6;
  p.style.animationDuration = duration + "s";

  
  p.style.animationDelay = Math.random() * 5 + "s";

  document.getElementById("particles-container").appendChild(p);

  
  setTimeout(function() {
    p.remove();
    createParticle(); 
  }, (duration + 5) * 1000);
}


for (var j = 0; j < 30; j++) {
  setTimeout(createParticle, j * 200);
}



var scene1 = document.getElementById("scene1");
var scene2 = document.getElementById("scene2");
var scene3 = document.getElementById("scene3");
var scene4 = document.getElementById("scene4");


function showScene(sceneToShow) {
  // Pehle sab hide karo
  scene1.classList.add("hidden");
  scene1.classList.remove("show");

  scene2.classList.add("hidden");
  scene2.classList.remove("show");

  scene3.classList.add("hidden");
  scene3.classList.remove("show");

  scene4.classList.add("hidden");
  scene4.classList.remove("show");

  sceneToShow.classList.remove("hidden");
  sceneToShow.classList.add("show");
}



showScene(scene1);


setTimeout(function() {
  showScene(scene2);

  // Stars burst add karo
  var burst = document.getElementById("burst");
  burst.innerText = "⭐ 🌟 ✨ 🌟 ⭐";

}, 3000); 

setTimeout(function() {
  showScene(scene3);
}, 6000); // 6 seconds


setTimeout(function() {
  showScene(scene4);

  
  startFireworks();

}, 10000); 


setTimeout(function() {
  location.reload(); 
}, 15000); 



function startFireworks() {
  var colors = ["#ff4040", "#ff9030", "#f0c040", "#40d090", "#4080ff", "#d040ff", "#ff60b0"];

  
  for (var k = 0; k < 5; k++) {
    setTimeout(function() {
      
      var cx = Math.random() * 80 + 10; 
      var cy = Math.random() * 60 + 10; 

      
      for (var d = 0; d < 20; d++) {
        var dot = document.createElement("div");
        dot.classList.add("firework-dot");

        
        dot.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

      
        dot.style.left = cx + "%";
        dot.style.top  = cy + "%";

        
        var angle    = Math.random() * 360;          
        var distance = Math.random() * 150 + 50;    
        var tx = Math.cos(angle) * distance + "px";
        var ty = Math.sin(angle) * distance + "px";

        
        dot.style.setProperty("--tx", tx);
        dot.style.setProperty("--ty", ty);

        
        dot.style.animationDelay = Math.random() * 0.3 + "s";

        document.getElementById("fireworks").appendChild(dot);

        setTimeout(function() { dot.remove(); }, 2000);
      }

    }, k * 600); 
  }
}
