/*=====================================================
    AI Voice Assistant
    app.js
======================================================*/


//======================================================
// HTML Elements
//======================================================

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const newChatBtn = document.getElementById("newChatBtn");

const statusText = document.getElementById("status");
const chatBox = document.getElementById("chat-box");
const avatar = document.getElementById("avatar");

const timer = document.getElementById("callTimer");


//======================================================
// Variables
//======================================================

let recognition;

let sessionId = null;

let callActive = false;

let timerInterval = null;

let seconds = 0;


let silenceTimer = null;



//======================================================
// Browser Support
//======================================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


if (!SpeechRecognition){

    alert(
        "Speech Recognition is not supported in this browser.\nPlease use Google Chrome."
    );

}



//======================================================
// Recognition Configuration
//======================================================

recognition = new SpeechRecognition();

recognition.lang = "en-US";

recognition.continuous = false;

recognition.interimResults = false;

recognition.maxAlternatives = 1;

function resetSilenceTimer() {

    clearTimeout(silenceTimer);

    if (!callActive) return;

    silenceTimer = setTimeout(() => {

        const reminder =
            "I'm still here. Is there anything else you'd like to ask?";

        addMessage("bot", reminder);

        speak(reminder);

    }, 10000);

}

//======================================================
// Timer
//======================================================

function updateTimer(){

    seconds++;

    const hrs =
        String(Math.floor(seconds/3600))
        .padStart(2,"0");

    const mins =
        String(Math.floor((seconds%3600)/60))
        .padStart(2,"0");

    const secs =
        String(seconds%60)
        .padStart(2,"0");

    timer.innerHTML =
        `${hrs}:${mins}:${secs}`;

}



function startTimer() {

    if (timerInterval) {
        clearInterval(timerInterval);
    }

    seconds = 0;

    timer.innerHTML = "00:00:00";

    timerInterval = setInterval(() => {

        seconds++;

        const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
        const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
        const secs = String(seconds % 60).padStart(2, "0");

        timer.innerHTML = `${hrs}:${mins}:${secs}`;

    }, 1000);

}


function stopTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

}


//======================================================
// Status
//======================================================

function setStatus(text,color="#22c55e"){

    statusText.innerHTML=text;

    statusText.style.color=color;

}



//======================================================
// Chat Messages
//======================================================
function addMessage(sender,message){

    const time =
        new Date().toLocaleTimeString([],{

            hour:"2-digit",

            minute:"2-digit"

        });

    const div =
        document.createElement("div");

    div.classList.add("message");

    div.classList.add(sender==="user"?"user":"bot");

    div.innerHTML=`

        <strong>

        ${sender==="user"?"You":"AI Assistant"}

        </strong>

        <br><br>

        ${message}

        <br><br>

        <small>${time}</small>

    `;

    chatBox.appendChild(div);

    chatBox.scrollTop=chatBox.scrollHeight;

}
//======================================================
// Avatar
//======================================================

function startListeningAnimation(){

    avatar.classList.remove("speaking");

    avatar.classList.add("listening");

}



function stopListeningAnimation(){

    avatar.classList.remove("listening");

}



function startSpeakingAnimation(){

    avatar.classList.remove("listening");

    avatar.classList.add("speaking");

}



function stopSpeakingAnimation(){

    avatar.classList.remove("speaking");

}


//======================================================
// Speak AI Response
//======================================================

function speak(text){

    speechSynthesis.cancel();

    startSpeakingAnimation();

    setStatus("🔊 Speaking...");

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "en-US";

    utterance.rate = 1;

    utterance.pitch = 1;

    utterance.volume = 1;

    // Select a better voice if available
    const voices = speechSynthesis.getVoices();

    const preferredVoice =
    voices.find(v=>v.lang==="en-US")
    ||
    voices.find(v=>v.lang.startsWith("en"))
    ||
    voices[0];

    if(preferredVoice){
        utterance.voice = preferredVoice;
    }

    utterance.onend = function(){

        stopSpeakingAnimation();

        if(callActive){

            startListening();

        }

    };

    speechSynthesis.speak(utterance);

}



//======================================================
// Send Message To FastAPI
//======================================================

async function sendMessage(message){

    setStatus("🧠 Thinking...");

    try{
        const typing = document.createElement("div");
        typing.className = "message bot";
        typing.id = "typing";
        typing.innerHTML =
        "<strong>AI Assistant</strong><br><br>Typing...";

        chatBox.appendChild(typing);
        chatBox.scrollTop = chatBox.scrollHeight;
        const response = await fetch("/chat",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                message:message,

                session_id:sessionId

            })

        });

        const data = await response.json();
        document.getElementById("typing")?.remove();

        if(data.error){

            addMessage("bot",data.error);

            setStatus("❌ Error");

            return;

        }

        sessionId = data.session_id;

        addMessage("bot",data.response);

        speak(data.response);

    }

    catch(error){

        console.error(error);

        setStatus("❌ Server Error");

    }

}



//======================================================
// Speech Recognition
//======================================================

function startListening(){

    if(!callActive) return;

    setStatus("🎤 Listening...");

    startListeningAnimation();

    try{
        resetSilenceTimer();
        recognition.start();

    }

    catch(e){

        console.log(e);

    }

}



//======================================================
// User Speech Result
//======================================================
clearTimeout(silenceTimer); 
recognition.onresult = function(event){

    stopListeningAnimation();

    const transcript =
        event.results[0][0].transcript;

    addMessage("user",transcript);

    sendMessage(transcript);

};



//======================================================
// Recognition Ends
//======================================================

recognition.onend = function(){

    stopListeningAnimation();

};



//======================================================
// Recognition Errors
//======================================================

recognition.onerror = function(event){

    stopListeningAnimation();

    console.log(event.error);

    if(callActive){

        setStatus("🎤 Listening...");

        setTimeout(startListening,1000);

    }

};


//======================================================
// Start Call
//======================================================

startBtn.onclick = function () {

    if (callActive) return;

    callActive = true;

    startTimer();

    setStatus("📞 Connected");

    addMessage(
        "bot",
        "👋 Hello! I am your AI Voice Assistant. How can I help you today?"
    );

    speak(
        "Hello! I am your AI Voice Assistant. How can I help you today?"
    );

};



//======================================================
// End Call
//======================================================

stopBtn.onclick = function () {

    callActive = false;

    stopTimer();

    recognition.stop();

    speechSynthesis.cancel();

    stopListeningAnimation();

    stopSpeakingAnimation();

    addMessage(
    "bot",
    "👋 Thank you! Have a great day."
);

    setStatus("📴 Call Ended");

};



//======================================================
// New Conversation
//======================================================

newChatBtn.onclick = async function () {

    try {

        const response = await fetch("/new-chat", {

            method: "POST"

        });

        const data = await response.json();

        sessionId = data.session_id;

        chatBox.innerHTML = "";

        stopTimer();

        seconds = 0;

        timer.innerHTML = "00:00:00";

        stopListeningAnimation();

        stopSpeakingAnimation();

        setStatus("Ready");

        addMessage(
            "bot",
            "👋 New conversation started."
        );

    }

    catch (error) {

        console.log(error);

    }

};

//======================================================
// Load Voices
//======================================================

window.speechSynthesis.onvoiceschanged = function(){

    speechSynthesis.getVoices();

};



//======================================================
// Page Loaded
//======================================================

window.onload = function(){

    timer.innerHTML = "00:00:00";

    setStatus("Ready");

};

//=========================================================
// Voice Selection
//=========================================================

function getPreferredVoice() {

    const voices = speechSynthesis.getVoices();

    let voice =
        voices.find(v => v.lang === "en-US" && v.name.includes("Google"));

    if (!voice) {

        voice =
            voices.find(v => v.lang === "en-US");

    }

    if (!voice) {

        voice =
            voices.find(v => v.lang.startsWith("en"));

    }

    return voice || null;

}



//=========================================================
// Speak AI Response
//=========================================================

function speak(text) {

    speechSynthesis.cancel();

    clearTimeout(silenceTimer);

    startSpeakingAnimation();

    setStatus(
        "🔊 Speaking...",
        "#3b82f6"
    );

    const utterance =
        new SpeechSynthesisUtterance(text);

    utterance.lang = "en-US";

    utterance.rate = 1;

    utterance.pitch = 1;

    utterance.volume = 1;

    const voice =
        getPreferredVoice();

    if (voice) {

        utterance.voice = voice;

    }

    utterance.onend = () => {

        stopSpeakingAnimation();

        if (callActive) {

            startListening();

        }

    };

    speechSynthesis.speak(
        utterance
    );

}



//=========================================================
// Silence Detection
//=========================================================

function resetSilenceTimer() {

    clearTimeout(silenceTimer);

    if (!callActive) return;

    silenceTimer = setTimeout(() => {

        const reminder =
            "I'm still here. Is there anything else you'd like to ask?";

        addMessage(
            "bot",
            reminder
        );

        speak(reminder);

    }, 10000);

}



//=========================================================
// Start Listening
//=========================================================

function startListening() {

    if (!callActive) return;

    try {

        setStatus(
            "🎤 Listening...",
            "#22c55e"
        );

        startListeningAnimation();

        resetSilenceTimer();

        recognition.start();

    }

    catch (error) {

        console.log(error);

    }

}



//=========================================================
// Speech Result
//=========================================================

recognition.onresult = function (event) {

    clearTimeout(silenceTimer);

    stopListeningAnimation();

    const transcript =
        event.results[0][0].transcript.trim();

    if (transcript.length === 0) {

        startListening();

        return;

    }

    addMessage(
        "user",
        transcript
    );

    sendMessage(
        transcript
    );

};



//=========================================================
// Recognition End
//=========================================================

recognition.onend = function () {

    stopListeningAnimation();

};



//=========================================================
// Recognition Error
//=========================================================

recognition.onerror = function (event) {

    stopListeningAnimation();

    console.log(
        "Recognition Error:",
        event.error
    );

    if (

        callActive &&

        event.error !== "aborted"

    ) {

        setTimeout(() => {

            startListening();

        }, 1000);

    }

};

//=========================================================
// Show Typing Indicator
//=========================================================

function showTypingIndicator() {

    removeTypingIndicator();

    const div = document.createElement("div");

    div.classList.add("message");
    div.classList.add("bot");

    div.id = "typingIndicator";

    div.innerHTML = `

        <strong>AI Assistant</strong>

        <br><br>

        <em>Typing...</em>

    `;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;

}



//=========================================================
// Remove Typing Indicator
//=========================================================

function removeTypingIndicator() {

    const typing =
        document.getElementById("typingIndicator");

    if (typing) {

        typing.remove();

    }

}



//=========================================================
// Send Message To FastAPI
//=========================================================

async function sendMessage(message) {

    setStatus(
        "🧠 Thinking...",
        "#f59e0b"
    );

    showTypingIndicator();

    try {

        const response = await fetch("/chat", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                message: message,

                session_id: sessionId

            })

        });

        removeTypingIndicator();

        if (!response.ok) {

            throw new Error(
                "Server returned an error."
            );

        }

        const data =
            await response.json();

        if (data.error) {

            addMessage(
                "bot",
                "⚠️ " + data.error
            );

            setStatus(
                "❌ Error",
                "#ef4444"
            );

            return;

        }

        sessionId =
            data.session_id;

        addMessage(
            "bot",
            data.response
        );

        speak(
            data.response
        );

    }

    catch (error) {

        console.error(error);

        removeTypingIndicator();

        addMessage(
            "bot",
            "⚠️ Unable to connect to the server."
        );

        setStatus(
            "❌ Server Error",
            "#ef4444"
        );

    }

}



//=========================================================
// Greeting
//=========================================================

function greetUser() {

    const greeting =

        "Hello! I am your AI Voice Assistant. How can I help you today?";

    addMessage(
        "bot",
        greeting
    );

    speak(
        greeting
    );

}

//=========================================================
// Start Call
//=========================================================

startBtn.addEventListener("click", () => {

    if (callActive) return;

    callActive = true;

    startTimer();

    setStatus(
        "📞 Connected",
        "#22c55e"
    );

    greetUser();

});



//=========================================================
// End Call
//=========================================================

stopBtn.addEventListener("click", () => {

    if (!callActive) return;

    callActive = false;

    stopTimer();

    clearTimeout(silenceTimer);

    speechSynthesis.cancel();

    try {

        recognition.stop();

    }

    catch (e) {}

    stopListeningAnimation();

    stopSpeakingAnimation();

    addMessage(
        "bot",
        "👋 Thank you for talking with me. Have a wonderful day!"
    );

    setStatus(
        "📴 Call Ended",
        "#ef4444"
    );

});



//=========================================================
// New Conversation
//=========================================================

newChatBtn.addEventListener("click", async () => {

    callActive = false;

    stopTimer();

    clearTimeout(silenceTimer);

    speechSynthesis.cancel();

    try {

        recognition.stop();

    }

    catch (e) {}

    stopListeningAnimation();

    stopSpeakingAnimation();

    chatBox.innerHTML = "";

    timer.textContent = "00:00:00";

    seconds = 0;

    try {

        const response = await fetch("/new-chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                session_id: sessionId
            })
        });

        const data = await response.json();

        sessionId = data.session_id;

        addMessage(
            "bot",
            "✨ New conversation started."
        );

        setStatus(
            "Ready",
            "#22c55e"
        );

    }

    catch (error) {

        console.error(error);

        setStatus(
            "Unable to start a new conversation.",
            "#ef4444"
        );

    }

});



//=========================================================
// Load Browser Voices
//=========================================================

window.speechSynthesis.onvoiceschanged = function () {

    speechSynthesis.getVoices();

};



//=========================================================
// Initialize Page
//=========================================================

window.onload = () => {

    timer.textContent = "00:00:00";

    setStatus(
        "Ready",
        "#22c55e"
    );

};

