// 1. Data & Configuration
const OBJECTIVE_TEMPLATES = {
    tech: "Innovative Full Stack Developer with 5+ years of experience in building scalable web applications. Expert in React, Node.js, and Cloud architecture, with a proven track record of improving system performance by 40%.",
    pm: "Strategic Project Manager with a focus on Agile methodologies and cross-functional team leadership. Successfully delivered 20+ high-impact projects on time and 15% under budget.",
    sales: "High-performing Sales Executive with 8 years of experience in B2B markets. Consistently exceeded annual quotas by 20% and specialized in complex contract negotiations.",
    creative: "User-centric UI/UX Designer passionate about crafting intuitive digital experiences. Skilled in Figma, Adobe Suite, and front-end principles with a focus on conversion-driven design.",
    finance: "Detail-oriented Financial Analyst with expertise in data-driven forecasting and risk management. Reduced operational costs by 10% through strategic budget reallocation."
};

const state = {
    template: 'modern',
    sections: {
        header: true,
        summary: true,
        personal: true,
        experience: true,
        projects: true,
        education: true,
        skills: true,
        declaration: false
    },
    styles: {
        themeColor: '#1e293b',
        textColor: '#334155',
        headingColor: '#0f172a',
        headingFont: "'Inter', sans-serif",
        bodyFont: "'Inter', sans-serif",
        borderStyle: 'border-solid-thin'
    },
    data: {
        name: 'ALEX RIVERA',
        title: 'Senior Software Engineer',
        email: 'alex.rivera@example.com',
        phone: '+1 (555) 123-4567',
        linkedin: 'linkedin.com/in/arivera',
        summary: 'Innovative Full Stack Developer with 5+ years of experience in building scalable web applications. Expert in React, Node.js, and Cloud architecture.',
        experience: [{ company: 'TechNova', role: 'Lead Dev', dates: '2020-Present', desc: 'Led a team of 10 to rebuild core API services.' }],
        projects: [{ name: 'OpenSource UI', link: 'github.com/alex/ui', desc: 'A lightweight component library for React.' }],
        education: [{ school: 'Stanford', degree: 'CS Master', year: '2018' }],
        skills: ['JavaScript', 'React', 'Node.js', 'PostgreSQL', 'Docker'],
        declaration: 'I hereby declare that all information provided is true to the best of my knowledge.'
    }
};

// 2. Core Functions
function init() {
    renderUI();
    updatePreview();
}

function renderUI() {
    // Sync checkboxes
    Object.keys(state.sections).forEach(key => {
        const el = document.getElementById(`toggle-${key}`);
        if (el) el.checked = state.sections[key];
    });

    // Render Form Sections based on visibility
    const formContainer = document.getElementById('dynamic-form-sections');
    formContainer.innerHTML = '';

    if (state.sections.experience) formContainer.appendChild(createSectionBlock('Work Experience', 'experience'));
    if (state.sections.projects) formContainer.appendChild(createSectionBlock('Projects', 'projects'));
    if (state.sections.education) formContainer.appendChild(createSectionBlock('Education', 'education'));
    if (state.sections.skills) formContainer.appendChild(createSkillsBlock());
    if (state.sections.declaration) formContainer.appendChild(createDeclarationBlock());
}

function updatePreview() {
    const preview = document.getElementById('resume-preview');
    
    // Apply Styles
    document.documentElement.style.setProperty('--theme-color', state.styles.themeColor);
    document.documentElement.style.setProperty('--text-color', state.styles.textColor);
    document.documentElement.style.setProperty('--heading-color', state.styles.headingColor);
    document.documentElement.style.setProperty('--heading-font', state.styles.headingFont);
    document.documentElement.style.setProperty('--body-font', state.styles.bodyFont);

    preview.className = `resume-page tpl-${state.template}`;
    
    let html = '';

    // Render Header
    if (state.sections.header) {
        html += `<header class="mb-6">
            <h1 class="text-4xl font-black tracking-tighter mb-1">${state.data.name}</h1>
            <p class="text-xl font-medium opacity-80">${state.data.title}</p>
            <div class="flex flex-wrap gap-x-4 gap-y-1 text-sm mt-3 opacity-60">
                <span>${state.data.email}</span>
                <span>${state.data.phone}</span>
                <span>${state.data.linkedin}</span>
            </div>
        </header>`;
    }

    // Render Summary
    if (state.sections.summary) {
        html += `<section class="mb-6">
            <h3 class="section-title ${state.styles.borderStyle}">Professional Summary</h3>
            <p class="text-sm leading-relaxed">${state.data.summary}</p>
        </section>`;
    }

    // Render Experience
    if (state.sections.experience && state.data.experience.length > 0) {
        html += `<section class="mb-6">
            <h3 class="section-title ${state.styles.borderStyle}">Work Experience</h3>
            ${state.data.experience.map(exp => `
                <div class="exp-item mb-4">
                    <div class="flex justify-between font-bold text-sm">
                        <span>${exp.company}</span>
                        <span>${exp.dates}</span>
                    </div>
                    <p class="italic text-xs mb-1 opacity-80">${exp.role}</p>
                    <p class="text-xs leading-relaxed">${exp.desc}</p>
                </div>
            `).join('')}
        </section>`;
    }

    // Render Projects
    if (state.sections.projects && state.data.projects.length > 0) {
        html += `<section class="mb-6">
            <h3 class="section-title ${state.styles.borderStyle}">Key Projects</h3>
            ${state.data.projects.map(proj => `
                <div class="mb-3">
                    <div class="flex justify-between font-bold text-sm">
                        <span>${proj.name}</span>
                        <span class="text-[10px] opacity-50">${proj.link}</span>
                    </div>
                    <p class="text-xs">${proj.desc}</p>
                </div>
            `).join('')}
        </section>`;
    }

    // Render Education
    if (state.sections.education && state.data.education.length > 0) {
        html += `<section class="mb-6">
            <h3 class="section-title ${state.styles.borderStyle}">Education</h3>
            ${state.data.education.map(edu => `
                <div class="flex justify-between text-sm mb-1">
                    <span class="font-bold">${edu.school} — <span class="font-normal italic">${edu.degree}</span></span>
                    <span class="opacity-60">${edu.year}</span>
                </div>
            `).join('')}
        </section>`;
    }

    // Render Skills
    if (state.sections.skills && state.data.skills.length > 0) {
        html += `<section class="mb-6">
            <h3 class="section-title ${state.styles.borderStyle}">Skills</h3>
            <div class="flex flex-wrap gap-2">
                ${state.data.skills.map(s => `<span class="bg-slate-100 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">${s}</span>`).join('')}
            </div>
        </section>`;
    }

    // Render Declaration
    if (state.sections.declaration) {
        html += `<section class="mt-12 pt-6 border-t border-slate-100">
            <h3 class="section-title ${state.styles.borderStyle}">Declaration</h3>
            <p class="text-[10px] italic">${state.data.declaration}</p>
            <div class="mt-8 border-b border-black w-32"></div>
            <p class="text-[10px] mt-1 font-bold">Signature</p>
        </section>`;
    }

    preview.innerHTML = html;
}

// 3. Helper Component Generators (Form)
function createSectionBlock(label, type) {
    const div = document.createElement('div');
    div.className = 'sidebar-section';
    div.innerHTML = `<h2 class="text-lg font-bold mb-4">${label}</h2>`;
    
    state.data[type].forEach((item, idx) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'bg-slate-50 p-4 rounded-xl mb-3 relative';
        itemDiv.innerHTML = `
            <button onclick="removeItem('${type}', ${idx})" class="absolute -top-2 -right-2 w-6 h-6 bg-white shadow rounded-full text-red-500 text-xs flex items-center justify-center border hover:bg-red-50 transition-colors">×</button>
            <div class="space-y-3">
                ${Object.keys(item).map(field => `
                    <input type="text" placeholder="${field}" value="${item[field]}" 
                        oninput="updateData('${type}', ${idx}, '${field}', this.value)"
                        class="form-input text-xs">
                `).join('')}
            </div>
        `;
        div.appendChild(itemDiv);
    });

    const addBtn = document.createElement('button');
    addBtn.className = 'w-full py-2 border-2 border-dashed border-slate-200 rounded-xl text-xs font-bold text-slate-400 hover:border-slate-400 hover:text-slate-600 transition-all';
    addBtn.innerText = `+ Add ${label}`;
    addBtn.onclick = () => addItem(type);
    div.appendChild(addBtn);

    return div;
}

function createSkillsBlock() {
    const div = document.createElement('div');
    div.className = 'sidebar-section';
    div.innerHTML = `
        <h2 class="text-lg font-bold mb-4">Skills</h2>
        <div class="flex flex-wrap gap-2 mb-3" id="skills-list">
            ${state.data.skills.map((s, idx) => `
                <span class="bg-slate-800 text-white px-2 py-1 rounded-md text-[10px] flex items-center gap-2">
                    ${s} <button onclick="removeSkill(${idx})" class="hover:text-red-400">×</button>
                </span>
            `).join('')}
        </div>
        <input type="text" placeholder="Add skill and press Enter" id="skill-input" class="form-input" 
            onkeypress="if(event.key==='Enter'){ addSkill(this.value); this.value=''; }">
    `;
    return div;
}

function createDeclarationBlock() {
    const div = document.createElement('div');
    div.className = 'sidebar-section';
    div.innerHTML = `
        <h2 class="text-lg font-bold mb-4">Declaration</h2>
        <textarea oninput="state.data.declaration = this.value; updatePreview();" class="form-input h-24 text-xs">${state.data.declaration}</textarea>
    `;
    return div;
}

// 4. Global Event Handlers
window.toggleSection = (key) => {
    state.sections[key] = !state.sections[key];
    renderUI();
    updatePreview();
};

window.setTemplate = (tpl) => {
    state.template = tpl;
    document.querySelectorAll('.tpl-btn').forEach(b => b.classList.remove('ring-2', 'ring-slate-400'));
    event.currentTarget.classList.add('ring-2', 'ring-slate-400');
    updatePreview();
};

window.updateStyle = (prop, val) => {
    state.styles[prop] = val;
    updatePreview();
};

window.applyObjective = (val) => {
    if(!val) return;
    state.data.summary = OBJECTIVE_TEMPLATES[val];
    document.getElementById('summary-area').value = state.data.summary;
    updatePreview();
};

window.updateData = (type, idx, field, val) => {
    state.data[type][idx][field] = val;
    updatePreview();
};

window.addItem = (type) => {
    const schemas = {
        experience: { company: '', role: '', dates: '', desc: '' },
        projects: { name: '', link: '', desc: '' },
        education: { school: '', degree: '', year: '' }
    };
    state.data[type].push({...schemas[type]});
    renderUI();
    updatePreview();
};

window.removeItem = (type, idx) => {
    state.data[type].splice(idx, 1);
    renderUI();
    updatePreview();
};

window.addSkill = (val) => {
    if(val && !state.data.skills.includes(val)) {
        state.data.skills.push(val);
        renderUI();
        updatePreview();
    }
};

window.removeSkill = (idx) => {
    state.data.skills.splice(idx, 1);
    renderUI();
    updatePreview();
};

// 5. Initialize
document.addEventListener('DOMContentLoaded', init);
