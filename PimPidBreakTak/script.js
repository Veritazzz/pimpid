const keyMap = {'1':'ๅ','2':'/','3':'-','4':'ภ','5':'ถ','6':'ุ','7':'ึ','8':'ค','9':'ต','0':'จ','-':'ข','=':'ช','!':'+','@':'๑','#':'๒','$':'๓','%':'๔','^':'ู','&':'฿','*':'๕','(':'๖',')':'๗','_':'๘','+':'๙','q':'ๆ','w':'ไ','e':'ำ','r':'พ','t':'ะ','y':'ั','u':'ี','i':'ร','o':'น','p':'ย','[':'บ',']':'ล','Q':'๐','W':'"','E':'ฎ','R':'ฑ','T':'ธ','Y':'ํ','U':'๊','I':'ณ','O':'ฯ','P':'ญ','{':'ฐ','}':',','a':'ฟ','s':'ห','d':'ก','f':'ด','g':'เ','h':'้','j':'่','k':'า','l':'ส',';':'ว','\'':'ง','A':'ฤ','S':'ฆ','D':'ฏ','F':'โ','G':'ฌ','H':'็','J':'๋','K':'ษ','L':'ศ',':':'ซ','"':'.','z':'ผ','x':'ป','c':'แ','v':'อ','b':'ิ','n':'ื','m':'ท',',':'ม','.':'ใ','/':'ฝ','Z':'(','X':')','C':'ฉ','V':'ฮ','B':'ฺ','N':'์','M':'ฒ','<':'ฬ','>':'ฦ','?':'?'};
const inputBox = document.getElementById('q');
const resultDiv = document.getElementById('result');
const breakSound = document.getElementById('breakSound');
const toggleSoundBtn = document.getElementById('toggleSound');
let emojiList = ['🤪','🤣','😎','🔥','💥','🚀','✨','😂','😝','😏','🎉','🌟','💣'];
let soundEnabled = false;
toggleSoundBtn.addEventListener('click', ()=>{
  soundEnabled = !soundEnabled;
  toggleSoundBtn.textContent = soundEnabled ? 'ปิดเสียง 🔇' : 'เปิดเสียง 🔊';
});
function convertText(input){return input.split('').map(ch => keyMap[ch] || ch).join('');}
function createConfetti(parent){const emoji = emojiList[Math.floor(Math.random()*emojiList.length)];const confetti = document.createElement('div');confetti.className = 'confetti';confetti.textContent = emoji;confetti.style.left = Math.random() * (parent.offsetWidth - 20) + 'px';confetti.style.color = `hsl(${Math.random()*360}, 100%, 50%)`;parent.appendChild(confetti);setTimeout(()=> confetti.remove(), 1000);}
inputBox.addEventListener('input', ()=>{const output = convertText(inputBox.value);resultDiv.dataset.text = output; resultDiv.textContent = output ? output + " " + emojiList[Math.floor(Math.random()*emojiList.length)] : "← ผลลัพธ์จะแสดงที่นี่ 🤪";resultDiv.style.background = '#ffcccc';document.body.style.background = '#ffe6e6';resultDiv.style.transform = 'scale(1.05)';setTimeout(()=>{resultDiv.style.background = '#f1f1f1';document.body.style.background = '#f9f9f9';resultDiv.style.transform = 'scale(1)';},200);if(inputBox.value.length > 0 && soundEnabled){breakSound.currentTime = 0;breakSound.play();}for(let i=0;i<5;i++) createConfetti(resultDiv);});
function copyResult(){const text = resultDiv.dataset.text;if(!text) return;navigator.clipboard.writeText(text).then(()=>{resultDiv.style.background = '#ff6666';resultDiv.style.transform = 'scale(1.1)';for(let i=0;i<10;i++) createConfetti(resultDiv);setTimeout(()=>{ resultDiv.style.background = '#f1f1f1'; resultDiv.style.transform = 'scale(1)'; }, 400);alert('คัดลอกสำเร็จ! 🚀💥');});}
