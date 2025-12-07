
function onClickr() {
    const rdiv = document.getElementById('red');
    rdiv.classList.add('red');
}
function onClickb() {
    const bdiv = document.getElementById('blue');
    bdiv.classList.add('blue');
}
function onClickg() {
    const gdiv = document.getElementById('green');
    gdiv.classList.add('green');
}
function onClicky() {
    const ydiv = document.getElementById('yellow');
    ydiv.classList.add('yellow');
}

function readinput() {
    // let text = document.getElementById("myinput").ariaV;
    let text = document.getElementById('myinput').value.trim();
    if(text!=="")
    {
        document.getElementById("para").innerText="Hello, " + text;
    }
    else{
        document.getElementById("para").innerText="Hello";
    }
}