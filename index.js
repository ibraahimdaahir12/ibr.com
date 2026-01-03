const themes = {
    light: {
        name: 'light',
        body: { background: '#ffffff', color: '#0f172a' },
        nav: { background: 'rgba(255, 255, 255, 0.7)', color: '#0f172a', border: 'rgba(0, 0, 0, 0.05)' },
        card: { background: 'rgba(255, 255, 255, 0.6)', color: '#1e293b', shadow: '0 20px 50px rgba(0,0,0,0.04)' },
        footer: { background: '#f8fafc', color: '#64748b' },
        accent: { primary: 'linear-gradient(135deg, #06b6d4, #3b82f6)', secondary: 'linear-gradient(135deg, #8b5cf6, #d946ef)', cyan: '#06b6d4', purple: '#8b5cf6' },
        text: { primary: '#0f172a', secondary: '#475569', muted: '#94a3b8' }
    },
    dark: {
        name: 'dark',
        body: { background: '#030712', color: '#f8fafc' },
        nav: { background: 'rgba(3, 7, 18, 0.7)', color: '#f8fafc', border: 'rgba(255, 255, 255, 0.05)' },
        card: { background: 'rgba(17, 24, 39, 0.6)', color: '#f1f5f9', shadow: '0 25px 60px rgba(0,0,0,0.4)' },
        footer: { background: '#020617', color: '#94a3b8' },
        accent: { primary: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', secondary: 'linear-gradient(135deg, #ec4899, #f59e0b)', cyan: '#06b6d4', purple: '#8b5cf6' },
        text: { primary: '#f8fafc', secondary: '#cbd5e1', muted: '#64748b' }
    }
};

let currentTheme = localStorage.getItem('theme') || 'dark';

function applyTheme(themeName) {
    currentTheme = themeName;
    const theme = themes[themeName];
    document.body.style.background = theme.body.background;
    document.body.style.color = theme.body.color;

    if (window.nav) {
        window.nav.style.background = theme.nav.background;
        window.nav.style.borderBottom = `1px solid ${theme.nav.border}`;
    }

    if (window.footer) {
        window.footer.style.background = theme.footer.background;
        window.footer.style.color = theme.footer.color;
    }

    if (window.themeToggle) {
        window.themeToggle.innerHTML = themeName === 'light' ? '🌙 Light Mode' : '☀️ Dark Mode';
        window.themeToggle.style.background = themeName === 'light' ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)';
        if (themeName === 'light') window.themeToggle.style.color = '#0f172a';
        else window.themeToggle.style.color = '#f8fafc';
    }

    const dots = document.getElementById('bgDots');
    if (dots) {
        dots.style.backgroundImage = `radial-gradient(${themeName === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.03)'} 1.5px, transparent 1.5px)`;
    }

    localStorage.setItem('theme', themeName);
}

function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
    showPage(window.currentPage || 'home');
}

function showPage(pageName) {
    window.currentPage = pageName;
    const main = document.getElementById('mainContent');
    main.innerHTML = '';

    if (pageName === 'home') showHome();
    else if (pageName === 'assignments') showAssignments();
    else if (pageName === 'about') showAbout();
    else if (pageName === 'contact') showContact();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// GLOBAL STYLES & ANIMATIONS
// ============================================
function setupStyles() {
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
        }
        @keyframes blink { 50% { opacity: 0; } }
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-8px); }
            75% { transform: translateX(8px); }
        }
        .fade-in-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .shake { animation: shake 0.4s ease-in-out; }
        
        #menuBtn { 
            display: flex !important; 
            align-items: center; 
            justify-content: center; 
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            border: 1px solid rgba(6, 182, 212, 0.2) !important;
        }
        #menuBtn:hover {
            background: rgba(6, 182, 212, 0.2) !important;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(6, 182, 212, 0.15);
        }
        
        .desktop-nav { display: flex !important; gap: 5px; align-items: center; }
        
        @media (max-width: 768px) {
            .desktop-nav { display: none !important; }
        }

        /* Mobile Menu Links Styling */
        #mobileMenu a {
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }
        #mobileMenu a:hover {
            background: rgba(6, 182, 212, 0.1) !important;
            padding-left: 25px !important;
            color: #06b6d4 !important;
        }
        
        body { overflow-x: hidden; font-family: 'Outfit', sans-serif; }
        
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(100, 116, 139, 0.2); border-radius: 20px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(100, 116, 139, 0.4); }
    `;
    document.head.appendChild(style);
}
setupStyles();

// ============================================
// PAGE RENDERERS (HIGH-END DESIGN)
// ============================================

function showHome() {
    const theme = themes[currentTheme];
    const main = document.getElementById('mainContent');

    const container = document.createElement('div');
    container.className = 'fade-in-up';
    container.style.cssText = 'min-height: 80vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 20px;';

    const jobTitle = document.createElement('div');
    jobTitle.textContent = 'MODERN JAVASCRIPT DEVELOPER';
    jobTitle.style.cssText = `color: #06b6d4; font-weight: 800; letter-spacing: 4px; font-size: 13px; margin-bottom: 20px; text-transform: uppercase;`;

    const h1 = document.createElement('h1');
    h1.style.cssText = `font-size: clamp(40px, 10vw, 90px); font-weight: 900; letter-spacing: -2px; line-height: 0.95; margin-bottom: 30px; color: ${theme.text.primary};`;

    const txt1 = "Hello, I'm ";
    const txt2 = "Ibraahim";
    let i = 0, j = 0;
    function type() {
        if (i < txt1.length) { h1.innerHTML = txt1.substring(0, i + 1) + '<span style="color:#06b6d4; animation:blink 1s infinite">|</span>'; i++; setTimeout(type, 50); }
        else if (j < txt2.length) { h1.innerHTML = txt1 + `<span style="background: linear-gradient(135deg, #06b6d4, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${txt2.substring(0, j + 1)}</span>` + '<span style="color:#06b6d4; animation:blink 1s infinite">|</span>'; j++; setTimeout(type, 80); }
        else { h1.innerHTML = txt1 + `<span style="background: linear-gradient(135deg, #06b6d4, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${txt2}</span>`; }
    }
    setTimeout(type, 300);

    const sub = document.createElement('p');
    sub.textContent = 'Ku soo dhawaada boggayga rasmiga ah, halkaas oo aan ku soo bandhigo cilmiga iyo hal-abuurka aan u leeyahay horumarinta tignoolajiyada casriga ah.';
    sub.style.cssText = `color: ${theme.text.secondary}; font-size: clamp(16px, 2vw, 20px); max-width: 600px; line-height: 1.6; margin-bottom: 50px;`;

    const btnGroup = document.createElement('div');
    btnGroup.style.cssText = 'display: flex; gap: 20px; flex-wrap: wrap; justify-content: center;';

    // Primary Button: Explore Projects
    const b1 = document.createElement('button');
    b1.innerHTML = 'Explore Projects <span style="margin-left: 8px;">→</span>';
    b1.style.cssText = `
        background: linear-gradient(135deg, #06b6d4, #3b82f6); 
        color: white; 
        border: none; 
        padding: 18px 36px; 
        border-radius: 14px; 
        font-weight: 700; 
        font-size: 16px;
        cursor: pointer; 
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
        box-shadow: 0 10px 25px rgba(6, 182, 212, 0.3);
    `;
    b1.onmouseover = function () {
        this.style.transform = 'translateY(-3px) scale(1.03)';
        this.style.boxShadow = '0 15px 35px rgba(6, 182, 212, 0.4)';
    };
    b1.onmouseout = function () {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 10px 25px rgba(6, 182, 212, 0.3)';
    };
    b1.onclick = () => showPage('assignments');

    // Secondary Button: Get In Touch
    const b2 = document.createElement('button');
    b2.textContent = 'Get In Touch';
    b2.style.cssText = `
        background: ${theme.name === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)'}; 
        color: ${theme.text.primary}; 
        border: 1px solid ${theme.nav.border}; 
        padding: 18px 36px; 
        border-radius: 14px; 
        font-weight: 700; 
        font-size: 16px;
        cursor: pointer; 
        transition: all 0.3s; 
        backdrop-filter: blur(10px);
    `;
    b2.onmouseover = function () {
        this.style.background = theme.name === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';
        this.style.borderColor = '#06b6d4';
        this.style.transform = 'translateY(-3px)';
    };
    b2.onmouseout = function () {
        this.style.background = theme.name === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)';
        this.style.borderColor = theme.nav.border;
        this.style.transform = 'translateY(0)';
    };
    b2.onclick = () => showPage('contact');

    btnGroup.appendChild(b1);
    btnGroup.appendChild(b2);
    container.appendChild(jobTitle);
    container.appendChild(h1);
    container.appendChild(sub);
    container.appendChild(btnGroup);
    main.appendChild(container);
}

function showAbout() {
    const theme = themes[currentTheme];
    const main = document.getElementById('mainContent');
    const page = document.createElement('div');
    page.className = 'fade-in-up';
    page.style.cssText = 'max-width: 1100px; margin: 40px auto; padding: 0 20px;';

    const header = document.createElement('div');
    header.style.cssText = `background: ${theme.card.background}; backdrop-filter: blur(20px); border-radius: 32px; padding: 60px; border: 1px solid ${theme.nav.border}; display: flex; align-items: center; gap: 40px; margin-bottom: 40px; flex-wrap: wrap; justify-content: flex-start;`;

    // Enhanced Profile Image Container with Gradient Ring
    const imgWrapper = document.createElement('div');
    imgWrapper.style.cssText = `
        width: 210px; height: 210px; 
        border-radius: 50%; 
        padding: 5px; 
        background: linear-gradient(135deg, #06b6d4, #8b5cf6); 
        box-shadow: 0 0 40px rgba(6, 182, 212, 0.4); 
        display: flex; align-items: center; justify-content: center;
        animation: float 6s ease-in-out infinite;
        position: relative;
    `;

    const imgInner = document.createElement('div');
    imgInner.style.cssText = 'width: 100%; height: 100%; border-radius: 50%; overflow: hidden; border: 4px solid #030712;';

    const img = document.createElement('img');
    img.src = 'pro.jpg';
    img.style.cssText = 'width: 100%; height: 100%; object-fit: cover; object-position: center 15%;';

    imgInner.appendChild(img);
    imgWrapper.appendChild(imgInner);

    const info = document.createElement('div');
    info.style.cssText = 'flex: 1; min-width: 300px;';
    info.innerHTML = `
        <h2 style="font-size: 36px; font-weight: 800; margin-bottom: 10px; color: ${theme.text.primary};">Ibraahim Daahir</h2>
        <p style="color: #06b6d4; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; font-size: 14px; margin-bottom: 20px;">Network Security Student & Dev</p>
        <div style="display: flex; gap: 15px; flex-wrap: wrap;">
            <span style="background: rgba(255,255,255,0.05); padding: 8px 16px; border-radius: 50px; font-size: 13px; border: 1px solid rgba(255,255,255,0.1);">🏫 Uni: Jamhuriya University</span>
            <span style="background: rgba(255,255,255,0.05); padding: 8px 16px; border-radius: 50px; font-size: 13px; border: 1px solid rgba(255,255,255,0.1);">📝 ID: C6240166</span>
            <span style="background: rgba(255,255,255,0.05); padding: 8px 16px; border-radius: 50px; font-size: 13px; border: 1px solid rgba(255,255,255,0.1);">🎓 Class: CN242</span>
        </div>
    `;

    header.appendChild(imgWrapper);
    header.appendChild(info);
    page.appendChild(header);

    const grid = document.createElement('div');
    grid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px;';

    const cardStyle = `background: ${theme.card.background}; backdrop-filter: blur(20px); border-radius: 24px; padding: 40px; border: 1px solid ${theme.nav.border};`;

    const contact = document.createElement('div');
    contact.style.cssText = cardStyle;
    contact.innerHTML = `<h3 style="margin-bottom: 25px; font-size: 22px; color: ${theme.text.primary};">Contact</h3>
        <div style="display: flex; flex-direction: column; gap: 20px;">
            <div style="display: flex; align-items: center; gap: 15px;"><span style="font-size: 24px;">✉️</span> <span style="color: ${theme.text.secondary};">${'ibraahimd353@gmail.com'}</span></div>
            <div style="display: flex; align-items: center; gap: 15px;"><span style="font-size: 24px;">📱</span> <span style="color: ${theme.text.secondary};">+252 611 131420</span></div>
            <div style="display: flex; align-items: center; gap: 15px;"><span style="font-size: 24px;">💻</span> <span style="color: ${theme.text.secondary};">github.com/ibraahim</span></div>
            <div style="display: flex; align-items: center; gap: 15px;"><span style="font-size: 24px;">🔗</span> <a href="https://linkedin.com/in/ibraahim-daahir-67b5b23a3" target="_blank" style="color: ${theme.text.secondary}; text-decoration: none;">linkedin.com/in/ibraahim-daahir</a></div>
        </div>`;

    const skills = document.createElement('div');
    skills.style.cssText = cardStyle;
    skills.innerHTML = `<h3 style="margin-bottom: 25px; font-size: 22px; color: ${theme.text.primary};">Skills</h3>`;
    const skillList = [
        { n: 'JavaScript', l: 98, c: '#F7DF1E' },
        { n: 'Networking', l: 95, c: '#06b6d4' },
        { n: 'CyberSecurity', l: 90, c: '#8b5cf6' }
    ];
    skillList.forEach(s => {
        skills.innerHTML += `
            <div style="margin-bottom: 15px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px; font-size: 13px; font-weight: 600;"><span>${s.n}</span><span>${s.l}%</span></div>
                <div style="height: 6px; background: rgba(0,0,0,0.1); border-radius: 10px; overflow: hidden;">
                    <div style="width: ${s.l}%; height: 100%; background: ${s.c}; border-radius: 10px;"></div>
                </div>
            </div>`;
    });

    grid.appendChild(contact);
    grid.appendChild(skills);
    page.appendChild(grid);

    // New Professional Summary & Education Section
    const secondGrid = document.createElement('div');
    secondGrid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; margin-top: 30px;';

    const bio = document.createElement('div');
    bio.style.cssText = cardStyle;
    bio.innerHTML = `
        <h3 style="margin-bottom: 25px; font-size: 22px; color: ${theme.text.primary};">Bio Summary</h3>
        <p style="color: ${theme.text.secondary}; line-height: 1.8; font-size: 15px;">
            Waxaan ahay arday bartay cilmiga <b>Network Security</b>, aadna u xiiseeya horumarinta tignoolajiyada (Software Development). 
            Hadafkaygu waa inaan isku xiro amniga marinnada (Networks) iyo dhismaha barnaamijyada casriga ah si aan u abuuro xalal aamin ah oo tayadeedu sarreyso.
        </p>
    `;

    const education = document.createElement('div');
    education.style.cssText = cardStyle;
    education.innerHTML = `
        <h3 style="margin-bottom: 25px; font-size: 22px; color: ${theme.text.primary};">Education</h3>
        <div style="display: flex; flex-direction: column; gap: 15px;">
            <div>
                <div style="color: #06b6d4; font-weight: 700; font-size: 14px;">2024 - Present</div>
                <div style="color: ${theme.text.primary}; font-weight: 600;">Faculty of Computer and IT</div>
                <div style="color: ${theme.text.secondary}; font-size: 13px;">Jamhuriya University of Science & Technology</div>
            </div>
            <div style="padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.05);">
                <div style="color: #06b6d4; font-weight: 700; font-size: 14px;">Department</div>
                <div style="color: ${theme.text.primary}; font-weight: 600;">Networking and Security</div>
                <div style="color: ${theme.text.secondary}; font-size: 13px;">Focusing on advanced network infrastructure and digital defense.</div>
            </div>
        </div>
    `;

    secondGrid.appendChild(bio);
    secondGrid.appendChild(education);
    page.appendChild(secondGrid);
    main.appendChild(page);
}

function showContact() {
    const theme = themes[currentTheme];
    const main = document.getElementById('mainContent');
    const container = document.createElement('div');
    container.className = 'fade-in-up';
    container.style.cssText = `max-width: 600px; margin: 40px auto; padding: clamp(30px, 8vw, 60px); background: ${theme.card.background}; backdrop-filter: blur(30px); border-radius: 32px; border: 1px solid ${theme.nav.border}; box-shadow: ${theme.card.shadow}; text-align: center; width: calc(100% - 40px); box-sizing: border-box; transition: all 0.3s;`;

    container.innerHTML = `
        <h2 style="font-size: 32px; font-weight: 800; margin-bottom: 10px; color: ${theme.text.primary};">Let's Connect</h2>
        <p style="color: ${theme.text.secondary}; margin-bottom: 40px;">Send a message for collaborations or inquiries.</p>
        <form id="contactForm" style="display: flex; flex-direction: column; gap: 20px; text-align: left;">
            <div id="errorMsg" style="color: #ff4b2b; font-size: 14px; display: none; padding: 10px; border-radius: 8px; background: rgba(255, 75, 43, 0.1); margin-bottom: 10px; font-weight: 600;"></div>
            <input type="text" id="cName" placeholder="Your Name" style="width: 100%; padding: 16px 20px; border-radius: 12px; background: rgba(0,0,0,0.03); border: 1px solid ${theme.nav.border}; color: ${theme.text.primary}; outline: none; transition: 0.3s;">
            <input type="email" id="cEmail" placeholder="Email Address" style="width: 100%; padding: 16px 20px; border-radius: 12px; background: rgba(0,0,0,0.03); border: 1px solid ${theme.nav.border}; color: ${theme.text.primary}; outline: none; transition: 0.3s;">
            <textarea id="cMsg" placeholder="Your Message" style="width: 100%; padding: 16px 20px; border-radius: 12px; background: rgba(0,0,0,0.03); border: 1px solid ${theme.nav.border}; color: ${theme.text.primary}; outline: none; height: 150px; resize: none; transition: 0.3s;"></textarea>
            <button type="submit" style="background: linear-gradient(135deg, #06b6d4, #8b5cf6); color: white; border: none; padding: 18px; border-radius: 12px; font-weight: 700; cursor: pointer; transition: 0.3s; box-shadow: 0 10px 20px rgba(6, 182, 212, 0.2);">Send Message 🚀</button>
        </form>
    `;

    main.appendChild(container);

    const form = document.getElementById('contactForm');
    form.onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById('cName');
        const email = document.getElementById('cEmail');
        const msg = document.getElementById('cMsg');
        const err = document.getElementById('errorMsg');

        // Validation Rules
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let errorMessage = "";

        if (name.value.trim().length < 3) errorMessage = "Fadlan geli magac sax ah (ugu yaraan 3 xaraf).";
        else if (!emailRegex.test(email.value.trim())) errorMessage = "Fadlan geli iimayl (email) sax ah.";
        else if (msg.value.trim().length < 10) errorMessage = "Fadlan fariintaadu ha ka badnaato 10 xaraf.";

        if (errorMessage) {
            err.textContent = errorMessage;
            err.style.display = 'block';
            container.classList.add('shake');
            setTimeout(() => container.classList.remove('shake'), 400);

            // Highlight empty fields
            [name, email, msg].forEach(field => {
                if (field.value.trim() === "") field.style.borderColor = "#ff4b2b";
                else field.style.borderColor = theme.nav.border;
            });
        } else {
            err.style.display = 'none';
            const mailtoLink = `mailto:ibraahimd353@gmail.com?subject=Contact from ${name.value}&body=Name: ${name.value}%0D%0AEmail: ${email.value}%0D%0AMessage: ${msg.value}`;
            window.location.href = mailtoLink;
            alert("Mahadsanid! Fariintaada si guul leh ayaa loo diray.");
        }
    };
}

function showAssignments() {
    const theme = themes[currentTheme];
    const main = document.getElementById('mainContent');
    const page = document.createElement('div');
    page.className = 'fade-in-up max-width-wrapper';
    page.style.cssText = 'margin: 40px auto; padding-bottom: 60px;';

    const header = document.createElement('div');
    header.style.cssText = `background: ${theme.card.background}; backdrop-filter: blur(20px); padding: 40px; border-radius: 24px; border: 1px solid ${theme.nav.border}; margin-bottom: 40px;`;
    header.innerHTML = `<h2 style="font-size: 28px; font-weight: 800; color: ${theme.text.primary}; margin-bottom: 25px;">Code Collection</h2>`;

    const tabs = document.createElement('div');
    tabs.style.cssText = 'display: flex; gap: 15px; flex-wrap: wrap; margin-bottom: 20px;';

    const contentArea = document.createElement('div');
    contentArea.id = 'chapterContentArea';
    contentArea.style.cssText = 'min-height: 200px;';

    const chapters = [
        { id: 'ch7', name: 'CH7: Objects', color: '#06b6d4' },
        { id: 'ch8', name: 'CH8: DOM', color: '#8b5cf6' },
        { id: 'ch9', name: 'CH9: Events', color: '#ec4899' }
    ];

    chapters.forEach((ch, i) => {
        const btn = document.createElement('button');
        btn.textContent = ch.name;
        btn.style.cssText = `padding: 12px 28px; border-radius: 14px; border: 1px solid ${theme.nav.border}; background: rgba(255,255,255,0.03); color: ${theme.text.secondary}; font-weight: 700; cursor: pointer; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); backdrop-filter: blur(10px);`;

        btn.onmouseover = function () { if (!this.classList.contains('active')) this.style.background = 'rgba(255,255,255,0.1)'; };
        btn.onmouseout = function () { if (!this.classList.contains('active')) this.style.background = 'rgba(255,255,255,0.03)'; };

        btn.onclick = function () {
            tabs.querySelectorAll('button').forEach(b => {
                b.style.background = 'rgba(255,255,255,0.03)';
                b.style.color = theme.text.secondary;
                b.style.borderColor = theme.nav.border;
                b.style.boxShadow = 'none';
                b.classList.remove('active');
            });
            this.style.background = ch.color;
            this.style.color = 'white';
            this.style.borderColor = 'transparent';
            this.style.boxShadow = `0 10px 20px ${ch.color}33`;
            this.classList.add('active');

            // Toggle Content
            document.querySelectorAll('.chapter-content').forEach(c => c.style.display = 'none');
            const target = document.getElementById(ch.id + 'Content');
            if (target) {
                target.style.display = 'grid';
                target.style.animation = 'fadeInUp 0.5s ease forwards';
            }
        };
        tabs.appendChild(btn);
    });

    const downloadBtnContainer = document.createElement('div');
    downloadBtnContainer.id = 'downloadBtnContainer';
    downloadBtnContainer.style.cssText = 'display: flex; justify-content: flex-end; margin-bottom: 20px;';
    header.appendChild(downloadBtnContainer);

    header.appendChild(tabs);
    page.appendChild(header);

    // Create Chapter Contents
    createChapter7Examples(contentArea);
    createChapter8Examples(contentArea);
    createChapter9Examples(contentArea);

    page.appendChild(contentArea);
    main.appendChild(page);
    // Default Select
    setTimeout(() => tabs.querySelector('button').click(), 100);
}

function downloadCode(filename, code) {
    const blob = new Blob([code], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ============================================
// CHAPTER 7: OBJECTS EXAMPLES
// ============================================
function createChapter7Examples(container) {
    const div = document.createElement('div');
    div.id = 'ch7Content';
    div.className = 'chapter-content';
    div.style.cssText = 'display: none; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 25px;';

    const examples = [
        { id: 1, title: 'Object Creation', desc: 'Creating a person object.', code: 'const person = { name: "Ibraahim", age: 22 };', output: '{ name: "Ibraahim", age: 22 }' },
        { id: 2, title: 'Property Access', desc: 'Using dot notation.', code: 'const person = { name: "Ibraahim" }; console.log(person.name);', output: '"Ibraahim"' },
        { id: 3, title: 'Object Methods', desc: 'Functions inside objects.', code: 'const user = { greet: () => "Hello!" }; console.log(user.greet());', output: '"Hello!"' },
        { id: 4, title: 'Nested Objects', desc: 'Objects within objects.', code: 'const user = { profile: { id: 101 } };', output: '{ profile: { id: 101 } }' },
        { id: 5, title: 'JSON Stringify', desc: 'Convert object to string.', code: 'const str = JSON.stringify({ id: 1 });', output: '\'{"id":1}\'' },
        { id: 6, title: 'JSON Parse', desc: 'Convert string to object.', code: 'const obj = JSON.parse(\'{"id":1}\');', output: '{ id: 1 }' },
        { id: 7, title: 'Delete Property', desc: 'Removing a property.', code: 'delete person.age;', output: 'true (Property Removed)' },
        { id: 8, title: 'Check Property', desc: 'Using the "in" operator.', code: '"name" in person;', output: 'true' },
        { id: 9, title: 'Object Keys', desc: 'Get all property names.', code: 'Object.keys(person);', output: '["name", "age"]' }
    ];

    const dlBtn = createDownloadBtn('ch7_objects.js', examples);
    div.appendChild(dlBtn);

    renderExamples(div, examples, '#06b6d4');
    container.appendChild(div);
}

// ============================================
// CHAPTER 8: DOM EXAMPLES
// ============================================
function createChapter8Examples(container) {
    const div = document.createElement('div');
    div.id = 'ch8Content';
    div.className = 'chapter-content';
    div.style.cssText = 'display: none; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 25px;';

    const examples = [
        { id: 1, title: 'Get Element', desc: 'Select element by ID.', code: 'document.getElementById("myApp");', output: '<div id="myApp">...</div>' },
        { id: 2, title: 'Query Selector', desc: 'Select using CSS selectors.', code: 'document.querySelector(".card");', output: '<div class="card">...</div>' },
        { id: 3, title: 'Change Text', desc: 'Updating textContent.', code: 'element.textContent = "Updated!";', output: '"Updated!"' },
        { id: 4, title: 'Update HTML', desc: 'Updating innerHTML.', code: 'element.innerHTML = "<b>Bold</b>";', output: '"<b>Bold</b>"' },
        { id: 5, title: 'Style Change', desc: 'Modifying inline styles.', code: 'element.style.color = "blue";', output: '"blue"' },
        { id: 6, title: 'Create Element', desc: 'Dynamically creating tags.', code: 'document.createElement("div");', output: 'HTMLDivElement' },
        { id: 7, title: 'Append Child', desc: 'Adding child to parent.', code: 'parent.appendChild(child);', output: 'Child added to DOM' },
        { id: 8, title: 'Class List', desc: 'Adding/Removing classes.', code: 'element.classList.add("active");', output: '["active"]' },
        { id: 9, title: 'Remove Element', desc: 'Deleting an element.', code: 'element.remove();', output: 'Element Removed' }
    ];

    const dlBtn = createDownloadBtn('ch8_dom.js', examples);
    div.appendChild(dlBtn);

    renderExamples(div, examples, '#8b5cf6');
    container.appendChild(div);
}

// ============================================
// CHAPTER 9: EVENTS EXAMPLES
// ============================================
function createChapter9Examples(container) {
    const div = document.createElement('div');
    div.id = 'ch9Content';
    div.className = 'chapter-content';
    div.style.cssText = 'display: none; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 25px;';

    const examples = [
        { id: 1, title: 'Click Event', desc: 'Handle mouse clicks.', code: 'btn.onclick = () => alert("Clicked!");', output: 'Alert: "Clicked!"' },
        { id: 2, title: 'Mouse Over', desc: 'Detect hover state.', code: 'btn.onmouseover = () => console.log("Hover");', output: '"Hover" logged' },
        { id: 3, title: 'Input Event', desc: 'Monitor typing.', code: 'input.oninput = (e) => console.log(e.target.value);', output: '"typing..."' },
        { id: 4, title: 'Form Submit', desc: 'Handle submissions.', code: 'form.onsubmit = (e) => e.preventDefault();', output: 'Form Reset' },
        { id: 5, title: 'Key Down', desc: 'Detect key presses.', code: 'window.onkeydown = (e) => console.log(e.key);', output: '"Enter"' },
        { id: 6, title: 'Double Click', desc: 'Handle dblclick events.', code: 'img.ondblclick = () => zoom();', output: 'Zoom effect triggered' },
        { id: 7, title: 'Focus Event', desc: 'Detect field focus.', code: 'input.onfocus = () => highlight();', output: 'Highlighted' },
        { id: 8, title: 'Blur Event', desc: 'Detect loss of focus.', code: 'input.onblur = () => reset();', output: 'Reset' },
        { id: 9, title: 'Change Event', desc: 'Monitor value changes.', code: 'select.onchange = () => update();', output: 'Selection Updated' }
    ];

    const dlBtn = createDownloadBtn('ch9_events.js', examples);
    div.appendChild(dlBtn);

    renderExamples(div, examples, '#ec4899');
    container.appendChild(div);
}

function createDownloadBtn(filename, examples) {
    const theme = themes[currentTheme];
    const btn = document.createElement('button');
    btn.innerHTML = `📥 Download Full ${filename}`;
    btn.style.cssText = `grid-column: 1 / -1; padding: 15px; border-radius: 12px; border: 1px dashed ${theme.nav.border}; background: rgba(255,255,255,0.03); color: ${theme.text.primary}; font-weight: 700; cursor: pointer; transition: 0.3s; margin-bottom: 20px;`;

    btn.onmouseover = function () { this.style.background = 'rgba(255,255,255,0.08)'; this.style.borderColor = '#06b6d4'; };
    btn.onmouseout = function () { this.style.background = 'rgba(255,255,255,0.03)'; this.style.borderColor = theme.nav.border; };

    btn.onclick = () => {
        let fullCode = `// ${filename.toUpperCase()} Examples\n\n`;
        examples.forEach(ex => {
            fullCode += `// ${ex.title}: ${ex.desc}\n${ex.code}\n\n`;
        });
        downloadCode(filename, fullCode);
    };
    return btn;
}

// ============================================
// UNIVERSAL RENDERER
// ============================================
function renderExamples(container, examples, accentColor) {
    const theme = themes[currentTheme];

    examples.forEach(ex => {
        const card = document.createElement('div');
        card.style.cssText = `background: ${theme.card.background}; border: 1px solid ${theme.nav.border}; padding: 30px; border-radius: 20px; backdrop-filter: blur(10px); display: flex; flex-direction: column; transition: transform 0.3s;`;

        card.onmouseover = function () { this.style.transform = 'translateY(-5px)'; };
        card.onmouseout = function () { this.style.transform = 'translateY(0)'; };

        const title = document.createElement('h4');
        title.textContent = ex.title;
        title.style.cssText = `color: ${theme.text.primary}; margin-bottom: 8px; font-size: 18px; font-weight: 700;`;

        const desc = document.createElement('p');
        desc.textContent = ex.desc;
        desc.style.cssText = `color: ${theme.text.secondary}; font-size: 14px; margin-bottom: 20px;`;

        const codeBox = document.createElement('div');
        codeBox.style.cssText = `background: rgba(0,0,0,0.3); padding: 15px; border-radius: 12px; font-family: 'Consolas', monospace; font-size: 13px; color: ${accentColor}; margin-bottom: 20px; overflow-x: auto; border: 1px solid rgba(255,255,255,0.05);`;
        codeBox.innerHTML = `<code>${ex.code}</code>`;

        const outBox = document.createElement('div');
        outBox.id = `out-${ex.id}-${accentColor}`;
        outBox.style.cssText = 'display: none; padding: 15px; background: rgba(0,0,0,0.4); border-left: 5px solid #ffcc00; border-radius: 8px; margin-bottom: 15px; font-family: monospace; font-size: 13px; color: #fff;';

        const runBtn = document.createElement('button');
        runBtn.textContent = 'Run Example';
        runBtn.style.cssText = `width: 100%; padding: 12px; border-radius: 10px; border: 1px solid ${accentColor}; background: transparent; color: ${accentColor}; font-weight: 700; cursor: pointer; transition: 0.3s;`;

        runBtn.onmouseover = function () { this.style.background = accentColor; this.style.color = 'white'; };
        runBtn.onmouseout = function () { this.style.background = 'transparent'; this.style.color = accentColor; };

        runBtn.onclick = function () {
            outBox.style.display = 'block';
            outBox.innerHTML = `<span style="color: #ffcc00; font-weight: bold;">Output:</span> ${ex.output}`;
            // Scroll to output
            outBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        };

        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(codeBox);
        card.appendChild(outBox);
        card.appendChild(runBtn);
        container.appendChild(card);
    });
}

// ============================================
// INITIALIZATION
// ============================================

document.body.innerHTML = `
    <div id="bgDots" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: -2; pointer-events: none; opacity: 0.6;"></div>
    <div style="position: fixed; top: -10%; right: -10%; width: 60vw; height: 60vw; background: radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%); z-index: -1; pointer-events: none; filter: blur(100px);"></div>
    <nav style="backdrop-filter: blur(20px) saturate(180%); padding: 12px 0; position: fixed; width: 100%; top: 0; z-index: 1000; transition: all 0.4s; border-bottom: 1px solid rgba(255,255,255,0.05);">
        <div style="max-width: 1400px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; padding: 0 40px;">
            <div onclick="showPage('home')" style="cursor: pointer; font-size: 26px; font-weight: 900; background: linear-gradient(135deg, #06b6d4, #3b82f6); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Iвяα★</div>
            
            <div id="navLinks" class="desktop-nav" style="display: flex; gap: 5px; align-items: center;"></div>
            
            <div style="display: flex; gap: 10px; align-items: center;">
                <!-- Mobile Menu Button -->
                <button id="menuBtn" onclick="toggleMobileMenu()" style="display: none; padding: 0 15px; height: 42px; border-radius: 12px; border: none; background: rgba(6, 182, 212, 0.1); color: #06b6d4; cursor: pointer; font-size: 14px; font-weight: 700; align-items: center; gap: 8px;">☰ Menu</button>
            </div>
        </div>
        
        <!-- Mobile Dropdown (Floating Card) -->
        <div id="mobileMenu" style="display: none; flex-direction: column; padding: 12px; gap: 5px; backdrop-filter: blur(40px) saturate(200%); border: 1px solid rgba(255,255,255,0.08); position: absolute; right: 40px; top: 75px; width: 220px; border-radius: 20px; box-shadow: 0 20px 50px rgba(0,0,0,0.4); background: rgba(15, 23, 42, 0.8); z-index: 1001;"></div>
    </nav>
    <main id="mainContent" style="margin-top: 80px; flex: 1;"></main>
    <footer id="footer" style="padding: 60px 40px; border-top: 1px solid rgba(255,255,255,0.05); text-align: center;">
        <div style="max-width: 1200px; margin: 0 auto;">
            <h3 style="font-size: 24px; font-weight: 900; background: linear-gradient(135deg, #06b6d4, #3b82f6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 20px;">Iвяα★</h3>
            <p style="opacity: 0.6; margin-bottom: 30px;">© 2025 Ibraahim Daahir Muuse. All rights reserved.</p>
        </div>
    </footer>
`;

window.nav = document.querySelector('nav');
window.themeToggle = document.getElementById('themeToggle');
window.footer = document.getElementById('footer');

// Build Nav Links
const navItems = ['Home', 'Assignments', 'About', 'Contact'];
navItems.forEach(item => {
    // Desktop Link
    const a = document.createElement('a');
    a.textContent = item;
    a.style.cssText = 'text-decoration: none; font-size: 14px; font-weight: 600; padding: 10px 18px; border-radius: 12px; transition: 0.3s; cursor: pointer; color: inherit;';
    a.onclick = () => showPage(item.toLowerCase());
    document.getElementById('navLinks').appendChild(a);

    // Mobile Link
    const ma = document.createElement('a');
    ma.textContent = item;
    ma.style.cssText = 'text-decoration: none; font-size: 15px; font-weight: 600; padding: 12px 16px; border-radius: 12px; cursor: pointer; color: inherit; transition: 0.3s; display: flex; align-items: center; justify-content: space-between;';
    ma.innerHTML = `${item} <span style="opacity: 0.3; font-size: 11px;">→</span>`;
    ma.onclick = () => { showPage(item.toLowerCase()); };
    document.getElementById('mobileMenu').appendChild(ma);
});

// Add Theme Toggle to Menu
const themeItem = document.createElement('div');
themeItem.style.cssText = 'margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: center;';
themeItem.innerHTML = `<button id="themeToggle" onclick="toggleTheme()" style="width: 100%; height: 42px; border-radius: 10px; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; gap: 10px; transition: 0.3s; color: white;">Dark Mode</button>`;
document.getElementById('mobileMenu').appendChild(themeItem);

window.themeToggle = document.getElementById('themeToggle');

function toggleMobileMenu() {
    const mm = document.getElementById('mobileMenu');
    const btn = document.getElementById('menuBtn');
    if (mm.style.display === 'none') {
        mm.style.display = 'flex';
        btn.innerHTML = '✕ Close';
    } else {
        mm.style.display = 'none';
        btn.innerHTML = '☰ Menu';
    }
}

applyTheme(currentTheme);
showPage('home');