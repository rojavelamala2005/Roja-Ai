document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('resumeForm');
    const generateBtn = document.getElementById('generateBtn');
    const editBtn = document.getElementById('editBtn');
    const resumePreview = document.getElementById('resumePreview');
    const resumeContent = document.getElementById('resumeContent');

    // Load saved data if exists
    loadData();

    generateBtn.addEventListener('click', generateResume);
    editBtn.addEventListener('click', editResume);

    function generateResume() {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const skills = document.getElementById('skills').value;
        const education = document.getElementById('education').value;
        const experience = document.getElementById('experience').value;
        const hobbies = document.getElementById('hobbies').value;
        const strengths = document.getElementById('strengths').value;
        const weaknesses = document.getElementById('weaknesses').value;
        const template = document.getElementById('template').value;

        // Save data
        const data = { name, email, phone, skills, education, experience, hobbies, strengths, weaknesses, template };
        localStorage.setItem('resumeData', JSON.stringify(data));

        // Generate resume content based on template
        const resumeHTML = generateResumeHTML(template, { name, email, phone, skills, education, experience, hobbies, strengths, weaknesses });

        resumeContent.innerHTML = resumeHTML;
        form.style.display = 'none';
        resumePreview.classList.remove('hidden');
    }

    function editResume() {
        resumePreview.classList.add('hidden');
        form.style.display = 'block';
    }

    function loadData() {
        const data = localStorage.getItem('resumeData');
        if (data) {
            const parsed = JSON.parse(data);
            document.getElementById('name').value = parsed.name || '';
            document.getElementById('email').value = parsed.email || '';
            document.getElementById('phone').value = parsed.phone || '';
            document.getElementById('skills').value = parsed.skills || '';
            document.getElementById('education').value = parsed.education || '';
            document.getElementById('experience').value = parsed.experience || '';
            document.getElementById('hobbies').value = parsed.hobbies || '';
            document.getElementById('strengths').value = parsed.strengths || '';
            document.getElementById('weaknesses').value = parsed.weaknesses || '';
            document.getElementById('template').value = parsed.template || 'classic';
        }
    }

    function generateResumeHTML(template, data) {
        const { name, email, phone, skills, education, experience, hobbies, strengths, weaknesses } = data;
        let html = '';

        if (template === 'classic') {
            html = `
                <div class="resume classic">
                    <header class="resume-header">
                        <h1>${name}</h1>
                        <div class="contact-info">
                            <p>${email} | ${phone}</p>
                        </div>
                    </header>
                    <section class="summary">
                        <h2>Professional Summary</h2>
                        <p>A dedicated professional with strong skills in various areas.</p>
                    </section>
                    <section>
                        <h2>Skills</h2>
                        <p>${skills.replace(/,/g, ' • ')}</p>
                    </section>
                    <section>
                        <h2>Experience</h2>
                        <p>${experience.replace(/\n/g, '<br>')}</p>
                    </section>
                    <section>
                        <h2>Education</h2>
                        <p>${education.replace(/\n/g, '<br>')}</p>
                    </section>
                    <section>
                        <h2>Hobbies</h2>
                        <p>${hobbies}</p>
                    </section>
                    <section>
                        <h2>Strengths</h2>
                        <p>${strengths}</p>
                    </section>
                    <section>
                        <h2>Weaknesses</h2>
                        <p>${weaknesses}</p>
                    </section>
                </div>
            `;
        } else if (template === 'modern') {
            html = `
                <div class="resume modern">
                    <div class="resume-left">
                        <h1>${name}</h1>
                        <div class="contact-info">
                            <p>${email}</p>
                            <p>${phone}</p>
                        </div>
                        <section>
                            <h2>Skills</h2>
                            <ul>${skills.split(',').map(skill => `<li>${skill.trim()}</li>`).join('')}</ul>
                        </section>
                        <section>
                            <h2>Hobbies</h2>
                            <p>${hobbies}</p>
                        </section>
                    </div>
                    <div class="resume-right">
                        <section>
                            <h2>Professional Summary</h2>
                            <p>Experienced professional seeking new opportunities.</p>
                        </section>
                        <section>
                            <h2>Experience</h2>
                            <p>${experience.replace(/\n/g, '<br>')}</p>
                        </section>
                        <section>
                            <h2>Education</h2>
                            <p>${education.replace(/\n/g, '<br>')}</p>
                        </section>
                        <section>
                            <h2>Strengths</h2>
                            <p>${strengths}</p>
                        </section>
                        <section>
                            <h2>Weaknesses</h2>
                            <p>${weaknesses}</p>
                        </section>
                    </div>
                </div>
            `;
        } else if (template === 'creative') {
            html = `
                <div class="resume creative">
                    <h1 class="creative-name">${name}</h1>
                    <div class="creative-contact">
                        <p>${email} | ${phone}</p>
                    </div>
                    <div class="creative-sections">
                        <div class="section">
                            <h2>Skills</h2>
                            <p>${skills.replace(/,/g, ' | ')}</p>
                        </div>
                        <div class="section">
                            <h2>Experience</h2>
                            <p>${experience.replace(/\n/g, '<br>')}</p>
                        </div>
                        <div class="section">
                            <h2>Education</h2>
                            <p>${education.replace(/\n/g, '<br>')}</p>
                        </div>
                        <div class="section">
                            <h2>Hobbies</h2>
                            <p>${hobbies}</p>
                        </div>
                        <div class="section">
                            <h2>Strengths</h2>
                            <p>${strengths}</p>
                        </div>
                        <div class="section">
                            <h2>Weaknesses</h2>
                            <p>${weaknesses}</p>
                        </div>
                    </div>
                </div>
            `;
        }

        return html;
    }
});

registerButton.addEventListener('click', async () => {
  const username = regUsername.value.trim();
  const passphrase = regPassphrase.value.trim();

  if (!username || !passphrase) {
    regStatus.textContent = 'Please enter username and passphrase.';
    return;
  }

  const users = JSON.parse(localStorage.getItem('blockchainUsers') || '{}');
  if (users[username]) {
    regStatus.textContent = 'Username already exists.';
    return;
  }

  // Generate blockchain address (simulated)
  const address = await sha256(`${username}${Date.now()}`);
  users[username] = { passphrase: await sha256(passphrase), address };
  localStorage.setItem('blockchainUsers', JSON.stringify(users));

  currentUser = { username, address }; // Auto-login after registration
  regStatus.textContent = `User registered and logged in. Blockchain address: ${address}`;
  alert('Register successful');
  regUsername.value = '';
  regPassphrase.value = '';
});