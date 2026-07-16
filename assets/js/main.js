// SHOW & CLOSE MENU
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

// Show menu
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

// Hide menu
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

// REMOVE MENU MOBILE
const navLink = document.querySelectorAll('.nav__link, .nav__contact')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
} 
navLink.forEach(n => n.addEventListener('click', linkAction))

// HOME TEXT CIRCULAR

// HOME TEXT CIRCULAR
const homeText = document.getElementById('home-text'),
      letters = homeText.textContent.trim().split(''),
      angleStep = 360 / letters.length

homeText.textContent = ''

letters.forEach((Char, i) => {
    const span = document.createElement('span')
    span.textContent = Char
    span.style.transform = `rotate(${i * angleStep}deg)`
    homeText.appendChild(span)
})

// HOME TYPED JS.
const typedHome = new Typed('#home-typed',{
    strings:['Freelancer','Web Developer','Ai Prompt Engineer'],  //Insert professions  
    typeSpeed:60,
    backSpeed: 30,
    backDelay: 2000,
    loop: true,
})

// CHANGE HEADER STYLES
const scrollHeader = () =>{
    const header = document.getElementById('header')
    this.scrollY >= 50 ? header.classList.add('scroll-header')
                       : header.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader )

/*===========SWIPER WORK============*/
const swiperWork = new Swiper('.work__swiper', {
  loop: true,
  spaceBetween:24,
  slidesPerView:'auto',
  grabCursor: true,
  speed:600,

  pagination: {
    el: '.swiper-pagination',
    clickable:true,
  },
  autoplay: {
    delay: 3000,
    disableOnInteraction : false
  }

})
// SERVICES ACCORDION
const servicesCard = document.querySelectorAll('.services__card'),
      servicesButtons = document.querySelectorAll('.services__button')

// It iterates over each button found
servicesButtons.forEach(button =>{
    button.addEventListener('click', () =>{
        const currentCard = button.closest('.services__card'),
              isOpen = currentCard.classList.contains('services-open')

        servicesCard.forEach(card => {
            card.classList.replace('services-open', 'services-close')
        })

        if(!isOpen){
            currentCard.classList.replace('services-close', 'services-open')
        }
    })
})

//*==================================TESTIMONIALS OF DUPLICATE CARDS===================================*//

//Get all testimonial sliders
const tracks = document.querySelectorAll('.testimonials__content')

tracks.forEach(track => {
    const cards = [...track.children]


    for (const card of cards){
        track.appendChild(card.cloneNode(true))
    }
})

//*=================== CONTACT EMAIL JS=======================*//
const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message')

const sendEmail = async (e) => {
    e.preventDefault()

    try{
        //serviceID - templateID - #form - publicKey
        await emailjs.sendForm('service_l6mc9qc','template_fc32oyv','#contact-form','eLUE2Pfd7ZnN3rc4K')
        //Show sent message
        contactMessage.textContent = 'Message sent successfully ✅'
        //Cleat input fields
        contactForm.reset()
    }catch(error){
        //Show error message
        contactMessage.textContent = 'Message not sent (service error) ❌'
    }finally{
        //Remove message after 5 seconds
        setTimeout(() => contactMessage.textContent = '',5000)
    }
     
}
contactForm.addEventListener('submit', sendEmail)

//*==============================SHOW SCROLL UP=============================*//
const scrollUp = () =>{
    const scrollUp = document.getElementById('scroll-up')
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
                        : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

//*==============================SCROLL SECTIONS ACTIVE LINK=============================*//
const sections = document.querySelectorAll('section[id]')

const scrollActive =() =>{

    const scrollY = window.scrollY

    sections.forEach(section =>{
        const id = section.id,
              top = section.offsetTop-50,
              height = section.offsetHeight,
              link = document.querySelector('.nav__menu a[href*=' + id +']')
        if(!link) return
        link.classList.toggle('active-link', scrollY > top && scrollY <= top + height)
    })
}
window.addEventListener('scroll', scrollActive)

//*==============================CUSTOM CURSOR============================*//
const cursor = document.querySelector('.cursor')
let mouseX = 0, mouseY = 0 //Store mousse position

const cursorMove = () => {
        cursor.style.left = `${mouseX}px` //Horizontal Position
        cursor.style.top = `${mouseY}px` //Vertical Position
        cursor.style.transform = 'translate(-50%,-50%)' //Centers the element at the pointer

        //Repeats the function with each movement
        requestAnimationFrame(cursorMove)
}
//Detect mouse movements and update positions
document.addEventListener('mousemove', (e) =>{
    mouseX = e.clientX //Save position X
    mouseY = e.clientY //Save position Y
})
cursorMove()

/*Hide custom cursor on links*/
const a  = document.querySelectorAll('a')

a.forEach(item =>{
    item.addEventListener('mouseover',() =>{
        cursor.classList.add('hide-cursor')
    })    
    item.addEventListener('mouseleave', ()=>{
        cursor.classList.remove('hide-cursor')
    })
    //Mouse exits the link and shows the cursor
    item.addEventListener('mouseleave', () =>{
        cursor.classList.remove('hide-cursor')
    })
})

/* SCROLL REVEAL ANIMATION */

const sr = ScrollReveal({
    origin:'bottom',
    distance:'60px',
    duration:1200,
    delay:300,
    easing:'cubic-bezier(0.34, 1.56, 0.64,1)'
    //reset:true, //Animations repeat
})

sr.reveal(`.home__subtitle`)
sr.reveal(`.home__title`, {delay:600})
sr.reveal(`.home__description`, {delay:900})
sr.reveal(`.home__box-1`, {delay:1200, rotate:{z:-20}})
sr.reveal(`.home__box-2`, {delay:1300, rotate:{z:-30}})
sr.reveal(`.home__box-3`, {delay:1400, rotate:{z:-40}})
sr.reveal(`.home__img`, {delay:1700, distance:'-60px'})
sr.reveal(`.home__circle`, {delay:2000, distance:'-100px'})

sr.reveal(`.about__title`)
sr.reveal(`.about__description`, {delay:600})
sr.reveal(`.about__button`, {delay:900})

sr.reveal(`.work__swiper`)
sr.reveal(`.services__card:nth-child(odd)`, {interval:200, origin:'left', distance:'100px'})
sr.reveal(`.services__card:nth-child(even)`, {interval:200, origin:'right', distance:'100px'})

sr.reveal(`.skills__description`)
sr.reveal(`.skills__card`, {delay:600, interval:200})
sr.reveal(`.skills__profession`, {delay:900})
sr.reveal(`.skills__list`, {delay:1200, interval:200})

sr.reveal(`.testimonials__container`)

sr.reveal(`.contact__form`)
sr.reveal(`.contact__link`, {delay:600, interval:200})

sr.reveal(`.footer__container`)
