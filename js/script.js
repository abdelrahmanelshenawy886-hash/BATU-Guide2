// ==========================================
// 1. نظام التوقيت والتحقق والتحكم في شاشات تسجيل الدخول
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // إخفاء الـ navbar والـ home مؤقتاً للتأكد من عدم ظهورهم قبل تسجيل الدخول
    if(document.querySelector(".navbar")) document.querySelector(".navbar").style.display = "none";
    if(document.getElementById("home")) document.getElementById("home").style.display = "none";

    // بعد 3 ثواني، إخفاء شاشة الترحيب وإظهار شاشة الدخول
    setTimeout(() => {
        if(document.getElementById("welcome-screen")) document.getElementById("welcome-screen").style.display = "none";
        if(document.getElementById("auth-screen")) document.getElementById("auth-screen").style.display = "flex";
    }, 3000);
});

// التبديل بين شاشتي الدخول والتسجيل
function toggleAuthBoxes(target) {
    if (target === 'signup') {
        document.getElementById("login-box").style.display = "none";
        document.getElementById("signup-box").style.display = "block";
    } else {
        document.getElementById("signup-box").style.display = "none";
        document.getElementById("login-box").style.display = "block";
    }
}

// دالة إنشاء الحساب وحفظه في الـ localStorage
function handleSignUp() {
    const user = document.getElementById("signup-user").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const pass = document.getElementById("signup-pass").value.trim();

    if (!user || !email || !pass) {
        alert("برجاء ملء جميع الحقول المطلوبة!");
        return;
    }

    let registeredUsers = JSON.parse(localStorage.getItem("batu_users")) || [];
    const userExists = registeredUsers.some(u => u.username.toLowerCase() === user.toLowerCase());
    
    if (userExists) {
        alert("اسم المستخدم هذا مسجل بالفعل!");
        return;
    }

    registeredUsers.push({ username: user, email: email, password: pass });
    localStorage.setItem("batu_users", JSON.stringify(registeredUsers));

    alert("تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول.");
    toggleAuthBoxes('login');
}

// دالة تسجيل الدخول التي تقوم بفتح بقية شاشات مشروعك الأصلي
function handleLogin() {
    const userInp = document.getElementById("login-user").value.trim();
    const passInp = document.getElementById("login-pass").value.trim();

    if (!userInp || !passInp) {
        alert("برجاء إدخال اسم المستخدم وكلمة المرور!");
        return;
    }

    let registeredUsers = JSON.parse(localStorage.getItem("batu_users")) || [];
    const validUser = registeredUsers.find(u => 
        (u.username.toLowerCase() === userInp.toLowerCase() || u.email.toLowerCase() === userInp.toLowerCase()) 
        && u.password === passInp
    );

    if (validUser) {
        // إخفاء شاشة التسجيل
        document.getElementById("auth-screen").style.display = "none";
        
        // إظهار أجزاء تطبيقك الأصلي بالكامل وتفعيل الـ flex والتصميم الداكن
        if(document.querySelector(".navbar")) document.querySelector(".navbar").style.display = "flex";
        
        const homeSection = document.getElementById("home");
        if(homeSection) {
            homeSection.style.display = "flex"; 
            homeSection.classList.add("active");
        }
        
        // رسالة ترحيبية مخصصة داخل الشات بوت باسم المستخدم لتنال إعجاب دكتور المادة
        if(document.getElementById("chatMessages")) {
            initChat();
            addChatBubble(`أهلاً بك يا <b>${validUser.username}</b>! استمتع بجولتك الذكية في جامعة برج العرب.`, "bot");
        }
    } else {
        alert("اسم المستخدم أو كلمة المرور غير صحيحة!");
    }
}

// --- 2. دوال التنقل المحدثة لملائمة الكود الجديد ---
function openPage(id) {
    // إخفاء الـ home وجميع الـ pages الأخرى أولاً
    if(document.getElementById("home")) document.getElementById("home").style.display = "none";
    document.querySelectorAll(".page").forEach(page => {
        if(page.id !== "auth-screen") page.style.display = "none";
    });
    
    // إظهار الصفحة المطلوبة حسب نوع الـ layout الخاص بها
    const targetPage = document.getElementById(id);
    if(targetPage) {
        if(id === 'home') {
            targetPage.style.display = "flex";
        } else {
            targetPage.style.display = "block";
        }
    }
    if (id === 'faqs' && document.getElementById("chatMessages").children.length === 0) initChat();
}

function back(open, current) {
    const currentEl = document.getElementById(current);
    if(currentEl) currentEl.style.display = "none";
    
    const openEl = document.getElementById(open);
    if (openEl) { 
        if (open === "home") { 
            openEl.style.display = "flex"; 
        } else { 
            openEl.style.display = "block"; 
        } 
    }
}
// --- 1. البيانات والإعدادات ---
const localData = `Q: ما اسم الجامعة ونوعها؟
A: جامعة برج العرب التكنولوجية (BATU) — جامعة حكومية مصرية تابعة لوزارة التعليم العالي، معتمدة بالكامل.

Q: What is the university's name and type?
A: Borg El Arab Technological University (BATU) — an Egyptian Public University under the Ministry of Higher Education, fully accredited.

Q: متى تأسست الجامعة وبدأت الدراسة فيها؟
A: صدر قانون إنشائها رقم 72 لسنة 2019، وبدأت الدراسة الفعلية في سبتمبر 2022.

Q: When was the university founded?
A: Founded by Law No. 72 of 2019. Actual studies commenced in September 2022 (AY 2022/2023).

Q: ما لغة التدريس ونظام الدراسة؟
A: لغة التدريس الأساسية الإنجليزية. نظام ساعات معتمدة: 60% عملي و40% نظري.

Q: What is the language of instruction?
A: English is the primary language. Credit Hours system: 60% Practical, 40% Theoretical.

Q: ما رقم التواصل الرسمي للجامعة؟
A: رقم التواصل الرسمي: <a href='tel:01229890060' class='faq-link faq-link-mono'>01229890060</a>

Q: What is the official contact number?
A: Official contact number: <a href='tel:01229890060' class='faq-link faq-link-mono'>01229890060</a>

Q: ما الموقع الإلكتروني الرسمي للجامعة؟
A: الموقع الرسمي: <a href='https://batechu.com' target='_blank' rel='noopener noreferrer' class='faq-link'>batechu.com</a>

Q: What is the official university website?
A: Official website: <a href='https://batechu.com' target='_blank' rel='noopener noreferrer' class='faq-link'>batechu.com</a>

Q: ما قنوات التواصل الاجتماعي للجامعة؟
A: <a href='https://www.facebook.com/profile.php?id=100085885038638' target='_blank' class='faq-link'>فيسبوك الجامعة</a> | <a href='https://www.facebook.com/BATUUNION' target='_blank' class='faq-link'>اتحاد الطلاب</a> | <a href='https://youtube.com/@batu1022' target='_blank' class='faq-link'>يوتيوب</a> | <a href='https://batechu.com' target='_blank' class='faq-link'>الموقع الرسمي</a>

Q: What are the social media channels?
A: <a href='https://www.facebook.com/profile.php?id=100085885038638' target='_blank' class='faq-link'>University Facebook</a> | <a href='https://www.facebook.com/BATUUNION' target='_blank' class='faq-link'>Student Union</a> | <a href='https://youtube.com/@batu1022' target='_blank' class='faq-link'>YouTube</a> | <a href='https://batechu.com' target='_blank' class='faq-link'>Website</a>`;

const smallTalk = {
    ar: { "مرحبا": "أهلاً بك في جامعة برج العرب! كيف أساعدك؟", "عامل ايه": "أنا مساعد ذكي في خدمتك، شكراً لسؤالك!", "شكرا": "عفواً، أنا في الخدمة دائماً!" },
    en: { "hello": "Hello! How can I help you?", "how are you": "I'm doing great, thank you!", "thanks": "You're welcome!" }
};

let currentLang = "ar";
let conversation = [];
let isProcessing = false;

const CONFIG = {
    SUGGESTIONS_AR: ["ما هي تخصصات الجامعة؟", "ما هي المصروفات؟", "ما هو رقم التواصل؟"],
    SUGGESTIONS_EN: ["What are the specializations?", "What are the fees?", "What is the contact number?"]
};

// --- 2. دوال التنقل الأصلية ---
function showSectionDetails(contentId) {
    const targetBox = document.getElementById(contentId);
    const isAlreadyOpen = targetBox.style.display === "block";
    targetBox.closest('.info').querySelectorAll('.details-box').forEach(box => box.style.display = "none");
    if (!isAlreadyOpen) targetBox.style.display = "block";
}

function showYearTable(departmentPrefix, yearKey, buttonElement) {
    const targetSection = document.getElementById(`${departmentPrefix}-subjects`);
    targetSection.querySelectorAll('.year-content').forEach(content => content.style.display = "none");
    targetSection.querySelectorAll('.year-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`${departmentPrefix}-${yearKey}`).style.display = "block";
    buttonElement.classList.add('active');
}

function closeDetails(pageId) {
    const page = document.getElementById(pageId);
    page.querySelectorAll('.details-box').forEach(box => box.style.display = "none");
    page.querySelectorAll('.year-content').forEach(content => content.style.display = "none");
    page.querySelectorAll('.year-btn').forEach(btn => btn.classList.remove('active'));
}

function openPage(id) {
    document.getElementById("home").style.display = "none";
    document.querySelectorAll(".page").forEach(page => page.style.display = "none");
    document.getElementById(id).style.display = "block";
    if (id === 'faqs' && document.getElementById("chatMessages").children.length === 0) initChat();
}

function back(open, current) {
    document.getElementById(current).style.display = "none";
    if (open === "home") { document.getElementById("home").style.display = "flex"; }
    else { document.getElementById(open).style.display = "block"; }
}

// --- 3. منطق الشات بوت الذكي ---
function initChat() {
    const messagesContainer = document.getElementById("chatMessages");
    messagesContainer.innerHTML = "";
    const welcomeMsg = currentLang === "ar" ? "👋 مرحباً! كيف يمكنني مساعدتك اليوم؟" : "👋 Welcome! How can I help you today?";
    addChatBubble(welcomeMsg, "bot");
    renderChips();
}

function renderChips() {
    const chipsContainer = document.getElementById("suggestionsBox");
    chipsContainer.innerHTML = "";
    const list = currentLang === "ar" ? CONFIG.SUGGESTIONS_AR : CONFIG.SUGGESTIONS_EN;
    list.forEach(txt => {
        const chip = document.createElement("div");
        chip.className = "suggest-chip";
        chip.innerText = txt;
        chip.onclick = () => { document.getElementById("chatInput").value = txt; sendChatMessage(); };
        chipsContainer.appendChild(chip);
    });
}

function addChatBubble(text, sender, isHTML = true) {
    const messagesContainer = document.getElementById("chatMessages");
    const row = document.createElement("div");
    row.className = `msg-row ${sender}`;
    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    if (isHTML) bubble.innerHTML = text; else bubble.innerText = text;
    row.appendChild(bubble);
    messagesContainer.appendChild(row);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return bubble;
}

function getBotResponse(prompt) {
    const p = prompt.toLowerCase();
    // البحث في الردود العامة
    const talk = smallTalk[currentLang];
    for (let key in talk) { if (p.includes(key)) return talk[key]; }
    // البحث في قاعدة البيانات
    const pairs = localData.trim().split(/\n\s*\n/);
    for (const pair of pairs) {
        const q = pair.match(/Q:\s*(.*)/), a = pair.match(/A:\s*([\s\S]*)/);
        if (q && a && p.includes(q[1].toLowerCase().split(' ')[0])) return a[1].trim();
    }
    return null; // سيتم التعامل معها في sendChatMessage
}

async function sendChatMessage() {
    if (isProcessing) return;
    const inputEl = document.getElementById("chatInput");
    const prompt = inputEl.value.trim();
    if (!prompt) return;

    addChatBubble(prompt, "user", false);
    inputEl.value = "";
    
    // إضافة فقاعة التحميل
    const loadingBubble = addChatBubble("...", "bot", true);
    isProcessing = true;

    setTimeout(() => {
        // 1. محاولة الحصول على إجابة
        const reply = getBotResponse(prompt);
        
        if (reply) {
            loadingBubble.innerHTML = reply;
        } else {
            // إذا لم يجد إجابة، يكتب رسالة اعتذار بدلاً من الاختفاء
            loadingBubble.innerHTML = currentLang === "ar" 
                ? "عذراً، لم أفهم سؤالك. هل يمكنك إعادة الصياغة؟" 
                : "Sorry, I didn't understand. Could you rephrase?";
        }
        isProcessing = false;
    }, 500);
}

function toggleLang() {
    currentLang = currentLang === "ar" ? "en" : "ar";
    document.documentElement.lang = currentLang;
    document.body.dir = currentLang === "ar" ? "rtl" : "ltr";
    initChat(); // تحديث الرسائل عند تغيير اللغة
}