let c1 = document.querySelector(".circle1");
let c2 = document.querySelector(".circle2");
let c3 = document.querySelector(".circle3");
let c4 = document.querySelector(".circle4");

let body = document.querySelector('.hero')

let cross = document.querySelector('.cross')
let popup = document.querySelector('.popup')

let count=0;

body.addEventListener('mousemove', (e) => {

    c1.style.transition = 'linear 0.7s'
    const heroheight = body.offsetHeight ;
    const heroWidth = body.offsetWidth ;
    const centerX = (heroWidth / 2) ;
    const centerY = (heroheight / 2);  
    const moveX = heroWidth - e.clientX ;
    const moveY = heroheight - e.clientY;
    c1.style.top = moveY + 'px'
    c1.style.left = moveX + 'px' 

})

body.addEventListener('mousemove', (e) => {

    c2.style.transition = 'linear 0.7s'
    const heroheight = body.offsetHeight;
    const heroWidth = body.offsetWidth;
    const centerX = (heroWidth / 2) ;
    const centerY = (heroheight / 2);
    const moveX = heroWidth - e.clientX;
    const moveY =  e.clientY;
    c2.style.top = moveY + 'px'
    c2.style.left = moveX + 'px'
})

body.addEventListener('mousemove', (e) => {

    c3.style.transition = 'linear 0.7s'
    const heroheight = body.offsetHeight;
    const heroWidth = body.offsetWidth;
    const centerX = (heroWidth / 2) ;
    const centerY = (heroheight / 2);
    const moveX =  e.clientX;
    const moveY =  heroheight - e.clientY;
    c3.style.top = moveY + 'px'
    c3.style.left = moveX + 'px'
})

body.addEventListener('mousemove', (e) => {

    c4.style.transition = 'linear 0.7s'
    const heroheight = body.offsetHeight;
    const heroWidth = body.offsetWidth;
    const centerX = (heroWidth / 2) ;
    const centerY = (heroheight / 2);
    const moveX =   e.clientX ;
    const moveY =  e.clientY ;
    c4.style.top = moveY + 'px'
    c4.style.left = moveX + 'px'
})

setTimeout(() => {
    popup.style.display = 'none'
}, 3000);

cross.addEventListener('click', () => {
    popup.style.display = 'none'
})

// let timer = setInterval(() => {
//     count++;
//     console.log(count);
    
//     if(count == 5){
//         clearInterval(timer);
//     }
// }, 1000);

