function sendMessage(){

const input=document.getElementById("message");
const chat=document.getElementById("chatBox");

if(input.value.trim()=="") return;

const user=document.createElement("div");
user.className="message user";
user.innerText=input.value;

chat.appendChild(user);

const text=input.value;

input.value="";

chat.scrollTop=chat.scrollHeight;

setTimeout(()=>{

const reply=document.createElement("div");
reply.className="message support";

reply.innerText="Support: Thank you for your message. Our team will assist you shortly.";

chat.appendChild(reply);

chat.scrollTop=chat.scrollHeight;

},1000);

}