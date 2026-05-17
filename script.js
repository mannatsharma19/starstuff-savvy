// =====================================
// STARFIELD
// =====================================

// const canvas = document.getElementById('starfield');
// const ctx = canvas.getContext('2d');

// canvas.width = window.innerWidth;
// canvas.height = window.innerHeight;

// let stars = [];

// function createStars(){

//     stars = [];

//     for(let i = 0; i < 250; i++){

//         stars.push({

//             x:Math.random() * canvas.width,
//             y:Math.random() * canvas.height,
//             radius:Math.random() * 1.5,
//             opacity:Math.random(),
//             speed:Math.random() * .02

//         });

//     }

// }

// function drawStars(){

//     ctx.clearRect(0,0,canvas.width,canvas.height);

//     stars.forEach(star => {

//         star.opacity += (Math.random() - .5) * star.speed;

//         if(star.opacity < .2) star.opacity = .2;
//         if(star.opacity > 1) star.opacity = 1;

//         ctx.beginPath();

//         ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;

//         ctx.arc(star.x,star.y,star.radius,0,Math.PI * 2);

//         ctx.fill();

//     });

//     requestAnimationFrame(drawStars);

// }

// createStars();
// drawStars();

// window.addEventListener('resize', ()=>{

//     canvas.width = window.innerWidth;
//     canvas.height = window.innerHeight;

//     createStars();

// });

// =====================================
// TAB SWITCHING
// =====================================

function switchTab(tabName,event){

    document.querySelectorAll('.tab-content')
    .forEach(tab => tab.classList.remove('active'));

    document.querySelectorAll('.nav-tab')
    .forEach(btn => btn.classList.remove('active'));

    document.getElementById(tabName)
    .classList.add('active');

    event.target.classList.add('active');

    if(tabName === 'news'){
        loadNews();
    }

}

// =====================================
// COSMIC OBJECTS
// =====================================

const cosmicObjects = [

{
    name:'Black Hole',
    image:'https://images.unsplash.com/photo-1670884307164-a652a34f23da?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmxhY2slMjBob2xlfGVufDB8fDB8fHww',
    description:'Regions where gravity becomes so intense that not even light can escape.',
    link:'https://en.wikipedia.org/wiki/Black_hole'
},

{
    name:'Neutron Star',
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6LwYJyjOd86CeD4voZxHOClVuoW-3oAstfA&s',
    description:'The collapsed ultra-dense core of a massive star.',
    link:'https://en.wikipedia.org/wiki/Neutron_star'
},

{
    name:'Nebula',
    image:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3VwZXJub3ZhfGVufDB8fDB8fHww',
    description:'Massive clouds of gas and dust where stars are born.',
    link:'https://en.wikipedia.org/wiki/Nebula'
},

{
    name:'Quasar',
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUV6ogpRc_3OPdFT_RRBBpv3b1A5mDl11NZw&s',
    description:'The brightest known objects in the observable universe.',
    link:'https://en.wikipedia.org/wiki/Quasar'
},

{
    name:'Dark Matter',
    image:'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTExMWFhUXGRgYGBgYGBseGhogGSAbIBoaHxoaHyggHx4oHRoXIjIiJSkrMC8uGyIzODMtNygtLisBCgoKDg0OGBAQFy0dHR0uLS0rLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0rLS0tLSstK//AABEIALMBGgMBIgACEQEDEQH/xAAbAAADAAMBAQAAAAAAAAAAAAADBAUAAQIGB//EADoQAAECBAQEBAUEAgICAgMAAAECEQADITEEEkFRBSJhcYGRofATMrHB0RRC4fEGUiNicrKCkhYzY//EABcBAQEBAQAAAAAAAAAAAAAAAAABAgP/xAAbEQEBAQEBAQEBAAAAAAAAAAAAARECMUEhEv/aAAwDAQACEQMRAD8A+Oomh2Zg7gbdI6zjMep+wjiRi2KzlQSpJSMwfLUVT/2oz7EwXh3DjPUJcoc5zEuQE8taPaj3ibi43MxJHKPm9+6w1JlSkFHxAvMD/wAqSQXbbalKvADhp6FrkBwVEBYZiSKh3Yga6QDGzA4CXZgS9SSwcv3ekPTx6PivEp2LQiWENLQ4lgAACv7jZ7VMeXmFS1ErJKiSSom8GVxOb8L4WY/DdwNH3aAyOYgVcF3J0uwETnn+fxerosvDKFwWajff1jgBlgPV+oanTaK+GnlQPL4/xCiZSiclAkrzmnM4DXu3SNMsXJZLAnbp1gGDLlLksKVt2HSo84fxhYACwaEcMK0FSUkDQ1q41DP6wFlUxN0uL9u3hHGCk5lE+LHTrAcGvlCNRcksKXEP4yaORqGzu461OkAtjSHFizf3B5Sx8M0tSvWFVHKVOaPfX3aOTOLOG6O/dzALy0hS2296wDETDmBDHYDRrON270MbQolykKdq0F6OGe3zVvaCSFrJCkqKFIOZKgWKSGYjV6H0gHcBIMwJJUwvTtaFzJVLWrTLU0DdB727QfArOUkHMouTVq9tGg0uaCeaoN/v6esB0k5kuzEk6uB78I5XNLUZwQ/5EMScOMzOSk2Y/MKmOOIkIo1dQ9+70G8BnDykqPxCUvYsw1oeusVDiwhChnQHYlJIqxFu7xDmTTOLZQEilC4tu17W9YYkcLHyutPxEsUsFEsRQEhxpUNAcjFJmKGZyxc1u3TtRz/RCpXxMykjKbAWFTfWzBopT8DKMkEAIUgMAN3A1q467HR40rh5IIrmflV3sSNoAClgzEpytQhhq7VYaVhDHYR5nzV/gPDU45QlLMtObMa+nrGYSUpTkMFF6l2HfwA8YCZKwqScoJcOWJpp9gKQrMJDg5Wci/MKOFN/r1G0VJUlnr/JF61Y2hadLSpmAcPenb7+UAnIlZ6k1q48tNoZwWKKFAX0BOr2HcNAShiTSo8D0gE2bmFQykVNNHAc+JA8YCvMoQWOUgE17gHp36RxOGWaCT8wod2+/wBY1gMbmDEXqNPdvSBY+Uohhp6Hp6QDMzFFd77btT7RvEyVJSCTQkAa+ZhPCzeWoLh393eGv1GdFQxF9C/5f6QBJeFBD0FSAfJh41h5PBlEAiaGNQ5gGDXlQxq7uN9oVK5Oy/MwEWbKGrBvWsCWMtUhi25c9enaDyZOckm1G6wQhlW6fXT3aAQE5Qdw5UGc1bc9/wAmNyqcxe1/7g85IdrVt3EMypgok1an4gFFoUXZIYgCtwx0Oh/qBpQyqWhwnKRShftC2JLK7wFjDIZKSSav2NKfaOVI53GhrGsNMcBJjS5hGjVvAA4ms5gCDl0Aau7nSBYCQczs2wuwrr5w1h0Euo10HQQLDnmqoFqM5Du7MOjQHcpBHMKkO/Wp1jZxKjzZTTYv6awSUAAQpqE+tX9YUkMVAMQAzg/a16Uq0Aec60g18HjSUrSklgWsA7CHp81IA9tA8yW66jQbEwEnDzmJA5//ABer9DXpDCl5wQEgF9XrZ4zA4eqn20+sWUyQADblfqfyYCdJVlDsxvTp2jpRBTUFKk2+8XJGFASlSgCHqbmunQMxEa4jhUmQCA6quRcVv2qIBSXiQqXZlCxBs2vlAZCqcyXOqlVP48YUkqCVEGhOr7QVc1iM1DYGtRv6fWAbN1EUJYg6Ua/Q2ipw3GImzAsqIyICAnZT1VTpT+hEETVAm96x3w8P8QAh3p46V7wHpeLYMgE5k5Sp7MahxzO1wdKlrQEcQbK5Gb5QbE5tO9BE842YCCv9rBQajA/WOeMY9CgybKqAd+/T8wC+NH/KakAk01ofpeH5pypA3AUANaf14RElrzT0pSS5NCTStwxF3y1fcVelIgJAAPVSm18bkPAcz8yEFKhy7gVc1bziWuaEkm+7/wAdxpDc6aVGpoTmHXVyIn42a9E28K7/AGgMJOU5U5s1SDaFVCpJdTZspoC4sSK0s4fW8FkzCaXGV6EHsDWh6GG0yapooBjdw/3gFMPNUCkzM2WqUvXLlLkV0BVbrD8zFUJBdh5wMcPSFGjpa4sN9tdo4xGDKQFJNy24r0gFkYhsrJyBeZ1Evm8LBi4o1DBpcgjWgAf8ODT3aEJmDUksU1JuLCC4dWVeUrLJKnKWLkOzPcOPKAsYJZUwIdT6dPYho4lP+o8z9I89+tzAqUohQ+UJoDQuSXd3ajMemozjF/7jygMlziwUCDXKEa0/d2g8hRKjQUpHcgJGzjo8aXykkAMawHMpIM5AmhSk1ok5SbsxNqsYXweIAVXqzw5JnoWCkivUQtg5UsTcs5RTL/cUhzSzAs5dogbxkpJDv7r+YnLU9xuKi3h0Hi/aMkqBUxLgWeCTRZwwt79Ioawh5BofdYJOYhyXLX+0TJM8poB2h/CozJ1bNU/fzrAH4biQgMs9Qa66VFx4xuYgFajdqnyBb1hjiShkDBlJo4LZu7aUcwvhFkFTs58q/wBekAriizULDpfqOlHgcgh2KTo7qeouQR+3YV7wxiJis4ASlVCWL1cM1CN3vHeGwhSHL0p0gCpwwplboX845+GElYVrUNce/SDTBS9bjbpBRhgsDr1tap3gEpc0S2ANVb9u0NCeWUElzRvINE7DhRWK25RT0foCIrTsEhKXHzjTJQ+NjAaXxBSUV6E/SCYXFrKSC5Ci7JA6XJNoUx5JDHZzo21IBLlzHcE+fnvAZigErKqGrjMGUaMx6N6mGB8r3b5Rt4wtjEkJzHTSvvaADEKlqCWU4/8A2AqBqLsQKU0c94CkmVMVU5Rs4Y9GA18Y44dKWlRKWcOkECpzFzmOvTpBP1bkZUFIOp0/Md4SdzkB/mBc3NqnwfzgDypxSSFeKVade20SFsSQQbHLsdH9DFjiKvmGVJ6ih7uI88oKTpRyK6HlpR6M2m8AdastmJt10+5gv63MO4Zn3alD71hZOJoQwcsCX31fzjmaWSCHelCGtr1brAFxc4gZS5dn2YdH0c169YewOBBSVqAb06CB4PBZk51mqreNz5xf4ZhpbpUqqNrhJFqeRgFcBw9CZedQDscoNu4Gp0rD2P4UE5HC8z1JJoL+h2ihLQk0S1yo2YkfK/QDLToI64lN+NOTJSeVJBUrVVbfWAUw2EAyuWzOSwcAbNu+WnWJnHODhCTNRM5VEsGGmw18GrHpONrGQSswDFKlKAqLN4mzdzpHn8RiFzFgAEuGSSLAA0FbmA8viFKUCFvmoANPA7wBeHBDC6Wdq+njpFvj+BYirZgTv321hDDBh2YK3ct/cAojD2dJuzev5joTZX+o8ovzJCSCsUy0H3+0LnD/AP8AN+rXgJ4kBVXq41sO0ZKwzhSTQlqmun9+6wSTKNWZ6GvXUEjXrA5swggmj3tcafWAxEhfI+UBAIDCpckud6x1isIVAteDS56XBJuPfSGpaht39+UB54ylChDfTtBFEZb6fxFTiUsEJPW7++kTMXbevtoAeCxCpZKpailRCg4uxBBHRwWfrD2DWcmWwAr1ibKIqxbUg63s309YbwpIYXfx96wDGLm8oJFt/QwOeqYFJC0kFQChW4UAQaaEQZaQ4+ICpGoQoJOtioEXbazawvhpIzVBJZ2e0AyJZ+ZRFGoP6fWHjOzPU+PvaEFkqcJam58doIlSUulYUSdiWgDTJKSLabmnhAZmIUjYO9XpQEjxO28amKl2ynZzb6/WFjOUxUGAykOaljdhv10gCYQI+MkksAxOxAve5t6xc4nxKWsEIBpUctgPZMQ5fCJ6pRxISSgFirQdIAhRIbOe1jEll8MOTsSg1ZyGPzA36hxDeHzrvUGrDv6wkiUGbKpiHFL96xXw2MKAHlOKsdO8ULYlIQAG+kJycCo0CQCFGofmeySklgzio3ipKylSlLLpUk5W/Md4BLEaMcxVrsb9ICJOlTEFaVApLcoAfMXDhwaUcv0jYmJKaOFav79vHo1yBMUSASw+Y0cnU77eAiJjMNlLsHqCOo0+sBz8XMQyQAbG9r++sBWQlSma17G7lz4jq0Dw6/hKdSXFtvpvSNfGEyZZkqoXH5169YDEYcvYXJG1z9fpGpSipYJFE9+7d/OKSkqSh0kfc3H29IVwyUnM4uQ3Qf3WAPLPOyapooDSmnpFOTjXAAZ+ZRGg6HpUeUISZCHcOkioLsHD7mzE+cITsQoqzGgNKA1rXZngPQYDEqSAlL5jeturm9j5w9kKWEsK+LmBcGgvQDXubl4gLx4ZKgKqJZiHDEaA5gnRyAD1g+DxhAICVBy6iKK8zAX0YEu5W5d1Emr+NmrSB4nDhGRgdSS4IJIIDvYfWEp0yUxzBSTpf1rZ9vSBYnFqmoUlKzlFGOqu/u0AticqppIPIEhupu3n5QjikAEqFlEU99h6xT4fhvlFzlKr7CgJ8/SFuNykpWhKeZWTmbQ0I6AwHOCmpUA5oLjc7QVWLSCznzMTpMvKAnNu/wCe0VkmQwc18fzAJyVgiungfSNYjDBVApxp4vv2jmbJVc26XB9tHHwSVAAgEd9OkArLlZSQoa+UFw6yeR8rVBpVu9q+6x3iJiklpiWeyhaFZqOYKSqo1+8A3MlEpGYk9hvRm8YmYxBzM5JJc5tybvetYqyJ+YWrWFeKMUPRwWaAmDDLbNlOV2diz7PZ+kHwktXxQlIzqqzGlndy1g949P8A47xZKZCsP8ATVrIy3zB9B70iHxcS2TlQQtiJhJd1PQAaMBV94xOruY1ZM3XWGWVAE2Hr/EExWHUrm0ZnhbC7pNrDTy30hydOWpk5SVEgJSkFydgNSY2y5wuFUKpRs9XsA9xqXLaAtHczGkEf8ezh/GkdT+JoHypI0IJqGNXDUMIYvEOQoMIAk5alksnlDsLfgk+EDmKKgQ3Tp1jhMwvmL+9PrD2BlyySXBJoCdN4B3B8anDD/pQhSpajzBJuai9ntE48PMtPMCF3HfbzitgpNRzFn6XFXjOJTQt/3sxAoGf2/jEnMni22+lOGcSUmmUnVLEOz9bw3huIsClaUqFeVmvW7HwidNlJTlUglJTvt7MHTxEqSqWyVEsM2rHwa43F/Ko6xE0EkhJGVgSHOhABalSNdu8aXxCZlYg+TO+lY6weRLZk2BdR90F4bnqQ5QguGc9DXqwofpADwPEVB+U0ukkULFrwHFq+IxUa0f2A1oH+jmZDMzAJfKSUl2dnOlDGIlu+U0F9PGARmS8pVcgmh7D7tGkykGhLEOCQWelO8UJfD3IHxEhVSEu2+po7vSJq8NMQUEhkzA6C45g5TmYaOk16dYAktah85IRukAnyJH1jUvEoYB2YkuQLVaj3ZukDxEs15gW2o56b2MbwmUApUitQ/wBhvd4CvhVy1JebzFnA0tSsJY+d8SYmhSkhwU7fLpuxFfKEVTPmAJFCA5Zq3pdwCPGDSZyU5WOv/tT32gCSEKCmcEgWa4Nr+MU8MsE5V5n0YA12geHw6SsFeZWmZ/IdrRxNwpQHSskKsaEUNt6V0gKHwhmOZQA0GV32doDisU3+rAEOOurkB9RUaxtGJUwCjmAvVgrYskfWBrwrhyEhyTQDpQB6/wBwCkjFlilNOW7VZ3oL2I84YeW6jmGUA1e6jc1q+kczMIBNl83wErVlWpicoIuxuTTzheXhZhklYD1ILbO1ab1pAdBYDuzW7vt4iFvhPVxXp/MdLKlqAYOACzVFQXFRW4rufBgTValjqGtAFTMUQw7/AN+UDDgc1wbgekbQ7iwMcLxlWLki9LaVNrkeYgOZygpJDv3A/uJa0EqCUtYmpAsHNTqwMP4s0YApfYerUHrCyEhaQFEf1AKpUQokKFNiWP0LXrBlSllKVkgoKim9ujX16xzPkJFi/QetdIY4Tw1c0gS2UQ5YAk9QaVZn84luLJr0/wDif+MTlyVz5M1KVITmZwDQfW/nHl+KSFApUstmqCC/UkN1Pm8PYvi0xM1SJbpSl0ZUnbUkh/mrXdolY/HLm5fiKJKRlAb5QCaAdHMc+J1u1rqzMjWFmZXGW316+9IbKlGr5SKgjpq8L4Mah60Jb3W3nDS5WYGtaCunbvv1jqwB8FySa0UTmBIq4Job1fuBBhgRlcBwGr7+kUcPh6hJpR/w/vSDZRkVUJDuzU0136QHOB4cFMAoW2s5ZLnV7u1oDicCA5Dl3D27HrDfCJ4QFIYuaoIr0bcteBz52ZwqhIYdrH09YBSWmaKBQINi+3aNzJ0wIAVKobrHXRh4ta0OBCQhLNQOdKkjXU1ivI4YUh1KUHrlCqd8tvE7QHkuIT0qHKo0sCKgxrDTCFc9nUytyHevR/WLPEOHqclIo5Acgv2Luabx5pSWUKBydSBegd6AdT1gLmHWm5IPqD72jJuISkvQG7U1ZgO0Rp6xcJc1HehFxcaP1pHRUrlCUl696P50YwFiRiiUmU4yuSbub+kd4fGpDAFN2L1tYHo8SylSQ6ioLaxSTXQBT6itR20EbTgZigNCTuae+0A3i8Sly5zLPKBTwptUxJRNKiAahLsHNBq2l2ilJkTZYWEzCnMnKoJpmBahJrVqwuMMHKTYMTu3sGIO0YdKU5iQS4rt42f0g2H4d8UMl0peozUelQHY2FRdoufoApIyjKEpBUWFdh3MJYVdVEIBDgswZwLvUgWihTFcNmS+UoelT+Ylqw5SpLskuSXonRg43Y+Yj0+GlTFkKmKyJYsN7VP2hXiMiWg1VmBcONL/AGrAJHiRJYZTlNWLg9QQxbrGHFTHBykP4d666QmZBQEqD1BObs1KbPrDUmbnZK1gIrV+9adGeAaw2FUrmY5XNKt4/wARWwU5ASeZJIDMRXWn084iHEqlgBK0zEkvlIcWvGpnFASAuWwqWzNYaG3hct1gH+KKUZaQoAgkm4arfQMOw6RKVjlSgUpIZVCKWu3m0c4zEkJLIIFTZvWF8WhQHzII/wCpBdi2nV/J4BnDYwZyrKSogMkOTXYCu0KzOIKc0Nz7vG8BOnSlCZK5ZjUUHBDG/fzjv9Go15q9YgsjCg/uUA7Ua40+sA4hwoNQupNf4ijJW0tksMt/N/pSAKzzCwcC/vziiaClSaguPemkB/SglyLAeB7CLSuH0e5IDAaCrv0pGHhqk1cEM1TakBJVICRQO3n3gUlUzDzBMkLKSGNDX+oopSCBub93hDHODlZwfP8AuHoUPEl/EVNpmJfmSlVbvUam8JKU5zEuSXPV7wytKS4NDX6wqsl2oG5aBnbeJgryEpIcXAF7+/xHWHnjMxsQzHQ9/H0hHCrZQdwWa7n30MFxrghi+vsRRdzuXFwkOOlRHeLUnKpIrT6gO30iVh8bRiCA1VaabR3JxCbAm9S+9W3alSBs7PAMT5iglKgCzhINNbVNBD2FwqVywsHOopJB1BPQD24hnC8SlKk/BSlOZRDkszMxPXRon4FZl50voyXaw9mkAZWDz5EZc1B2Ao/jWK/6UoByZsthV+jBr6tXftAeCcNUQtnKXGQ2AYafTwirOxJSjcJFcvVtCb9t4BfETZf6d2zKN2ep+jdI8MhPNUvdn/6xcxeLLqbMpAUNd2Dhu31hPH1VyI3DUo1oDOG8OM0GlAxAZ7tbxPusa/SGWo5kGlHTbqKjvpHov8XYpUUBywNf+wID/wD1gGHKzJnJmZXUskKa4BuxsXo3eA89i1nRjYRiQoKY9wC7VhnFSkpWEOKHXt0gM+ezUY0S9qNSA5ymYo1UKgA6e7uOkDUVJUkukEX+x60eGJCC2UgJZyz10hcSyFB65gCN2f8AEBYwwWUBIUW1/wBRp4mjdYb4Vh8k9SVEZFJfRs1yPIiEcFi0hkPUkhQ6AXD9/WOeLYmoCUuHUXLirJetyXby6wFniOKQtZB5UB3p26M7aaaxBx8tK1JCXJegaz7mxMMy+HlQSla63CWJCf8AsWMYlkOoOzs+pFj76wE0cPCllKiElBADsQLFy7g+MTMTJZyQ4Nizdiw0j2GISJiBKCdf2psGqom/hrEqbgxkAUaEtW4rQbmkAhg5abkOC5cUI3JYWEPzeHystZubYaCu99oV4YQhShtVqteo3bWKhQnKldCC7jo+nVvrAT56EkMMxIfl6M9zCeAlpK6jf7U7kR6fAYZKpijS4BZNHVoNA0QJ8vLNmN8qSW6ZSK0gDY6WBkNATX/2LX2aOU4UNr6xrFzXmV/aGp1r9IMMQn/t5GAKgnOMyk0DM1OloYSfiFk6m+pB0AiXKxCUpO/08NX3ipg/iDKwIZyCSzvuz0gKOAlJT85ykFtKv1ahvTvDQkhCFKACk1Ich+gHpCuFlmpVzKtYsxNeje9oqJSnJ8oe706G20B5TGoy86RRgptoTTKK5qT/AOR89fGPQ/5BKJSQlOlfvEHDkgoNuUa7vASsah5hFh/cLFSBJKDKJWVApmBRtVxltWnlB+JUmO3YeEERh3GXao+wgE5E1LOQ5AOpDbKpqDVrQeZNcczVGmh2MCmSSC4p/EGTmNw5JNTV39IDSFpBoRYvzAAs1asTfao7Q7glpAoWVcgW/G8KGSeZL/60FiQ7E0tUwwmQsCiSTqAX8asXgKCZXKFgBLNUCx6jr0hPEhZdZVVJsLkMajo7vBsFjaaU018jHM+dmJLMpOjXeA9x/jeJSrCjKQCKknSr1iRjcRnJlyhyhzzXqzE7Jv1MReEYjKfh2SSVF62tTf8APaKvxAVKIUHdIBJ3tTo3rAK4DDOhV2SCXehIBsPvB5QHxFACoBZ9yKnuI5nYnKgS0ml9A43J6xxwbED4kxSgSVJKQprGmYkdqCAPLJlKKk8gZlC1tx4QinELmgkcjqzE/wB9Yf8A8hmBKwlPPmCbDW2vQwstITJKiMoDbtf1oDABlyEhaQp931LuA318YHi5RCpaGJDnvWHpEt0LUQ6iHBP7fLwiPiMSv4w5kugpBSXdTu5DUYAN/wDIQDuNwq1Lyy00dh18ftAZs3KtCnfKRVgAA9mG1Ian40rSEJSoauH5ergdIlT8s2ZUn562yszvZ3d3NPWA3MxAKnqKO4tzVFtcp1Y6XgvDpjEKOYgBhmplJJJa+pFSxvD4wqMuVMsOSQGLkaP4nXrHfD+F55ayVFJFD/qaWp42L7VgGZuMlhPMoO7sAz0ZtT5+sJSFrmKDIN6OdHcDQD+Y5RwlRynMSsJBY7vbo/hr3ilg8L8QEh00uLdXHQuDAHlzFygrNJ+blBKgepsDvCvFZ3/H8iQl0F3qS9w4EU5PCxLQlebMWByOB3FQ+pNSYVmrSsEzakEltAAfq/4gPKzgWSoUJJHhUH00iiqWUoBoRWxHWre7wlPkhUwoQAS47Ekj+aw9PlKA+ESRnIroOjGitK/1AUeEzEhCSFg5yytWNx6C3QRInjmmr0K1BvEfaO5K8iXIAqzi7sQX1a0I4rFNKKSTmUoqszZmcXNm/rQBYUlZTS736fyRBlLrp5iBYSWSEjQAkk08KQ7L4PLIBKqsHtAGxKEq3DlqdaXFv5MHwpmUWDmSN2zC1jBVYAsttBq/l72gEskBSS6S1Gq70+8Bc4UsZSVmrqZ9Hdw1a+cOyGUhTEfkHt0JDRKlyxlIFDuAK9W9GpGpfECBUJCxepqRYjfygGMWXScynZKreF/OPJhZBSNjr2cfeKuMxK1pOmlqlj78okYtZooJ+Vu5aAzi0sku5STQt1ofSkL5mSltKEe/dY74jPzozCtj19/zAMLUFw5Bt3gDYxDpKrA18dIVwNwSWdh4xRC6GW2nKXFaVDX8Yl/FyEFqGAYxMwhT/tDJJ6l2+hj0XAEvyKJVszAlohfpkrZflFTh6yOjULUIgDcR4cFqJAOYPVsqg13s8QJqFpYl+7M4fr46R7YZZqXISpTgCp3AJPgYS47IQxDNUsG077XgPN4aaTmDBxUV16fTyh7h81UwpAZgFMS2t23LRFmEpWALkuwqbkNa9NNCItfHSgBSCGLU2oKjuSR6wFjBoHwwAllvcuGCCBfuCPbQfD4NUpSVpICXUSDXMGJP39IncKnlRUluUgpJ2KnIv2jMRj1MEgEEOm9CDq3W77QA+IT/AIk0rINTQ7BNNOsbxA+IuWlqOL7DZ/GOFS2AKWVRmJampJ6wpOxZCuVISW31gKPEVpTypAAd2FvSEMKoBSlFnDAP3LiFVfEUoOH2A038owYdbuBQEtrXe9/zAV0Yl1LCAUks+jXuNe0JSpSBNU5JNQWPMdtNw8NjDBIC0Ak2Dm7xnCJTBVTnzKBLUoKtrRoChw3ATGIUlJ+VRqc1Q4cWUL+Voc4ehKlTULPM6VmhFbKTT/VvWKUpKgBMejAt/s7cop08DCHGVIkz0LQlhNSUvmJDjU6jlLEdoDqZw/KFKdnGYC9XBHoVDW28G4av4dGyGaC4cUUatWzpPp1rrHz1JAAS6luE1BBUXAY6a+kAxUrNQF5hOhYJCSPJ7ePaApTMMBlmMFOQC5NjYDerd/KJqz8Waskf8bZC4IJ16aKGn0ijgJiUyCslJSA7PXfuXNNDQRKxq8kkoFczJDWKta+BUYCDPUPiZkjlCtKUoAadTFPHFM1KJY5tSaUCanq+kAx+AyIlpUQnOFVD11d/t1g2GniXMSpRYTEC1wN/G+oqICXxXBKlrzOMtSBVq2cGnSm8R1rK1Zih0vlJ/a6n13ypU3WukX+P49KyyFEhmKmoTuHqIhypDKPMQlxyvT5SK+BI7UgKfDQM2arBwkNY1aGxKlpoyi1HGarawtwYDKtyXzZg5FgX7vaOxjFimUlqOG08ICkqZ8RGcG4H7tew91gElJ+IUqAN6Ea3BidgcdlSoCrksNqNXpYw3gp4MwKNd7EafZ4B9IBYpmJSQaiqmOrEePl4R3MwapwzZcjOOYus9WFvHyjUuYEqyCqXrsdh2/gRYxqilshDtWtG8dbtAePxOZLoU9LeyHao1hRcrclmULHb34Q5jznmFiS5cmOcWl0gKUpzX5vIeUBNQolOQ6O3iHfcO1oVlTCFGlbFoZmyLM5odfIb3r4QpNw5zAIqSaOW7Xo/4DQFJbd9KwpjZTIANQ4LgB/Kg+kGkFglbij0284YxEvP8tj9dO0Arw+c6R6v6/mGZCjm3Ov2hFIyqfz+/vvBFT2KTbS2/sQFqVPWnmcP/NHEamY5SitRLsWpqTTbr7aJn6hQDEX1d28ILgJwCySrQkGtD2377wCmMdLLQMikEEHtQN1jvAYgBLljXPTc3tbWKGNByqzE5TTTziJKw2QIWqiCSk1BLpZ+W4Ff5gKap6M4uEK7semrXvA580JVmQogAsBQlmpfWB8QmJCaM9GcWretrxk/DKkTVSllJVotJBSR5P4GJvwwaZipmQvQEizOa6hy2lATC8rD5g7kOD7pHKzTmuTdnYHUAbXaGOClDpCqJFTsSzt2fTvFFjh3DlISFLLFYIQkUzPr/wCLX3ixJ4f8FIqoqLZnILlV2B8fd0v1qZk+WqwS4qKJDNY1JP2EUeI4wcoBDOFE6Bq07sICfiECXNQgqfXu75B3dx/8RC6MEQl5bFSXJBLFz81rVetLiBYuYpc+WvMys21bmhG8OYqTkWVE1IB5SXNqhq072L9wucMxoMlNQgskJQQ5FACx82p3iJ/kUsVShSiQtKsxNHaooQBYW1vHGAxJCGmLeUhT0+aoAd9QNe9444liJZWhCCWdyQ7VBFT4OR2gEcbjlkJAZLEZQl2cdNBe25ithZ+UDMrKwAKUBRK/Fnc189I8/wAWmy0qBQaA6fXZrw9h+LpQr/kCgpJqLmwaz0ZrPAH4hNXPU3yJo6AWFND1tTtGsPLUqeJSSppQLVDPRyCzt3c6RzP41L/YhYZ6sX5tantpCuHxqEAUmZnd3LmjEbN1vQQD2LwiszlVE8qTWjtm7UIrVraQ0mXlQJYQkrJop3oLknRqN1MTUz50xLS0EUIPLo9n8NNoS+GoElZOc6vU7WNAxgA8XT8JeRirKakOQHs53paFsNOYV3zHW8aKFETBm5MwLaEszk3NCR0cw7iUAJSEgkkJc/1AaUkpLOweo8KerxRGI6nyiXNUaFqn0hkTDtANHCsywA5Khl/2Dq1s9D7aEpMzmJbKk63YiwP56QwFqTKShJZhY6WeNyWUech3qDpsfs4gGJOJAAJZy1dKX7do7n8YBoxILMXs3Tq3lEOYXWZYait9O+8d4lORLirDU3gCfFdZIFzr1vDcnDhVVOwpSt9yfKJmDnlSkg5SVMoMXHY7EagxYWsgVSwL1BF4BNMlnDGjtXxHoYkjArnT0yENmWeVyw1NSY9HPxCAHJo1ga032jzmKkVzglLAFPX7v+YUDwszK7gOC3TY1t4wdc8hwg0JUGeqWar2rox07QNEtpRLu7mkFw0twQS566v184DaikuEkgEkgLZ2NXca9on4mcbPWzi0U5mELWtZj9toQx0thpSpGtW1voOkA1VMwJK0LYDKpJpViRVqjXrDExmckBtdNbmI8iSVEaPR+/T8RQ41w8Sl5ETPiAJGYPZQAKh2dwCz0tE34ufWp0wqZCS4JZQeopVhdtHgGHKUTFFSBMFQUqJ/cCHdJ0dxHGFSCXBIA+Y7aEs9TUMN/GGJCAwUoFzqRTeh8RaCAlToykHxFegfeBZAADmDkkZcpcCjKdmY2u9IYmIzWFjXtu7jszaQ6nCICal1Gxv2aKJ6JS8tH1cm3Rh5w1LKQVLLpL0S7keJvB5WIoQt7WF626wMyc4dYYJJDuCaOL2PeA7lYmY3KXcDMCXJIua2fa0bOMWKkpHR/m6VhKThCp2X5sDT+GjsuCpAL5xlNE1FKOQ+mjQDI4gCvMXSrcEN7EHPFzfM5Bp59bF4mrkAUU/27doGglPKlRIJ5k2SQPlJL11obQFBJmKKi9F1V9h9a/iOlTMtE1O1NSB4mr9gYXBUWZISBepbdiL/AEveGsJLSQdCE31J8/SAE4JYjmt0qbbmLeC4WhZUCzD/AKkV/MLysOFhIue1e8bXNKSedvV2d6GAcxvD0BcqWEkFRqBsHip/+OBJegZjqR6+PaPL4fEKM1K+ZWUlvXyi4niMypIUoMwzF2PbNSAZxmN+EMwZ2ZmsfD3SPI4iaVrIll8xqdG1f8RTmkqJJfK9SBboInKKeYpo223txACMt5ZPWh3PXpSGlTSyEhOjClwIVmTSAtIZgQe9C3pG8djlhKWADBvy0AHG4pN0uGN73frv5VjkcVH+p8xCE7ElThwAPXS1d4EZif8AXyeA9JOWWd9R9QI7xZcEm4FDteNRkApLLMRfMYYnVcGvsxkZAJYZIStOUM5LxWnTDlvvGRkBMQslidwI54gecDQiMjIBTCiiuj/eG5dCkihOV/EOfWNRkBanKPw31Bp6RC4iKPq4PrGRkArmKSVJofiGvao9YZf4iviL5lrUSonUmpPnGRkT6oipKfgTS1fiI9UzPwImyDzAaG/lGRkItUMgCFEUNNe0ZImljXaMjIrI/E0jJ5QSXVSEmzW84yMgOJQ5ljSp+scTjyE65vvGRkAUIANPyfMwBA5knVvzGRkAvjCyiBSh9vBpSyFkCzqHkYyMgC4KYSbnTXt+TB0TD8QJehyv4kA17GMjIB/iCmIajOA3YH7xxPVykihZNupjIyAUmrIQGN4Sy1V+YyMgEV4hQSQ/02g/Df8AknSZa6pVMQkjcKIBDiupjIyJfFgYkJy4gtVDZejzAPpSEIyMglf/2Q==',
    description:'Invisible matter believed to hold galaxies together.',
    link:'https://en.wikipedia.org/wiki/Dark_matter'
},

{
    name:'Pulsar',
    image:'https://images.pexels.com/photos/7736065/pexels-photo-7736065.jpeg?q=80&w=1200&auto=format&fit=crop',
    description:'A spinning neutron star that sweeps beams of electromagnetic radiation across space like a cosmic lighthouse.',
    link:'https://en.wikipedia.org/wiki/Pulsar'
},

{
    name:'Event Horizon',
    image:'https://plus.unsplash.com/premium_photo-1679347999466-2f498e8da7cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZXZlbnQlMjBob3Jpem9ufGVufDB8fDB8fHww',
    description:'A boundary in spacetime beyond which no signal can ever reach a given observe.',
    link:'https://en.wikipedia.org/wiki/Dark_matter'
},

{
    name:'Supernova',
    image:'data:image/jpeg;base64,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',
    description:'A powerful stellar explosion brighter than entire galaxies.',
    link:'https://en.wikipedia.org/wiki/Supernova'
}

];

function loadCosmicObjects(){

    const grid = document.getElementById('cosmicGrid');

    cosmicObjects.forEach(object => {

        const card = document.createElement('div');

        card.className = 'cosmic-card glass-card';

        card.innerHTML = `
        
        <div class="cosmic-image">
            <img src="${object.image}">
        </div>

        <div class="cosmic-content">

            <h3>${object.name}</h3>

            <p>${object.description}</p>

            <a href="${object.link}" 
               target="_blank" 
               rel="noopener noreferrer"
               class="learn-link">
               Explore More →
            </a>

        </div>
        
        `;

        grid.appendChild(card);

    });

}

loadCosmicObjects();

function randomHeroObject(){

    const random =
    cosmicObjects[Math.floor(Math.random() * cosmicObjects.length)];

    document.getElementById('heroObjectName')
    .textContent = random.name;

    document.getElementById('heroObjectDesc')
    .textContent = random.description;

}

// =====================================
// PLANETS
// =====================================

const planets = {

Earth:{

    image:'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWFydGh8ZW58MHx8MHx8fDA%3D',
    gravity:'1g',
    moons:'1',
    atmosphere:'Nitrogen & Oxygen',
    day:'24 Hours',
    year:'365 Earth Days',
    temperature:'15°C',
    fact:'Earth is the only known planet capable of supporting life.',
    tag:'HOME WORLD'

},

Mercury:{

    image:'https://images.unsplash.com/photo-1614724723656-457e78e0b50b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWVyY3VyeXxlbnwwfHwwfHx8MA%3D%3D',
    gravity:'0.38g',
    moons:'0',
    atmosphere:'Very Thin',
    day:'59 Earth Days',
    year:'88 Earth Days',
    temperature:'167°C',
    fact:'A single day on Mercury lasts longer than its year.',
    tag:'FASTEST ORBIT'

},

Venus:{

    image:'https://images.unsplash.com/photo-1632395627732-005012dbc286?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHZlbnVzJTIwcGxhbmV0fGVufDB8fDB8fHww',
    gravity:'0.91g',
    moons:'0',
    atmosphere:'Dense CO₂',
    day:'243 Earth Days',
    year:'225 Earth Days',
    temperature:'464°C',
    fact:'Venus rotates backwards compared to most planets.',
    tag:'HOTTEST PLANET'

},

Mars:{

    image:'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dmVudXMlMjBwbGFuZXR8ZW58MHx8MHx8fDA%3D',
    gravity:'0.38g',
    moons:'2',
    atmosphere:'Mostly CO₂',
    day:'24.6 Hours',
    year:'687 Earth Days',
    temperature:'-63°C',
    fact:'Mars contains the tallest volcano in the solar system.',
    tag:'THE RED PLANET'

},

Jupiter:{

    image:'https://images.unsplash.com/photo-1630839437035-dac17da580d0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dmVudXMlMjBwbGFuZXR8ZW58MHx8MHx8fDA%3D',
    gravity:'2.36g',
    moons:'95+',
    atmosphere:'Hydrogen & Helium',
    day:'10 Hours',
    year:'12 Earth Years',
    temperature:'-145°C',
    fact:'Jupiter’s Great Red Spot has raged for over 350 years.',
    tag:'LARGEST PLANET'

},

Saturn:{

    image:'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dmVudXMlMjBwbGFuZXR8ZW58MHx8MHx8fDA%3D',
    gravity:'0.91g',
    moons:'146+',
    atmosphere:'Hydrogen Rich',
    day:'10.7 Hours',
    year:'29 Earth Years',
    temperature:'-178°C',
    fact:'Saturn could float in water because it is so low density.',
    tag:'RINGED GIANT'

},

Uranus:{

    image:'https://images.unsplash.com/photo-1614732484003-ef9881555dc3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXJhbnVzfGVufDB8fDB8fHww',
    gravity:'0.89g',
    moons:'27+',
    atmosphere:'Methane Rich',
    day:'17 Hours',
    year:'84 Earth Years',
    temperature:'-224°C',
    fact:'Uranus rotates on its side unlike any other planet.',
    tag:'SIDEWAYS WORLD'

},

Neptune:{

    image:'https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHZlbnVzfGVufDB8fDB8fHww',
    gravity:'1.12g',
    moons:'14+',
    atmosphere:'Hydrogen & Methane',
    day:'16 Hours',
    year:'165 Earth Years',
    temperature:'-214°C',
    fact:'Neptune has the fastest winds in the solar system.',
    tag:'STRONGEST WINDS'

},

Pluto:{

    image:'https://images.unsplash.com/photo-1614314107768-6018061b5b72?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dmVudXN8ZW58MHx8MHx8fDA%3D',
    gravity:'0.06g',
    moons:'5',
    atmosphere:'Thin Nitrogen',
    day:'6.4 Earth Days',
    year:'248 Earth Years',
    temperature:'-229°C',
    fact:'Pluto was reclassified as a dwarf planet in 2006.',
    tag:'DWARF PLANET'

}

};

function comparePlanet(selected,event){

    document.querySelectorAll('.planet-pill')
    .forEach(btn => btn.classList.remove('active'));

    if(event){
        event.target.classList.add('active');
    }

    const earth = planets.Earth;
    const other = planets[selected];

    document.getElementById('comparisonDisplay').innerHTML = `

    <div class="planet-panel glass-card">

        <img src="${earth.image}">

        <div class="planet-info">

            <h2> Earth</h2>

            <div class="planet-stat"><strong>Gravity:</strong> ${earth.gravity}</div>

            <div class="planet-stat"><strong>Moons:</strong> ${earth.moons}</div>

            <div class="planet-stat"><strong>Atmosphere:</strong> ${earth.atmosphere}</div>

            <div class="planet-stat"><strong>Day Length:</strong> ${earth.day}</div>

            <div class="planet-stat"><strong>Revolution Time:</strong> ${earth.year}</div>

            <div class="planet-stat"><strong>Temperature:</strong> ${earth.temperature}</div>

            <div class="planet-tag">${earth.tag}</div>

            <div class="fact-box">

                <h4>FUN FACT</h4>

                <p>${earth.fact}</p>

            </div>

        </div>

    </div>

    <div class="planet-panel glass-card">

        <img src="${other.image}">

        <div class="planet-info">

            <h2>${selected}</h2>

            <div class="planet-stat"><strong>Gravity:</strong> ${other.gravity}</div>

            <div class="planet-stat"><strong>Moons:</strong> ${other.moons}</div>

            <div class="planet-stat"><strong>Atmosphere:</strong> ${other.atmosphere}</div>

            <div class="planet-stat"><strong>Day Length:</strong> ${other.day}</div>

            <div class="planet-stat"><strong>Revolution Time:</strong> ${other.year}</div>

            <div class="planet-stat"><strong>Temperature:</strong> ${other.temperature}</div>

            <div class="planet-tag">${other.tag}</div>

            <div class="fact-box">

                <h4>FUN FACT</h4>

                <p>${other.fact}</p>

            </div>

        </div>

    </div>

    `;

}

comparePlanet('Mercury');

// =====================================
// QUIZ
// =====================================

const quizData = [

{
    image:'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBw8PDw8PDw8PDw8QDw8NEA8NDw8PDw8PFRIWFhURFRUYHSggGBolGxUVITEhJSkrLi4uFx8zODMsNygtLisBCgoKDg0OFg8QFS0ZFR0rKysrKy0rLSsrLSstNy0rLTctLS0tKy4tLS0tNzcuLS04Ky01Kys4KysrKysrLSstLf/AABEIALQBGAMBIgACEQEDEQH/xAAaAAEBAQEBAQEAAAAAAAAAAAAAAQIEAwUH/8QAKxABAQACAQIFAwQCAwAAAAAAAAECEQMhMQQFEkFRE3GBYaHB8ILRBiIy/8QAFwEBAQEBAAAAAAAAAAAAAAAAAAECA//EABkRAQEBAQEBAAAAAAAAAAAAAAABESFBAv/aAAwDAQACEQMRAD8A/DgAAWQDSAAAAAAAAC5Y67/pfxZuAgAAAAAAAAALlLLqyy/F6VAAAAAAAAAAAAAABdAgAAAAAAAC5X+6QAAAH0vK/KOTxE5csJL9Ljy5s+uM1hjZu9e/d8/PHV0t+bJqayAigAAAAuONvbr3v4nugAAAAAAAAAAAAAAAAC6QAB1+X+Cy5spjjLbbqSdbb8Eg5B3+a+XZ8GeWGcuOWNsuNmrLvtXAUAAFk38fPVAHpxc+WMsl7sWoLtMA0IAAAAAAAAAAAAAAAAAAAAAAAADu8r8xz4M8c8MrjljZljZess7WOEJR9Lznzbk8TyZ8nJlc888rllllbbbb3tfNKLaACALL/oiiNSb+J79ehKi4As7X9uiaMEAiAAgAAAAAtgItnygAAAAAAAAAAAAAAAAACrAkBrX5+zWIkgaaxxtupNtSDI9OTj9NsvdiT9/n4LBkayyt7+01+IyzYqCoyACAAAAAAAAAAAAAAAC0EAABaCAsqhDYLBViEbiLHR4fLPCzPHe8bLL+vtXjhjv+9fu+px+YYTw2XD9LC5ZZ45/Vsy+pjJMp6J11rrv8NxK4/HeLz5uXPk5bcs88sssreluVu7dfdzNZZfzWdpVZR6Xkvp9O+m/Vr23rW2KxRNIozVQWLya9V1fVN3WWtbntdeyDICC1AAAAAAAAAAAAAAAAAAFGsFtRYKhCGlaHf5P4ni4+XHLm4/q4T/1x+q4er/KdnPzWW5Wak3NTru732eC92tTAhDLHXQVmioyIKjNVBUZoLYggAAAAAAAAAAAAAACoAACiK1KCmhpAhBRdAKLHtnhLxzP1Y+rfo9Ell1JP+3xd/wAV4PXDmuMyk6TKay3Jdzf69vwsK8kak3+WdMiNY2zetzc1de8+EiWIPsf8f8m5PF8uHFxY3Lkzykxxnvfhz+ceW5+H5MuPOWZYZXHKfFnSxnyzzHPgzxzwyuOUssyxtln2ry8d4vLltuV3b1tve35W5jPdc1x1r9UBybAAAAAAAAAAAAAAAAAkWgiyoLKPSs1Dbe6ixUFFEF0XRUE0NgIJQEBAZUFkRAAAAAAAAAAAAAXSLtYGjRs21xDel3KgKsjLXqSlk8ABICoNIpUUFkR9ny3Dw30eb6tznJ6Z9KYyXG5bm/V16TT5HJrd01ZiSsoDCggmqARAWxBAAAAAAAAAAAAAAAAAAAAAAAVBdFogujUyS1A0XaAmgAgAAAACoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/9k=',
    question:'Which constellation is known as The Hunter?',
    options:['Orion','Pegasus','Lyra','Cygnus'],
    correct:0,
    info:'Orion was a legendary hunter in Greek mythology.'
},

{
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXaS1EgZzpylXu8kFAlNMN9oPI_U5fMy_dvQ&s',
    question:'Which constellation forms a W shape in the sky?',
    options:['Cassiopeia','Draco','Hydra','Phoenix'],
    correct:0,
    info:'Cassiopeia is famous for its bright W-shaped star pattern.'
},

{
    image:'data:image/png;base64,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',
    question:'Which constellation contains Polaris?',
    options:['Ursa Minor','Pegasus','Lyra','Draco'],
    correct:0,
    info:'Polaris, the North Star, lies in Ursa Minor.'
},

{
    image:'https://plus.unsplash.com/premium_photo-1721554070926-7ef452c595a1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVnYXN1cyUyMGNvbnN0ZWxsYXRpb258ZW58MHx8MHx8fDA%3D',
    question:'Which constellation represents a winged horse?',
    options:['Pegasus','Leo','Orion','Cygnus'],
    correct:0,
    info:'Pegasus is the winged horse from Greek mythology.'
},

{
    image:'https://plus.unsplash.com/premium_photo-1722162958761-b83466c59cfe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2NvcnBpdXMlMjBjb25zdGVsbGF0aW9ufGVufDB8fDB8fHww',
    question:'Which constellation resembles a scorpion?',
    options:['Scorpius','Gemini','Virgo','Aquila'],
    correct:0,
    info:'Scorpius is one of the brightest zodiac constellations.'
}

];

let currentQuestion = 0;
let score = 0;
let streak = 0;

function loadQuiz(){

    const q = quizData[currentQuestion];

    document.getElementById('quizImage').innerHTML =
    `<img src="${q.image}">`;

    document.getElementById('quizQuestion').textContent =
    q.question;

    const options =
    document.getElementById('quizOptions');

    options.innerHTML = '';

    q.options.forEach((option,index)=>{

        const btn = document.createElement('button');

        btn.className = 'option-btn';

        btn.textContent = option;

        btn.onclick = ()=>selectAnswer(index,q.correct,q.info);

        options.appendChild(btn);

    });

}

function selectAnswer(selected,correct,info){

    const buttons =
    document.querySelectorAll('.option-btn');

    buttons.forEach((btn,index)=>{

        btn.disabled = true;

        // selected answer glow
        if(index === selected){
            btn.classList.add('selected');
        }

        // correct answer
        if(index === correct){
            btn.classList.add('correct');
        }

        // wrong answer
        if(index === selected && selected !== correct){
            btn.classList.add('incorrect');
        }

    });

    if(selected !== correct){

        streak = 0;

    }else{

        score++;
        streak++;

    }

    document.getElementById('scoreValue')
    .textContent = score;

    document.getElementById('streakValue')
    .textContent = streak;

    document.getElementById('questionNumber')
    .textContent = currentQuestion + 1;

    const result =
    document.getElementById('quizResult');

    if(selected === correct){

        result.innerHTML = `
        ✅ Correct!<br><br>
        ${info}
        `;

    }else{

        result.innerHTML = `
        ❌ Incorrect!<br><br>
        ${info}
        `;

    }

    result.classList.add('visible');

    document.getElementById('nextBtn')
    .style.display = 'inline-block';

}

function loadNextQuestion(){

    currentQuestion++;

    if(currentQuestion >= quizData.length){

        let rank = '';

        if(score <= 2){
            rank = 'Space Cadet 🚀';
        }

        else if(score <= 4){
            rank = 'Orbital Explorer 🌍';
        }

        else{
            rank = 'Cosmic Commander 🌌';
        }

        document.getElementById('quizQuestion')
        .innerHTML = `Final Score: ${score}/${quizData.length}`;

        document.getElementById('quizOptions')
        .innerHTML = `<h2>${rank}</h2>`;

        document.getElementById('quizResult')
        .innerHTML = 'Quiz Complete!';

        document.getElementById('nextBtn')
        .innerText = 'Restart Quiz';

        currentQuestion = 0;
        score = 0;
        streak = 0;

        return;

    }

    document.getElementById('quizResult')
    .classList.remove('visible');

    loadQuiz();

}

loadQuiz();

// =====================================
// NEWS
// =====================================

let allNews = [];

async function loadNews(){

    const grid =
    document.getElementById('newsGrid');

    grid.innerHTML = 'Loading cosmic transmissions...';

    try{

        const response =
        await fetch('https://api.spaceflightnewsapi.net/v4/articles?limit=8');

        const data = await response.json();

        allNews = data.results;

        displayNews(allNews);

    }catch{

        grid.innerHTML = 'Failed to load news feed.';

    }

}

function displayNews(news){

    const grid =
    document.getElementById('newsGrid');

    grid.innerHTML = '';

    news.forEach(article => {

        const card = document.createElement('div');

        card.className = 'news-card glass-card';

        card.innerHTML = `
        
        <img src="${article.image_url}">

        <div class="news-content">

            <h3>${article.title}</h3>

            <p>${article.summary.slice(0,120)}...</p>

            <a href="${article.url}" 
               target="_blank"
               rel="noopener noreferrer"
               class="learn-link">
                Read More →
            </a>

        </div>
        
        `;

        grid.appendChild(card);

    });

}

function filterNews(){

    const keyword =
    document.getElementById('newsFilter')
    .value
    .toLowerCase();

    const filtered = allNews.filter(article =>

        article.title.toLowerCase().includes(keyword)

    );

    displayNews(filtered);

}

// =====================================
// SIMULATIONS
// =====================================

const gravityData = {

    Mercury:.38,
    Venus:.91,
    Earth:1,
    Mars:.38,
    Jupiter:2.36,
    Saturn:.91,
    Uranus:.89,
    Neptune:1.12

};

function calculateWeight(){

    const weight =
    parseFloat(document.getElementById('earthWeight').value);

    const results =
    document.getElementById('weightResults');

    results.innerHTML = '';

    Object.entries(gravityData).forEach(([planet,gravity])=>{

        const div = document.createElement('div');

        div.className = 'result-item';

        div.innerHTML = `
        
        <span>${planet}</span>
        <span>${(weight * gravity).toFixed(1)} kg</span>
        
        `;

        results.appendChild(div);

    });

}

calculateWeight();

function simulateBlackHole(){

    const mass =
    parseFloat(document.getElementById('blackHoleMass').value);

    const radius =
    (mass * 2.95).toFixed(2);

    const timeDilation =
    (mass * 12.7).toFixed(1);

    const escapeVelocity =
    Math.min(299792,(mass * 4500)).toFixed(0);

    let type = '';

    if(mass < 10){

        type = 'Stellar Black Hole';

    }

    else if(mass < 1000){

        type = 'Intermediate Black Hole';

    }

    else{

        type = 'Supermassive Black Hole';

    }

    document.getElementById('blackHoleResults').innerHTML = `
    
    <div class="result-item">
        <span>Black Hole Type</span>
        <span>${type}</span>
    </div>

    <div class="result-item">
        <span>Event Horizon Radius</span>
        <span>${radius} km</span>
    </div>

    <div class="result-item">
        <span>Time Dilation Factor</span>
        <span>${timeDilation}x</span>
    </div>

    <div class="result-item">
        <span>Escape Velocity</span>
        <span>${escapeVelocity} km/s</span>
    </div>

    <div class="result-item">
        <span>Spacetime Distortion</span>
        <span>${(mass * 3.2).toFixed(1)}%</span>
    </div>
    
    `;

}

simulateBlackHole();