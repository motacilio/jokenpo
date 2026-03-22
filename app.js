let userScore = 0;
let skynetScore = 0;
const userScore_span = document.getElementById("score_usuario");
const skynetScore_span = document.getElementById("score_skynet");

const papel_div = document.getElementById("papel");
const pedra_div = document.getElementById("pedra");
const tesoura_div = document.getElementById("tesoura");

function main (){
    
    papel_div.addEventListener('click', function () {
        game('p');
    });

    pedra_div.addEventListener('click', function () {
        game('r')
    })

    tesoura_div.addEventListener('click', function () {
        game('t')
    })
}

function game(usuario_escolha){
    var skynet_escolha = computerChoice();

    console.log(usuario_escolha + skynet_escolha);
    switch (usuario_escolha + skynet_escolha){
        case "pr":
            win();
            break;
        case "rt":
            win();
            break;
        case "tp":
            win();
            break;
        case "pt":
            lose();
            break;
        case "tr":
            lose();
            break;
        case "rp":
            lose();
            break;
        case "pp":
            draw();
            break;
        case "rr":
            draw();
            break;
        case "tt":
            draw();
            break;
    }
    
    

}

function win() {
    userScore++;
    userScore_span.innerHTML = userScore;
    skynetScore_span.innerHTML = skynetScore;
}

function lose() {
    skynetScore++;
    userScore_span.innerHTML = userScore;
    skynetScore_span.innerHTML = skynetScore;
}

function draw(){
    userScore_span.innerHTML = userScore;
    skynetScore_span.innerHTML = skynetScore;
}

function computerChoice() {
    var skynetRandom = Math.floor((Math.random() * 3));;

    switch (skynetRandom){
        case 0:
            return 'p';
        case 1:
            return 'r';
        case 2:
            return 't';
            
    }
}


main();