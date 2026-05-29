const container = document.querySelector('#container');
// const allSquares = document.querySelectorAll('.squares');

function changeGrid(size){
    // Empty the existing container
    const allSquares = document.querySelectorAll('.squares');

    allSquares.forEach(squares => {
        container.removeChild(squares);
    });
    // Now Add the new grid squares
    for (let i = 0; i<size; i++) {
        squares = document.createElement('div');
        squares.classList.add('squares');
        
        // console.dir(squares);
        for(let j = 0; j<size; j++){
            square = document.createElement('div');
            square.classList.add('square');
            // console.dir(square);
            squares.appendChild(square);
        }
        container.appendChild(squares);
    }
    changeCSS(size);
}

function changeCSS(size){
    new_value = 960/size;
    console.log(new_value);
    const squares = document.querySelectorAll('.square');
    squares.forEach(square => {
        square.style.width = new_value + 'px';
        square.style.height = new_value + 'px';
        // console.dir(square);
    });
}

function colorRandom(){
    return Math.random()*256
}

container.addEventListener('mouseover', (e)=>{
    // console.log(e.target);
    // value = e.target.style.backgroundColor;
    // console.dir(e.target.style)
    let element = e.target;
    let style = window.getComputedStyle(element);
    let value = style.backgroundColor;
    // console.log(value);

    const values = value.match(/\d+(\.\d+)?/g); 
    const r = parseInt(values[0]);
    const g = parseInt(values[1]);
    const b = parseInt(values[2]);
    let a = parseFloat(values[3] || 1); // Defaults to 1 if it was just "rgb()"

    a += 0.1;

    // console.log(value.substring());
    e.target.style.backgroundColor = 'rgba('+colorRandom()+', '+colorRandom()+', '+colorRandom()+', ' + a;
    console.log(value);
});

// extra
    // const Sqs = document.querySelectorAll('.squares');
    // Sqs.forEach(squares => {
    //     squares.addEventListener('mouseover', (e)=>{
    //         // console.dir(e.target)
    //         e.target.style.backgroundColor = 'red';
    //     });
    // });

    // const squares = document.querySelectorAll('.square');
    // squares.forEach(square =>{
    //     square.addEventListener('mouseenter', (e)=>{
    //         square.style.backgroundColor = 'red';
    //     });
    // });

const gridButton = document.querySelector('#grid');
gridButton.addEventListener('click', (e)=>{
    let newSize = parseInt(prompt('What A*A size do you want?\n Note: value between 1 and 100, otherwise will be matched automatically'));
    // console.log(newSize);
    if (newSize < 1) newSize = 1;
    else if (newSize > 100) newSize = 100;

    changeGrid(newSize);
});