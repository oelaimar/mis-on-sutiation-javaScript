const id1 = document.getElementById('id1');
const id2 = document.getElementById('id2');
const id3 = document.getElementById('id3');
const id4 = document.getElementById('id4');
const id5 = document.getElementById('id5');
const id6 = document.getElementById('id6');
const id7 = document.getElementById('id7');
const id8 = document.getElementById('id8');
const id9 = document.getElementById('id9');
const id10 = document.getElementById('id10');

const allIds = document.querySelectorAll('.divGrid > div')

id1.style.backgroundColor = "green";

id2.addEventListener('click', function(){
    id2.style.backgroundColor = "red";
});

id3.addEventListener('click', function(){
    for(const e of allIds)
    e.style.backgroundColor = "#25e1e7ff";
});

id4.addEventListener('click', function(){
    id4.textContent = "I get changed";
});

let counter = 0;
id5.addEventListener('click', function(){
    id5.textContent = counter;
    counter++;
});

id6.addEventListener('click', function(){
    id6.innerHTML = `<input type="text" value="name" id="name" >
                    <button class="submitBtn" type = "submit">submit</button>`

    id6.querySelector('.submitBtn').addEventListener('click', function(e){

        e.preventDefault();

        id6.innerHTML = `<input type="text" value="name" id="name" >
                    <button class="submitBtn" type = "submit">submit</button>` + 
                    `${name.value}`;
        
    });
});

id7.addEventListener('click', function())




