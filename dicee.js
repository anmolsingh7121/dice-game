function main (){
  var player1 = rollDice(); //rolling dice
  var player2 = rollDice(); //rolling dice

  var player1Score = Number(localStorage.getItem("player1Score")) || 0; // initializing the var player score to 0
  var player2Score = Number(localStorage.getItem("player2Score")) || 0; 

  var updated = decideScore(player1, player2, player1Score, player2Score);

  player1Score = updated.score1;
  player2Score = updated.score2;

  localStorage.setItem("player1Score", player1Score);
  localStorage.setItem("player2Score", player2Score);

  scoreCard(player1Score,player2Score);

  var randomImageSource1 = "images/dice" + player1 + ".png" // setting the image as per the dice number for both the players 
  var randomImageSource2 = "images/dice" + player2 + ".png"

  document.querySelector(".img1").setAttribute("src", randomImageSource1 )
  document.querySelector(".img2").setAttribute("src", randomImageSource2 )


}

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

function decideScore(player1, player2, player1Score, player2Score){
  if (player1 > player2){ //checking condition here to know who wins 
    document.querySelector(".container h1").innerHTML = "Player 1 wins.";
    player1Score++;
  }
  else if(player2 > player1){ // checking condition here to know who wins 
    document.querySelector(".container h1").innerHTML = "Player 2 wins.";
    player2Score++;
  }
  else{
    // draw condition check 
    document.querySelector(".container h1").innerHTML = "Draw";
    var updated = deductScore(player1Score,player2Score);

    player1Score = updated.score1;
    player2Score = updated.score2;
  }

  return{
    score1: player1Score,
    score2: player2Score
  };
}

function deductScore(score1, score2){
  if(score1 > score2 && score1 > 0){
    score1--;
  }
  else if (score2 > 0){
    score2--;
  }

  return {
    score1: score1,
    score2: score2
  };
}

function pageReload(){ // page reload to roll the dice
  location.reload();
}

function scoreCard(score1, score2){
  document.getElementById("score1").innerHTML = score1;
  document.getElementById("score2").innerHTML = score2;
  console.log(score1, score2)
}

function resetScore(){
    localStorage.clear();
    document.getElementById("score1").innerHTML = 0;
    document.getElementById("score2").innerHTML = 0;
    document.querySelector(".container h1").innerHTML = "Roll the dice!"
}






main();