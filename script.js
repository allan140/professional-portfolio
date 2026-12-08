document.addEventListener("DOMContentLoaded" function(){
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');

    menuToggle.addEventListener('click', function(){
        navMenu.classList toggle('active');
        menuToggle.querySelector('i').classList.toggle('fa-bars');
        menuToggle.querySelector('i').classList.toggle('fa-times');
    })

    document.querySelectorAll('nav a').forEach(link =>) {
        link.addEventListener('click', function(){
            nav.navMenu.classList.remove('active');
            menuToggle.querySelector('i').classList.add('fa-bars');
            menuToggle.querySelector('i').classList.remve('fa-times');
        });
    };

    const texts = [
        "Networking Admin",
        "Customer Suppport"
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100

    function type(){
        const currentText =texts[textIndex];
        const typingElement = document.querySelector(".typing-text");

        if(isDeleting){
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50;
        }else{
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 100;
        }

        if(!isDeleting && charIndex === currentText.length){
            isDeleting = true;
            typingDelay = 1400;
        }else (isDeleting & charIndex === 0){
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingDelay = 500;
        }
    }

    setTimeout(type, 1000);

    document.querySelectorAll('a[href^="#"]').forEach(anchor =>{
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.etAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            f (targetElement){
                window.scrollTo({
                    top: targetElement.offtop - 80,
                    behaviour: 'smooth'
                });
            }
        })
    })
})



