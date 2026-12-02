let count = 0;

function updateCounter (){
    document.querySelector('.counter').textContent = count;
    document.querySelector('.total').textContent = `Total: ${count * 120} lei`;
    document.querySelector('.minusBtn').style.backgroundColor = count > 0 ?  '#e0a526' : '#716f6f';
    document.querySelector('.plusBtn').style.backgroundColor = count < 5 ? '#e0a526' : '#716f6f';

}
document.querySelector('.plusBtn').addEventListener('click', (e) => {
    e.preventDefault();
    if (count < 5) count++;
    updateCounter();
});

document.querySelector('.minusBtn').addEventListener('click', (e) => {
    e.preventDefault();
    if (count > 0) count--;
    updateCounter();
});

document.querySelector('.reset').addEventListener('click', (e) => {
    e.preventDefault();
    count = 0;
    updateCounter();
});

updateCounter();
