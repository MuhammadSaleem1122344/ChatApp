
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.42.3/+esm';

const supabaseUrl = 'https://xvfwbhvjdvlyspulvdtn.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2ZndiaHZqZHZseXNwdWx2ZHRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMwNzU0MDEsImV4cCI6MjA2ODY1MTQwMX0.pNFl_hUxvY3V2TU-qne7jRvcd34LD30kvHWmDzkCq54'; // 🔒 Replace this key with your own
const supabase = createClient(supabaseUrl, supabaseKey);

// DOM Elements
const chatBox = document.getElementById('chatBox');
const input = document.getElementById('chatInput');
const sendButton = document.getElementById('sendButton');

// Add message to UI
function addMessage(text, type) {
  const msg = document.createElement('div');
  msg.className = `message ${type}`; // CSS: .message.sent or .message.received
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Load previous messages
async function fetchMessages() {
  const { data, error } = await supabase
    .from('message')
    .select('*')
    .order('id', { ascending: true });

  if (data) {
    data.forEach(msg => {
      const type = msg.user_id === 1 ? 'sent' : 'received';
      addMessage(msg.message, type);
    });
  } else {
    console.error('Fetch Error:', error);
  }
}

// Auto reply logic
function getBotReply(userMsg) {
  const msg = userMsg.toLowerCase();
  if (msg === "assalam o alaikum" || msg === "assalamu alaikum") {
    return "Walaikum Assalam!";
  } else if (msg === "hi" || msg === "hello") {
    return "Hello! How can I help you?";
  }else if("how are you" === msg) {
    return "I'm just a bot, but thanks for asking! How can I assist you today?";
 
  }
  else if(msg === "bye" || msg === "goodbye") {
    return "Goodbye! Have a great day!";
  } 
  else if(msg === "what is your name?") {
    return "My name is Saleem";
  } else if(msg === "what can you do?") {
    return "I can chat with you and answer your questions!"
    ;
  } else if(msg === "tell me a joke") {
    return "Why did the scarecrow win an award? Because he was outstanding in his field!";
  }
  else if(msg === "what is your favorite color?") {
    return "I don't have feelings, but I like blue!";
  }

  else if(msg === "what is the weather like?") {
    return "I can't check the weather, but I hope it's nice where you are!";
  }  else if(msg==="Ap konsi university se ho?") {
    return " Ma Sir Syed University se hoon";
  } else if(msg==="Ap ka naam kya hai?") {
    return "Mera naam Saleem hai";
  } else if(msg==="Ap kaise hain?") {
    return "Main theek hoon, shukriya! Aap kaise hain?";
  } else if(msg==="Ap kaise ho?") {   
    return "Main theek hoon, shukriya! Aap kaise hain?";
  } else if(msg==="Ap kaise hain?") {
    return "Main theek hoon, shukriya! Aap kaise hain?";
  }



  else if(msg==="ap ki field kya hai") {
    return "Meri field computer engineering hai";
  } else {
    return `You said: ${userMsg}`;
  }
}

// Send a message
async function sendMessage(userMsg) {
  if (!userMsg) return;

  // Add user message to UI and Supabase
  addMessage(userMsg, 'sent');
  await supabase.from('message').insert([{ message: userMsg, user_id: 1 }]);

  // Generate and show bot reply
  const botReply = getBotReply(userMsg);
  setTimeout(async () => {
    addMessage(botReply, 'received');
    await supabase.from('message').insert([{ message: botReply, user_id: 2 }]);
  }, 1000);
}

// Event: Button click
sendButton.addEventListener('click', () => {
  const text = input.value.trim();
  if (text) {
    sendMessage(text);
    input.value = '';
  }
});

// Event: Enter key
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    sendButton.click();
  }
});


fetchMessages();
alert("Welcome to the Chat App!"); // Show welcome message

toastr.success('Welcome to the Chat App!'); // Show welcome message
toastr.options = {
  "closeButton": true,
  "debug": false,
  "newestOnTop": false,
  "progressBar": true,
  "positionClass": "toast-top-right",
  "preventDuplicates": false,
  "onclick": null,
  "showDuration": "300",
  "hideDuration": "1000",
  "timeOut": "1000",
  "extendedTimeOut": "1000",
  "showEasing": "swing",
  "hideEasing": "linear",
  "showMethod": "fadeIn",
  "hideMethod": "fadeOut"
};
// Show a welcome message
toastr.success('Welcome to the Chat App!'); // Show welcome message
// Show a welcome message
toastr.options = {
  "closeButton": true,
  "debug": false,
  "newestOnTop": false,
  "progressBar": true,
  "positionClass": "toast-top-right",
  "preventDuplicates": false,
  "onclick": null,
  "showDuration": "300",
  "hideDuration": "1000",
  "timeOut": "1000",
  "extendedTimeOut": "1000",
  "showEasing": "swing",
  "hideEasing": "linear",
  "showMethod": "fadeIn",
  "hideMethod": "fadeOut"
};

