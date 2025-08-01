let result = [];

async function fetchEmoji() {
    try{
        const res = await fetch('https://emoji-api.com/emojis?access_key=9c7371a64001b1fe2e0dee2314654ef48704cd01');
        result = await res.json();
        document.querySelector('.click').addEventListener('click',(e)=>{
            const rand = Math.floor(Math.random()*result.length);
            e.target.innerHTML = result[rand].character;
            const x = result[rand].unicodeName.split(" ");
            x.shift();
            const y = x.join(" ");
            document.getElementById('name').innerText = y;
        })
    }
    catch(err){
        alert(err);
    }
}

fetchEmoji();
