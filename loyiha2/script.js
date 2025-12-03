const card = document.querySelector('.card');

function add() {
    const red = Number(document.getElementById('red').value);
    const green = Number(document.getElementById('green').value);
    const blue = Number(document.getElementById('blue').value);
    const wt = Number(document.getElementById('width').value);

    const crd = document.createElement('h1');
    const text = document.createTextNode('Bu yangi h1');

    crd.appendChild(text);
    crd.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
    crd.style.width = `${wt}%`;
    card.appendChild(crd);
}

function remove() {
    if (card.lastElementChild) {
        card.removeChild(card.lastElementChild);
    }
}