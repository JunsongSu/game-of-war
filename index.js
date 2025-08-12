// Game of War

// I need a deck of 52 cards, with 13 ranks, and 4 suits.
// The ranks are: 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K, A
// The suits are: Hearts, Diamonds, Clubs, Spades

// I need to shuffle the deck

// Deal the shuffled deck to players, each player same number of cards

// Play the game
// Each player takes turns draw one card and compare
// The one with larger value wins the round and get 1 point
// When all the cards drawn, the player with most points wins


// When user click the start game button game will start
document.getElementById('startGameBtn').addEventListener('click', function() {
    // get user input for player 1 and 2 names
    let player1Name = document.getElementById('player1').value;
    let player2Name = document.getElementById('player2').value;
    
    let game = new Game();
    game.startGame(player1Name, player2Name);


})

class Deck {
  constructor() {
    this.suits =['Hearts', 'Diamonds', 'Clubs', 'Spades'];
    this.ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    this.value = {
      '2': 2,
      '3': 3,
      '4': 4,
      '5': 5,
      '6': 6,
      '7': 7,
      '8': 8,
      '9': 9,
      '10': 10,
      'J': 11,
      'Q': 12,
      'K': 13,
      'A': 14
    }
    this.cards = [];
  }

  createDeck() {
    for (let suit of this.suits){
      for (let rank of this.ranks){
        let value = this.value[rank];
        this.cards.push({suit, rank, value});
      }
    }
  }

  shuffleDeck() {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }
}

class Player {
  constructor(name){
    this.name = name;
    this.hand = [];
    this.score = 0;
  }

}

class Game {
  constructor() {}

  startGame(player1Name, player2Name) {
    // Create a shuffled deck of cards
    let deck = new Deck();
    deck.createDeck();
    deck.shuffleDeck();

    // Create two players
    let player1 = new Player(player1Name);
    let player2 = new Player(player2Name);

    // Deal cards to players
    this.dealCards(deck, player1, player2);
    
    //Play the game
    this.playGame(player1, player2);

    //Present game result

    function getFinalResultDiv() {
      return document.getElementById('finalResult');
    }
   
    if (player1.score > player2.score) {
      getFinalResultDiv().innerHTML =`${player1.name} wins the game with ${player1.score} points!`
    } else if (player1.score < player2.score) {
      getFinalResultDiv().innerHTML =`${player2.name} wins the game with ${player2.score} points!`
    } else {
      getFinalResultDiv().innerHTML =`It is a tie both players have ${player1.score} points!`
    }
  }


  dealCards(deck, player1, player2) {
    let halfDeck = deck.cards.length / 2;
    player1.hand = deck.cards.slice(0, halfDeck);
    player2.hand = deck.cards.slice(halfDeck);
  }

  playGame(player1, player2) {
    let round = 1;
    while(player1.hand.length > 0 && player2.hand.length > 0){
      let card1 = player1.hand.shift();
      let card2 = player2.hand.shift();

      function getGameRecordDiv() {
        return document.getElementById('gameRecord');
      }

      if (card1.value > card2.value) {
        player1.score++;
        getGameRecordDiv().innerHTML += `Round ${round} ${player1.name} wins with ${card1.suit} ${card1.rank} against ${card2.suit} ${card2.rank}<br>`;
      } else if (card1.value < card2.value) {
        player2.score++;
        getGameRecordDiv().innerHTML += `Round ${round} ${player2.name} wins with ${card1.suit} ${card1.rank} against ${card2.suit} ${card2.rank}<br>`;
      } else {
        getGameRecordDiv().innerHTML += `Round ${round} It is a tie with ${card1.suit} ${card1.rank} against ${card2.suit} ${card2.rank}<br>`;
      }
      round++;

    }
  }
  

}



