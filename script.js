// Vänta tills hela dokumentet är laddat
document.addEventListener('DOMContentLoaded', function() {
    
    // Uppdatera årtalet i sidfoten
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Lista med olika julhälsningar
    const greetings = [
        "Kära webbutvecklingsklass, jag önskar er alla en riktigt god jul och en fantastisk start på det nya året! Ni har gjort så bra ifrån er och jag ser fram emot att fortsätta vår resa i webbens underbara värld tillsammans med er.",
        "Glad jul till alla mina fantastiska elever! Ni har lärt er så mycket på så kort tid, och jag är stolt över er. Vila upp er nu under lovet så ses vi pigga och redo för mer kodning nästa år!",
        "Önskar er en jul fylld av glädje, mys och kanske lite webbkodning också! Kom ihåg att det bästa med webbutveckling är att man alltid kan skapa något nytt och spännande. God jul!",
        "Till mina fantastiska elever: Må er jul fyllas med glädje, pepparkakor och kanske lite HTML/CSS/JavaScript under trädet. Ni är en inspirationskälla för mig varje lektion. God jul!"
    ];
    
    // Variabler för julklappsräknaren
    let giftCount = 0;
    const giftMessages = [
        "Inga julklappar än... 😟",
        "Nu börjar det! 🎁",
        "Fler julklappar! 🎁🎁",
        "Riktigt många julklappar! 🎁🎁🎁",
        "Wow, du är omtyckt! 🎁🎁🎁🎁",
        "Julklapps-overflow! 🎁🎁🎁🎁🎁"
    ];
    
    // Hämta element från DOM
    const greetingText = document.getElementById('greeting-text');
    const changeGreetingBtn = document.getElementById('change-greeting');
    const addDecorationBtn = document.getElementById('add-decoration');
    const decreaseBtn = document.getElementById('decrease');
    const increaseBtn = document.getElementById('increase');
    const giftCountElement = document.getElementById('gift-count');
    const giftMessageElement = document.getElementById('gift-message');
    const snowScene = document.querySelector('.snow-scene');
    
    // Funktion för att ändra hälsningstexten
    function changeGreeting() {
        // Välj en slumpmässig hälsning som inte är den nuvarande
        let currentGreeting = greetingText.textContent;
        let newGreeting;
        
        do {
            newGreeting = greetings[Math.floor(Math.random() * greetings.length)];
        } while (newGreeting === currentGreeting && greetings.length > 1);
        
        // Använd en enkel fade-effekt
        greetingText.style.opacity = 0;
        
        setTimeout(() => {
            greetingText.textContent = newGreeting;
            greetingText.style.opacity = 1;
            
            // Lägg till lite animation
            greetingText.classList.remove('fall-in');
            void greetingText.offsetWidth; // Trigger reflow
            greetingText.classList.add('fall-in');
        }, 300);
    }
    
    // Funktion för att lägga till en juldekoration på granen
    function addDecoration() {
        // Skapa ett nytt element för dekorationen
        const decoration = document.createElement('div');
        decoration.classList.add('decoration');
        
        // Slumpa färg
        const colors = ['#ff0000', '#00ff00', '#ffff00', '#ff00ff', '#00ffff', '#ff8800'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        decoration.style.backgroundColor = color;
        
        // Slumpa position på granen
        const tree = Math.random() > 0.5 ? document.getElementById('tree1') : document.getElementById('tree2');
        const decorationsContainer = tree.querySelector('.decorations');
        
        // Slumpa position inom dekorationselementet
        const posX = Math.floor(Math.random() * 80);
        const posY = Math.floor(Math.random() * 80);
        
        decoration.style.left = `${posX}%`;
        decoration.style.top = `${posY}%`;
        
        // Lägg till dekorationen
        decorationsContainer.appendChild(decoration);
        
        // Animera in dekorationen
        decoration.classList.add('fall-in');
        
        // Spela ljud om tillgängligt
        playDecorationSound();
    }
    
    // Funktion för att uppdatera julklappsräknaren
    function updateGiftCounter() {
        giftCountElement.textContent = giftCount;
        
        // Uppdatera meddelandet baserat på antal
        let messageIndex = Math.min(giftCount, giftMessages.length - 1);
        giftMessageElement.textContent = giftMessages[messageIndex];
        
        // Animera räknaren
        giftCountElement.classList.remove('fall-in');
        void giftCountElement.offsetWidth; // Trigger reflow
        giftCountElement.classList.add('fall-in');
    }
    
    // Funktion för att spela dekorationljud
    function playDecorationSound() {
        // Skapa ett enkelt ljudelement
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800 + Math.random() * 400;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    }
    
    // Lägg till event listeners
    changeGreetingBtn.addEventListener('click', changeGreeting);
    addDecorationBtn.addEventListener('click', addDecoration);
    decreaseBtn.addEventListener('click', () => {
        if (giftCount > 0) {
            giftCount--;
            updateGiftCounter();
        }
    });
    increaseBtn.addEventListener('click', () => {
        giftCount++;
        updateGiftCounter();
    });
    
    // Lägg till några dekorationer vid start
    for (let i = 0; i < 8; i++) {
        setTimeout(addDecoration, i * 200);
    }
    
    // Uppdatera julklappsräknaren vid start
    updateGiftCounter();
    
    // Lägg till instruktioner för eleverna i konsolen
    console.log("%c🎄 Hej webbutvecklingsklassen! 🎄", "color: #ffdd40; font-size: 18px; font-weight: bold;");
    console.log("%cHär är några tips för att utforska denna kod:", "color: #a8d8ff; font-size: 14px;");
    console.log("1. Testa att ändra färgerna i CSS-filen");
    console.log("2. Lägg till fler knappar med nya funktioner");
    console.log("3. Skapa fler animationer med @keyframes");
    console.log("4. Experimentera med att lägga till fler element via JavaScript");
});