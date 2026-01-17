const searchBox = document.querySelector('.search-box');
const searchInput = searchBox.querySelector('input');
const searchMessage = document.getElementById("searchMessageBox");


function searchPage(value) {
    const elements = document.querySelectorAll("section h1, section h2, section h3, section p");
    let found = false;

    elements.forEach(el => {
        if(!found && el.innerText.toLowerCase().includes(value.toLowerCase().trim())){
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            el.style.background = "green";
            setTimeout(() => el.style.background = "", 2000);
            found = true;
        }
    });

if(!found){
    searchMessage.style.display = "block";
    searchMessage.textContent = `❌ No results found.`;

    // اختفاء بعد 5 ثواني مع تأثير Fade Out
    setTimeout(() => {
        searchMessage.style.animation = "fadeOut 0.6s forwards";
        setTimeout(() => {
            searchMessage.style.display = "none";
            searchMessage.style.animation = "";
        }, 600);
    }, 5000);
} else {
    searchMessage.style.display = "none";
}

}

searchInput.addEventListener('keydown', e => {
    if(e.key === 'Enter'){
        const value = searchInput.value.trim();
        if(value === "") return; // لو المربع فاضي، ما تعملش حاجة
        searchPage(value);
    }
});


// تكبير مربع البحث في الموبايل
searchBox.addEventListener('click', e => {
    if(window.innerWidth <= 768 && !searchBox.classList.contains('expanded')){
        searchBox.classList.add('expanded');
        searchInput.focus();
        e.stopPropagation();
    }
});
document.addEventListener('click', e => {
    if(!searchBox.contains(e.target)) searchBox.classList.remove('expanded');
});

// ======= زر العودة للأعلى =======
const backToTopBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => backToTopBtn.classList.toggle("show", window.scrollY > 300));

backToTopBtn.addEventListener("click", () => {
    const start = window.scrollY;
    const duration = 2000;
    const startTime = performance.now();

    function animate(time){
        const progress = Math.min((time - startTime)/duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        window.scrollTo(0, start * (1 - ease));
        if(progress < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
});

// ======= المودال =======
const modal = document.getElementById("projectModal");
const closeModalBtns = [document.querySelector(".close"), document.getElementById("cancelModal")];
const openButtons = document.querySelectorAll("#openModal, .start-btn");

openButtons.forEach(btn => btn.onclick = e => { e.preventDefault(); modal.style.display = "flex"; });
closeModalBtns.forEach(btn => btn.onclick = () => modal.style.display = "none");
window.addEventListener("click", e => { if(e.target === modal) modal.style.display = "none"; });

// ======= اختيار الجندر =======
const genderButtons = document.querySelectorAll('.gender-btn');
const resetBtn = document.getElementById('reset-gender');

genderButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Toggle التحديد
    genderButtons.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

resetBtn.addEventListener('click', () => {
  // إزالة أي تحديد
  genderButtons.forEach(b => b.classList.remove('selected'));
});

// ======= canvas particles background =======
const canvas = document.getElementById("particles-bg");
const ctx = canvas.getContext("2d");
let particles = [];
const PARTICLE_COUNT = 110, MAX_DISTANCE = 180, SPEED = 0.35;
const mouse = { x: null, y: null, radius: 150 };

function resizeCanvas(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for(let i=0;i<PARTICLE_COUNT;i++){
    particles.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, vx:(Math.random()-0.5)*SPEED, vy:(Math.random()-0.5)*SPEED, size: Math.random()*1.6+0.6 });
}

window.addEventListener("mousemove", e => { mouse.x = e.x; mouse.y = e.y; });
window.addEventListener("mouseout", () => { mouse.x = null; mouse.y = null; });

function drawParticles(){
    particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if(p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if(p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.fillRect(p.x, p.y, p.size, p.size);
    });
}

function drawLines(){
    for(let i=0;i<particles.length;i++){
        for(let j=i+1;j<particles.length;j++){
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if(dist < MAX_DISTANCE){
                ctx.strokeStyle = `rgba(255,255,255,${1-dist/MAX_DISTANCE})`;
                ctx.lineWidth = 0.6;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
        if(mouse.x && mouse.y){
            const dx = particles[i].x - mouse.x;
            const dy = particles[i].y - mouse.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if(dist < mouse.radius){
                ctx.strokeStyle = `rgba(255,255,255,${1-dist/mouse.radius})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    }
}

function animateParticles(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    drawParticles();
    drawLines();
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ======= Reveal elements =======
const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });
revealItems.forEach(el => revealObserver.observe(el));

// ======= Smooth scroll for anchor links =======
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e){
        const id = this.getAttribute("href");
        if(!id || id === "#") return;
        const target = document.querySelector(id);
        if(!target) return;
        e.preventDefault();
        const start = document.scrollingElement.scrollTop;
        const end = target.getBoundingClientRect().top + start;
        const duration = 700;
        const startTime = performance.now();
        function animate(time){
            const progress = Math.min((time - startTime)/duration,1);
            document.scrollingElement.scrollTop = start + (end-start)*progress;
            if(progress<1) requestAnimationFrame(animate);
        }
        requestAnimationFrame(animate);
    });
});

// ======= Stats counters =======
function animateStat(stat){
    let val = parseFloat(stat.getAttribute("data-value").match(/[0-9.]+/)[0]);
    let suffix = stat.getAttribute("data-value").replace(/[0-9.]+/,'');
    let current = 0;
    let steps = val<1?100:60;
    let increment = val/steps;
    clearInterval(stat.counterInterval);
    stat.counterInterval = setInterval(()=>{
        current += increment;
        if(current>=val){ current=val; clearInterval(stat.counterInterval); }
        stat.innerText = (val<1?current.toFixed(2):Math.floor(current)) + suffix;
    },20);
}
const statSpans = document.querySelectorAll(".stat span");
statSpans.forEach(span => span.setAttribute("data-value", span.innerText.trim()));
const statObserver = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting) animateStat(entry.target);
    });
},{ threshold:0.5 });
statSpans.forEach(span=>statObserver.observe(span));

// ======= File upload preview =======
const fileInput = document.getElementById("projectFiles");
const previewBox = document.getElementById("filePreview");
let selectedImages = [];

const uploadMessage = document.getElementById("uploadMessage");

fileInput.addEventListener("change", () => {
    const files = Array.from(fileInput.files);
    uploadMessage.style.display = "none";
    uploadMessage.textContent = "";

    for (let file of files) {
        if (!file.type.startsWith("image/")) {
            uploadMessage.textContent = "Only image files are allowed.";
            uploadMessage.style.display = "block";
            continue;
        }
   if (selectedImages.length >= 6) {
    uploadMessage.textContent =
      "You’ve reached the limit. You can upload up to 6 images only.";
    uploadMessage.style.display = "block";

    setTimeout(() => {
        uploadMessage.style.display = "none";
    }, 5000);

    break;
}

        selectedImages.push(file);
    }

    fileInput.value = "";
    renderImages();
});

function renderImages(){
    previewBox.innerHTML = "";
    selectedImages.forEach((file, index)=>{
        const item = document.createElement("div");
        item.className = "preview-item";
        const img = document.createElement("img");
        img.src = URL.createObjectURL(file);
        const removeBtn = document.createElement("div");
        removeBtn.className = "remove-btn";
        removeBtn.innerHTML = "×";
        removeBtn.onclick = ()=>{ selectedImages.splice(index,1); renderImages(); };
        item.appendChild(img);
        item.appendChild(removeBtn);
        previewBox.appendChild(item);
    });
}

document.getElementById("cancelModal").addEventListener("click", ()=>{
    selectedImages = [];
    previewBox.innerHTML = "";
    fileInput.value = "";
    projectForm.reset();
    genderButtons.forEach(btn=>btn.classList.remove("selected"));
    modal.style.display = "none";
});

// ======= Chat window =======
const chatButton = document.getElementById("chatButton");
const chatWindow = document.getElementById("chatWindow");
const closeChat = document.getElementById("closeChat");
const sendMessage = document.getElementById("sendMessage");
const userMessage = document.getElementById("userMessage");
const chatBody = document.getElementById("chatBody");
let welcomeShown = false;

chatButton.addEventListener("click", ()=>{
    chatWindow.style.display = "flex";
    backToTopBtn.style.display = "none";
    if(!welcomeShown){
        const welcomeDiv = document.createElement("div");
        welcomeDiv.textContent = "CodeVision: Welcome! 👋 How can we help you today?";
        welcomeDiv.style.marginBottom = "8px";
        chatBody.appendChild(welcomeDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
        welcomeShown = true;
    }
});

closeChat.addEventListener("click", ()=>{
    chatWindow.style.display = "none";
    backToTopBtn.style.display = "block";
});



userMessage.addEventListener("keydown", e => { if(e.key==="Enter"){ e.preventDefault(); sendMessage.click(); } });

// ======= Header light mode =======
const header = document.querySelector("header");
const whiteSections = document.querySelectorAll(".about-section, .projects-section, .innovative-section");
window.addEventListener("scroll", ()=>{
    let isOnWhite = false;
    whiteSections.forEach(sec=>{
        const rect = sec.getBoundingClientRect();
        if(rect.top <= 80 && rect.bottom > 80) isOnWhite = true;
    });
    header.classList.toggle("light", isOnWhite);
});

// ======= Menu toggle =======
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
menuToggle.addEventListener('click', e=>{ e.stopPropagation(); navMenu.classList.toggle('active'); });
document.addEventListener('click', e=>{
    if(!navMenu.contains(e.target) && !menuToggle.contains(e.target)) navMenu.classList.remove('active');
});
navMenu.addEventListener('click', e=>e.stopPropagation());

  document.getElementById("closeNotification").onclick = function () {
    document.getElementById("chatNotification").style.display = "none";
  };

// ======= EmailJS Send Form =======
(function () {
  emailjs.init("2vBaqnsdSIjx3C_bl");
})();

const projectForm = document.getElementById("projectForm");
let selectedGender = "";

genderButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    selectedGender = btn.dataset.gender;
  });
});

resetBtn.addEventListener("click", () => {
  selectedGender = "";
});

projectForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const sendBtn = document.querySelector(".sendBtn");
  const btnText = sendBtn.querySelector(".btn-text");
  const btnLoader = sendBtn.querySelector(".btn-loader");

  // أظهر Sending
  sendBtn.classList.add("loading");
  btnText.style.display = "none";
  btnLoader.style.display = "inline";

  emailjs.send("service_ql4hzfc", "template_0k5k5sl", {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    phone1: document.getElementById("phone1").value,
    phone2: document.getElementById("phone2").value,
    company: document.getElementById("company").value,
    gender: selectedGender || "Not specified",
    timeline: document.getElementById("timeline").value,
    budget: document.getElementById("budget").value,
    description: document.getElementById("description").value
  })
  .then(() => {
    // رجع الزر لحالته الطبيعية
    sendBtn.classList.remove("loading");
    btnText.style.display = "inline";
    btnLoader.style.display = "none";

    // اعرض Custom Alert
    showCustomAlert();

    // إعادة ضبط الفورم
    projectForm.reset();
    selectedGender = "";
    genderButtons.forEach(btn => btn.classList.remove("selected"));
    selectedImages = [];
    previewBox.innerHTML = "";
    modal.style.display = "none";
  })
  .catch(err => {
    sendBtn.classList.remove("loading");
    btnText.style.display = "inline";
    btnLoader.style.display = "none";

    alert("❌ Failed to send request");
    console.error(err);
  });
});


/* ===== Google Drive Upload AFTER FORM SUBMIT ===== */
projectForm.addEventListener("submit", function (e) {
    if (!selectedImages || selectedImages.length === 0) return; // لو مفيش صور، يعمل زي ما هو

    const scriptURL = "https://script.google.com/macros/s/AKfycbzi_t1b0EvtSTEIWLy-ThBKKDrrMjeeDs8iMg-h9JhGjpi2P8id5JeE2Wl0Ye6-8Icp/exec";

    selectedImages.forEach(file => {
        const reader = new FileReader();
        reader.onload = function (event) {
            const base64Data = event.target.result.split(",")[1];

            fetch(scriptURL, {
                method: "POST",
                body: new URLSearchParams({
                    fileName: file.name,
                    fileType: file.type,
                    fileData: base64Data
                })
            })
            .then(() => console.log(`تم رفع ${file.name} بنجاح ✅`))
            .catch(err => console.error(`فشل رفع ${file.name}`, err));
        };
        reader.readAsDataURL(file);
    });
});


sendMessage.addEventListener("click", sendChatMessage);

function sendChatMessage() {
    const msg = userMessage.value.trim();
    if (!msg) return;

    // رسالة المستخدم
    const userDiv = document.createElement("div");
    userDiv.textContent = "You: " + msg;
    userDiv.style.fontWeight = "bold";
    userDiv.style.marginBottom = "6px";
    chatBody.appendChild(userDiv);
    chatBody.scrollTop = chatBody.scrollHeight;

    // إرسال EmailJS
    emailjs.send("service_ql4hzfc", "template_lmuxcdk", {
        message: msg,
        time: new Date().toLocaleString("ar-EG")
    })
    .then(() => {
        const ok = document.createElement("div");
        ok.textContent = "Team:✅We’ll be in touch with you via email soon!" ;
        ok.style.color = "black";
        ok.style.marginBottom = "6px";
        chatBody.appendChild(ok);
        chatBody.scrollTop = chatBody.scrollHeight;
    })
    .catch(err => {
        const error = document.createElement("div");
        error.textContent = "❌ Failed to send message";
        error.style.color = "red";
        chatBody.appendChild(error);
        console.error(err);
    });

    userMessage.value = "";
}

function showCustomAlert(duration = 7000) { // 7 ثواني
  const alertBox = document.querySelector(".alert-box");
  alertBox.style.display = "block";

  setTimeout(() => {
    alertBox.style.animation = "fadeOut 0.6s forwards";
  }, duration - 600);

  setTimeout(() => {
    alertBox.style.display = "none";
    alertBox.style.animation = "";
  }, duration);
}

