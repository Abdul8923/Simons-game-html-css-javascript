var buttonColours = ["red", "blue", "green", "yellow"];

var gamePattern = [];



// starting the game with keypress
var started = false;

var level = 0;

$(document).keypress(function() {
  if (!started) {
    $("#level-title").text("Level " + level);
    nextSequence();
    started = true;
  }
});



//1. Create a new empty array called userClickedPattern.
var userClickedPattern = [];

$(".btn").click(function() {

  //2. Inside the handler, create a new variable called userChosenColour to store the id of the button that got clicked.
  var userChosenColour = $(this).attr("id");

  //4. Add the contents of the variable userChosenColour created in step 2 to the end of this new userClickedPattern
  userClickedPattern.push(userChosenColour);


  //for playing sound
    playSound(userChosenColour);
  // for playing animation
    animatePress(userChosenColour);




    checkAnswer(userClickedPattern.length - 1);
    
}); //end of click function







 //check answer function
function checkAnswer(currentLevel) {
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {

     console.log("success");
     if (userClickedPattern.length === gamePattern.length) {
       setTimeout(function() {
         nextSequence();
       }, 1000);
     }
   } else {
     console.log("wrong");
     playSound("wrong");
     $("#level-title").text("Game over , press any key to restart");


     $("body").addClass("game-over");

     setTimeout(function() {
       $("body").removeClass("game-over");
     }, 200);
      startOver();
   }
 }

 function startOver() {
   level = 0;
   gamePattern = [];
   started = false;
 }











function nextSequence() {
  //level increase
      level++;
      $("#level-title").text("Level " + level);


    var randomNumber = Math.floor(Math.random() * 4);
    var randChosenColour = buttonColours[randomNumber];
    gamePattern.push(randChosenColour);

   $("#" + randChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);

    //3. Use Google/Stackoverflow to figure out how you can use Javascript to play the sound for the button colour selected in step 1.
  
  playSound(randChosenColour);


 
}



function playSound(name) {
 var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
  }





//adding animation to the buttons when they are clicked
function animatePress(currentColour) {
  $("#" + currentColour).addClass("pressed");

  setTimeout(function() {
    $("#" + currentColour).removeClass("pressed");
  }, 100);
}














 
  