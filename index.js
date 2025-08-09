class Player{
    constructor(firstName, lastName, position){
        this.firstName = firstName;
        this.lastName = lastName;
        this.position = position;
    }

    describe(){
      console.log(`${this.firstName} ${this.lastName} plays as ${this.position}`)
    }
}

class Team{
    constructor(teamName){
        this.teamName = teamName;
        this.players = [];
    }

    addPlayer(player){
      if (player instanceof Player){
        this.players.push(player);

      } else {
        throw new Error('You can only add an instance of Player. Argument is not a Player:'+ player);
      }
    }
}

class Menu {
    constructor(){
      this.teams = [];
    }

  start(){
    let selection = this.showMainMenuOptions();
    while(selection != 0 ){
      switch(selection){
        case '1':
          this.createTeam();
          break;
        case '2':
          this.viewTeamsInfo();
          break;
        case '3':
          this.deleteTeam();
          break;
        case '4':
          this.addPlayerToTeam();
          break;
        case '5':
          this.deletePlayer();
          break;
      }

      selection = this.showMainMenuOptions();
    }
    alert('Goodbye');
  }

  exit(){
    alert('Are you sure to exit the program?');

  }

  createTeam(){
    let teamName = prompt('Enter the name of the team:');
    this.teams.push(new Team(teamName));
  }

  viewTeamsInfo(){
    let teamChoice= prompt(`${this.getTeamList()}\n Enter the number of the team to view its player information:`);
    this.viewPlayers(teamChoice);
  }

  

  viewPlayers(teamChoice){
    let teamIndex = parseInt(teamChoice - 1);
    if (teamIndex >= 0 && teamIndex < this.teams.length){
      let playerList = '';
      this.teams[teamIndex].players.forEach((player, index) =>{
        playerList += (`${index +1} ${player.firstName} ${player.lastName} ${player.position}\n`)
      } )
      alert(playerList);
    } 
  }

  getTeamList(){
    let teamList='';
    this.teams.forEach((team, index)=>{
      teamList += (`Team ${index + 1}: ${team.teamName}\n`);
    });
    return teamList;
  }

  deleteTeam(){
    let teamList = this.getTeamList();

    let teamToDelete = prompt(`${teamList}\n 
      Enter the number for the team to be deleted:`);
   
    let teamToDeleteIndex = parseInt(teamToDelete) - 1;

    if (teamToDeleteIndex >= 0 && teamToDeleteIndex < this.teams.length){
      alert(`Are you sure to delete ${this.teams[teamToDeleteIndex].teamName}?`);
      this.teams.splice(teamToDeleteIndex, 1);
      alert(`Team has been deleted successfully.`);
    } else {
      alert(`Invalid team selection.`);
    }

  }

  addPlayerToTeam(){
    let teamList = this.getTeamList();
    let teamToAddPlayer = prompt(`${teamList}\n Enter the number for the team to add a player:`);
    let teamToAddPlayerIndex = parseInt(teamToAddPlayer) - 1;

    if (teamToAddPlayerIndex >= 0 && teamToAddPlayerIndex < this.teams.length){
      let firstName = prompt('Enter the first name of the player:');
      let lastName = prompt('Enter the last name of the player:');
      let position =prompt('Enter the position of the player:');
      let player = new Player(firstName, lastName, position);
      this.teams[teamToAddPlayerIndex].addPlayer(player);
      alert(`Player ${firstName} ${lastName} has been added to team ${this.teams[teamToAddPlayerIndex].teamName} successfully.}`)
      
    }
  }

  deletePlayer(){
    let teamList = this.getTeamList();
    let teamToDeletePlayer = prompt(`${teamList}\n Enter the number for the team to delete a player:`);
    let teamToDeletePlayerIndex = parseInt(teamToDeletePlayer) - 1;

    if (teamToDeletePlayerIndex >= 0 && teamToDeletePlayerIndex < this.teams.length){
      let playerList = '';
      this.teams[teamToDeletePlayerIndex].players.forEach((player, index) =>{
        playerList += (`${index +1} ${player.firstName} ${player.lastName} ${player.position}\n`)
      } )
      let playerToDeleteChoice = prompt(`${playerList}\n Enter the number of the player to delete:`);
      
      let playerToDeleteIndex = parseInt(playerToDeleteChoice) - 1;

     let playersInDeleteTeam = this.teams[teamToDeletePlayerIndex].players; 
      if (playerToDeleteIndex >= 0 && playerToDeleteIndex < playersInDeleteTeam.length){
                alert(`${playersInDeleteTeam[playerToDeleteIndex].firstName} ${playersInDeleteTeam[playerToDeleteIndex].lastName} will be deleted from the team.`);
                playersInDeleteTeam.splice(playerToDeleteIndex, 1);
      } else {
        alert('Invalid player selections.');
      }
    }

  }


  showMainMenuOptions(){
    return prompt(`
    0) Exit;
    1) Create Team;
    2) View Teams Info;
    3) Delete Team;
    4) Add Player to Team;
    5) Delete Player from Teams;
    
    `)
  }



}

let menu = new Menu();
menu.start();

