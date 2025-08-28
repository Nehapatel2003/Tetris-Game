const SHAPES = [
[
    [0,1,0,0],
    [0,1,0,0],
    [0,1,0,0],
    [0,1,0,0]
],
[
    [0,1,0],
    [0,1,0],
    [1,1,0]
],
[
    [0,1,0],
    [0,1,0],
    [0,1,1] 
],
[ 
    [1,1,0],
    [0,1,1],
    [0,0,0]
],
[
    [0,1,1],
    [1,1,0],
    [0,0,0]
],
[
    [1,1,1],
    [0,1,0],
    [0,0,0]
],
[
    [1,1],
    [1,1]
]
]
const COLORS = [
    "#ffffff" ,
    "#711bd3ff",
    "#16a4d8",
    "#43ac2bff",
    "#f6741dff",
    "#efdf48",
    "#f63618ff",
    "#e81984ff"
]
const ROWS =20;
const COLS =10;

// *********** selecting the canvas *************

let canvas = document.querySelector("#tetris");
let ctx = canvas.getContext("2d");
ctx.scale(30,30);

let grid = generateGrid();
let pieceObj =null;
function generateRandomPiece(){
    let ran = Math.floor(Math.random()*7);
    // console.log(SHAPES[ran]);
    let piece  = SHAPES[ran];
    let colorIndex = ran+1;
    let x = 4;
    let y = 0;
    return {piece,x,y,colorIndex};
}

setInterval(newGameState,500);

function newGameState(){
    if(pieceObj == null){
        pieceObj = generateRandomPiece();
        renderPiece();
    }
    moveDown();
}

function renderPiece(){
    let piece = pieceObj.piece;
    for(let i =0;i<piece.length;i++){
        for(let j=0;j<piece[i].length;j++){
            if(piece[i][j]===1){
                ctx.fillStyle = COLORS[pieceObj.colorIndex]
                ctx.fillRect(pieceObj.x+j,pieceObj.y+i,1,1)
            }
        }
    }
}

function moveDown(){
    pieceObj.y+=1;
    renderGrid();
}
function generateGrid(){
    let grid = [];
    for(let i=0;i<ROWS;i++){
        grid.push([])
        for(let j=0;j<COLS;j++){
            grid[i].push(0)
        }
    }
    return grid;
}

function renderGrid(){
    for(let i=0;i<grid.length;i++){
        for(let j=0;j<grid[i].length;j++){
            ctx.fillStyle = COLORS[grid[i][j]]
            ctx.fillRect(j,i,1,1)
        }
    }
    renderPiece();
}


document.addEventListener("keydown", function(e){
    
})