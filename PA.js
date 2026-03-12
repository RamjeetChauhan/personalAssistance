let btn=document.querySelector("#btn")
let content=document.querySelector("#content")
let voice=document.querySelector("#voice")

function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="hi-GB"
    let a=  window.speechSynthesis.speak(text_speak)
}
 function greet(){
    console.log("your function is running");
    speak("Hiy Welcome to [NISTHA INSTITUTE OF SCIENCE & TECHNOLOGY]")
   }

function wishMe(){
    let day=new Date()
    let hours=day.getHours()
    if(hours>=0 && hours<=12){
        speak("Good Morning Sir What can i help you?")
    }
    else if(hours>=12 && hours<=16){
        speak("Good Afternoon Sir ! What can i help you?")
    }
    else if(hours>=16 && hours<=20){
        speak("Good Evening Sir What can i help you?")
    }
    else{ 
        speak("Good Night Sir What can i help you?")
    }
}
 window.addEventListener('load',()=>{
    wishMe();
 })      

//  const recognition = new window.SpeechRecognition() || new window.webkitSpeechRecognition();
//  recognition.onresult = function(event) {
//   const transcript = event.results[0][0].transcript;
//   console.log("You said:", transcript);
//   speak(transcript); // reply bolne ki koshish
// }
// recognition.start();

 let speechRecognition= new window.SpeechRecognition || window.webkitSpeechRecognition
 let recognition =new speechRecognition()
 recognition.onresult=(event)=>{
    let currentIndex=event.resultIndex
    let transcript=event.results[currentIndex][0].transcript
    content.innerText=transcript
    console.log(event)
    // takeCommand(transcript.toLowerCase())
 } 
 btn.addEventListener("click",()=>{
    recognition.start()
    btn.style.display="none"
    voice.style.display="block"
 })

 function takeCommand(message){
    btn.style.display="flex"
    voice.style.display="none"

    if(message.includes("hello")){                        //|| "Hii" ||"Hay" ||"who are you" 
      speak("Hay! I am your presonal Assistance Created by  Mister Ramjeet Chauhan to help you");
        // console.log("its me rajeet chauhan from the vishunpur azamgarh");
    }
    else if(message.includes("i love you")){               //||"do you love me"||"I like you"||"do you like me"
        speak("I like you as a friend");                  //||"i love you as a friend"
    }
    else if(message.includes(" i am attending suisite")){ //||"i am going to kill a person"||"i shall do morder"
        speak("you should not do this if you are feeiling lonily  please contect on this number which is 9152987821");
    }
    
    else if(message.includes("My name is")){
        speak("Thankyou for connecting me i am NIST's assistance how can i help you");
        console.log("thankyou for connecting here");
    }
    else if(message.includes("open facebook")){ 
        speak("opening facebook")           //||"go on youtube"||"search on youtube"
        window.open("https://www.facebook.com")
        
    }
    else if(message.includes("open google")){ 
        speak("opening google")           //||"go on youtube"||"search on youtube"
        window.open("https://www.google.com")
        
    }
    else if(message.includes("open instagram")){
        speak("opening instagram")
        window.open("https://www.instagram.com")
    }
    else if(message.includes("open calculator")){
        speak("opening calculator")
        window.open("calculator://")
    }
    else if(message.includes("open Whatsapp")){
        speak("opening whatsapp")
        window.open("whatsapp://")
    }
    else if(message.includes("time")){
        let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
        speak(time)
        console.log(time);
    }
    else{
        let finalText="this is which i found on internate regarding"+message.replace("romy")|| message.replace(romy)
        speak(finalText);
        window.open(`https://www.google.com/search?q=${message.replace("romy")|| message.replace("romi")}`,"_blank"); 
       
    }
 }

