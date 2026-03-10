document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------
    // Initialize Navigation
    // ----------------------------
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Sticky Navbar shadow on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
            navbar.style.padding = '10px 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '15px 0';
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
        });
    });

    // Smooth Scroll for Internal Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ----------------------------
    // Scroll Reveal Animation
    // ----------------------------
    const revealElements = document.querySelectorAll('.reveal, .reveal-right');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100; // Trigger distance

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // ----------------------------
    // Dynamic Career Roadmap Logic
    // ----------------------------
    const step1Edu = document.getElementById('step-1-education');
    const step2Career = document.getElementById('step-2-career');
    const step3Roadmap = document.getElementById('step-3-roadmap');

    const stageCards = document.querySelectorAll('.stage-card');
    const careerCards = document.querySelectorAll('.career-card');

    const backToEdu = document.getElementById('back-to-edu');
    const backToCareer = document.getElementById('back-to-career');

    const selectedEduLabel = document.getElementById('selected-edu-label');
    const roadmapEduLabel = document.getElementById('roadmap-edu-label');
    const roadmapCareerLabel = document.getElementById('roadmap-career-label');

    const dynamicTimeline = document.getElementById('dynamic-timeline');
    const saveRoadmapBtn = document.getElementById('save-roadmap-btn');
    const downloadRoadmapBtn = document.getElementById('download-roadmap-btn');

    const roadmapProgress = document.getElementById('roadmap-progress');
    const completedStepsText = document.getElementById('completed-steps-text');

    let currentEdu = '';
    let currentCareer = '';
    let completedSteps = [];

    const eduNames = {
        '10th': '10th Class',
        'inter': 'Intermediate',
        'diploma': 'Diploma',
        'degree': 'Undergraduate'
    };

    const careerNames = {
        'software': 'Software Engineer',
        'data': 'Data Scientist',
        'doctor': 'Doctor',
        'ias': 'IAS Officer',
        'entrepreneur': 'Entrepreneur'
    };

    const generateRoadmapSteps = (edu, career) => {
        const steps = [];

        // 1. Current Stage
        steps.push({
            id: 'current',
            icon: 'fa-location-dot',
            title: 'Current Stage: ' + eduNames[edu],
            desc: 'This is where you are starting your journey.'
        });

        // 2. Next Education Steps & Exams
        if (edu === '10th') {
            if (career === 'doctor') {
                steps.push({ id: 'edu_1', icon: 'fa-book-open', title: 'Choose BiPC in Intermediate', desc: 'Focus strongly on Biology, Physics, and Chemistry.' });
                steps.push({ id: 'exam_1', icon: 'fa-file-signature', title: 'Prepare for NEET', desc: 'NEET is the entrance exam required for medical colleges in India.' });
                steps.push({ id: 'edu_2', icon: 'fa-user-graduate', title: 'MBBS Degree', desc: 'Complete 5.5 years of medical school including internship.' });
            } else if (career === 'software' || career === 'data') {
                steps.push({ id: 'edu_1', icon: 'fa-book-open', title: 'Choose MPC in Intermediate', desc: 'Focus on Math and Problem Solving.' });
                steps.push({ id: 'exam_1', icon: 'fa-file-signature', title: 'JEE / State Entrance Exams', desc: 'Prepare for engineering entrance exams.' });
                steps.push({ id: 'edu_2', icon: 'fa-user-graduate', title: 'B.Tech in CS / IT', desc: 'Enroll in a 4-year computer science degree program.' });
            } else if (career === 'ias') {
                steps.push({ id: 'edu_1', icon: 'fa-book-open', title: 'Any Stream in Intermediate', desc: 'HEC, CEC, or MPC are all fine. Focus on general knowledge and social studies.' });
                steps.push({ id: 'edu_2', icon: 'fa-user-graduate', title: 'Any Bachelor\'s Degree', desc: 'UPSC requires you to be a graduate. B.A. or B.Sc is common.' });
            } else if (career === 'entrepreneur') {
                steps.push({ id: 'edu_1', icon: 'fa-book-open', title: 'CEC or MEC in Intermediate', desc: 'Learn basics of commerce and economics.' });
                steps.push({ id: 'edu_2', icon: 'fa-user-graduate', title: 'BBA or specialized degree', desc: 'Understand business administration.' });
            }
        } else if (edu === 'inter' || edu === 'diploma') {
            if (career === 'doctor') {
                steps.push({ id: 'exam_1', icon: 'fa-file-signature', title: 'Clear NEET Exam', desc: 'Required for medical seat.' });
                steps.push({ id: 'edu_2', icon: 'fa-user-graduate', title: 'MBBS Degree', desc: 'Complete medical school.' });
            } else if (career === 'software' || career === 'data') {
                steps.push({ id: 'exam_1', icon: 'fa-file-signature', title: 'Engineering Entrance Exams', desc: 'Clear JEE/EAMCET/ECET.' });
                steps.push({ id: 'edu_2', icon: 'fa-user-graduate', title: 'B.Tech in CS / IT', desc: 'Enroll in computer science or related branch.' });
            } else if (career === 'ias') {
                steps.push({ id: 'edu_2', icon: 'fa-user-graduate', title: 'Bachelor\'s Degree', desc: 'Complete graduation while starting UPSC prep.' });
            } else if (career === 'entrepreneur') {
                steps.push({ id: 'edu_2', icon: 'fa-user-graduate', title: 'BBA / B.Tech / Degree', desc: 'Get a degree while experimenting with small business ideas.' });
            }
        }

        // 3. Skills to Learn
        if (career === 'software') {
            steps.push({ id: 'skills', icon: 'fa-code', title: 'Learn Core Programming', desc: 'Master Data Structures, Algorithms, HTML, CSS, JavaScript, and a backend language.' });
            steps.push({ id: 'projects', icon: 'fa-laptop-file', title: 'Build Projects', desc: 'Create full-stack applications and host them online.' });
        } else if (career === 'data') {
            steps.push({ id: 'skills', icon: 'fa-chart-simple', title: 'Learn Python & Math', desc: 'Master Python, Statistics, Machine Learning, and SQL.' });
            steps.push({ id: 'projects', icon: 'fa-laptop-file', title: 'Kaggle & Data Projects', desc: 'Participate in data competitions and build models.' });
        } else if (career === 'doctor') {
            steps.push({ id: 'skills', icon: 'fa-notes-medical', title: 'Clinical Skills', desc: 'Pay attention to practical labs and anatomy studies.' });
        } else if (career === 'ias') {
            steps.push({ id: 'skills', icon: 'fa-newspaper', title: 'Current Affairs & Optional Subject', desc: 'Read newspapers daily and master your UPSC optional subject.' });
            steps.push({ id: 'exam_2', icon: 'fa-pen-clip', title: 'UPSC Civil Services Exam', desc: 'Clear Prelims, Mains, and Interview.' });
        } else if (career === 'entrepreneur') {
            steps.push({ id: 'skills', icon: 'fa-users', title: 'Networking & Sales', desc: 'Learn to pitch, manage finances, and build a team.' });
            steps.push({ id: 'projects', icon: 'fa-rocket', title: 'Launch MVP', desc: 'Launch a Minimum Viable Product and test it in the market.' });
        }

        // 4. Internship / Experience
        if (career === 'software' || career === 'data') {
            steps.push({ id: 'internship', icon: 'fa-briefcase', title: 'Tech Internships', desc: 'Apply for summer internships to get industry experience.' });
        } else if (career === 'doctor') {
            steps.push({ id: 'internship', icon: 'fa-user-nurse', title: 'Hospital Internship (House Surgeon)', desc: '1-year mandatory clinical rotations.' });
        }

        // 5. Goal
        steps.push({ id: 'goal', icon: 'fa-flag-checkered', title: 'Dream Career: ' + careerNames[career], desc: 'You have achieved your professional goal!' });

        return steps;
    };

    const renderTimeline = () => {
        dynamicTimeline.innerHTML = '';
        const steps = generateRoadmapSteps(currentEdu, currentCareer);

        steps.forEach((step, index) => {
            const isCompleted = completedSteps.includes(step.id);
            const stepHtml = `
                <div class="timeline-step ${isCompleted ? 'completed' : ''}" style="animation-delay: ${index * 0.1}s">
                    <div class="step-icon-wrapper">
                        <i class="fa-solid ${step.icon}"></i>
                    </div>
                    <div class="step-card">
                        <input type="checkbox" class="step-checkbox" data-id="${step.id}" ${isCompleted ? 'checked' : ''}>
                        <div class="step-content">
                            <h4>${step.title}</h4>
                            <p>${step.desc}</p>
                        </div>
                    </div>
                </div>
            `;
            dynamicTimeline.insertAdjacentHTML('beforeend', stepHtml);
        });

        // Add event listeners to checkboxes
        document.querySelectorAll('.step-checkbox').forEach(cb => {
            cb.addEventListener('change', (e) => {
                const id = e.target.getAttribute('data-id');
                if (e.target.checked) {
                    if (!completedSteps.includes(id)) completedSteps.push(id);
                    e.target.closest('.timeline-step').classList.add('completed');
                } else {
                    completedSteps = completedSteps.filter(item => item !== id);
                    e.target.closest('.timeline-step').classList.remove('completed');
                }
                updateProgress(steps.length);
                saveState();
            });
        });

        updateProgress(steps.length);
    };

    const updateProgress = (total) => {
        const percent = total > 0 ? Math.round((completedSteps.length / total) * 100) : 0;
        roadmapProgress.style.width = percent + '%';
        completedStepsText.textContent = percent;
    };

    const saveState = () => {
        const state = {
            edu: currentEdu,
            career: currentCareer,
            completed: completedSteps
        };
        localStorage.setItem('futureMeState', JSON.stringify(state));
    };

    const loadState = () => {
        const saved = localStorage.getItem('futureMeState');
        if (saved) {
            const state = JSON.parse(saved);
            currentEdu = state.edu;
            currentCareer = state.career;
            completedSteps = state.completed || [];

            if (currentEdu && currentCareer) {
                showRoadmapView();
            } else if (currentEdu) {
                showCareerSelection();
            }
        }
    };

    const showCareerSelection = () => {
        selectedEduLabel.textContent = `(From ${eduNames[currentEdu]})`;
        step1Edu.classList.add('hidden');
        step3Roadmap.classList.add('hidden');
        step2Career.classList.remove('hidden');
    };

    const showRoadmapView = () => {
        roadmapEduLabel.textContent = eduNames[currentEdu];
        roadmapCareerLabel.textContent = careerNames[currentCareer];

        step1Edu.classList.add('hidden');
        step2Career.classList.add('hidden');
        step3Roadmap.classList.remove('hidden');

        renderTimeline();
    };

    // Events
    stageCards.forEach(card => {
        card.addEventListener('click', () => {
            currentEdu = card.getAttribute('data-stage');
            currentCareer = '';
            completedSteps = [];
            showCareerSelection();
            saveState();
        });
    });

    careerCards.forEach(card => {
        card.addEventListener('click', () => {
            currentCareer = card.getAttribute('data-career');
            showRoadmapView();
            saveState();
        });
    });

    backToEdu.addEventListener('click', () => {
        step2Career.classList.add('hidden');
        step1Edu.classList.remove('hidden');
    });

    backToCareer.addEventListener('click', () => {
        step3Roadmap.classList.add('hidden');
        step2Career.classList.remove('hidden');
    });

    saveRoadmapBtn.addEventListener('click', () => {
        saveState();
        const icon = saveRoadmapBtn.querySelector('i');
        icon.classList.replace('fa-bookmark', 'fa-check');
        saveRoadmapBtn.innerHTML = '<i class="fa-solid fa-check"></i> Saved!';
        setTimeout(() => {
            saveRoadmapBtn.innerHTML = '<i class="fa-solid fa-bookmark"></i> Save Plan';
        }, 2000);
    });

    downloadRoadmapBtn.addEventListener('click', () => {
        window.print();
    });

    loadState();

    // ----------------------------
    // Career Interest Quiz Logic
    // ----------------------------
    const quizData = [
        {
            question: "Which subject do you enjoy studying the most?",
            options: [
                { text: "Mathematics & Logic", value: "data" },
                { text: "Art & Design", value: "creative" },
                { text: "Computers & Coding", value: "dev" },
                { text: "System Networks & Puzzles", value: "cyber" }
            ]
        },
        {
            question: "How do you prefer solving a complex problem?",
            options: [
                { text: "Analyzing numbers to find patterns", value: "data" },
                { text: "Creating a visual sketch or mockup", value: "creative" },
                { text: "Writing code or creating a tool", value: "dev" },
                { text: "Finding loopholes in the system", value: "cyber" }
            ]
        },
        {
            question: "What sounds like the most satisfying task?",
            options: [
                { text: "Predicting a trend based on records", value: "data" },
                { text: "Designing a beautiful interface", value: "creative" },
                { text: "Building a functional application", value: "dev" },
                { text: "Protecting data from unauthorized access", value: "cyber" }
            ]
        }
    ];

    const resultsMap = {
        data: {
            title: "Data Science & AI",
            desc: "You have an analytical mind! You will excel in Data Science, Machine Learning, and Artificial Intelligence."
        },
        creative: {
            title: "UI/UX Design or Frontend",
            desc: "Your visual sense is strong. Look into UX/UI Design, Product Design, or Frontend Web Development."
        },
        dev: {
            title: "Software Engineering",
            desc: "You enjoy building from scratch. Explore Full-Stack Web Development, Mobile Dev, or Backend Engineering."
        },
        cyber: {
            title: "Cybersecurity & IT",
            desc: "You have a hacker mindset. Cybersecurity, Ethical Hacking, and Network Engineering are perfect for you."
        }
    };

    let currentQuestion = 0;
    let scores = { data: 0, creative: 0, dev: 0, cyber: 0 };

    const quizScreen = document.getElementById('quiz-screen');
    const quizResult = document.getElementById('quiz-result');
    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');
    const progressFill = document.getElementById('quiz-progress');
    const retakeBtn = document.getElementById('retake-btn');

    const loadQuestion = () => {
        // Update Progress
        const percent = ((currentQuestion) / quizData.length) * 100;
        progressFill.style.width = percent + '%';

        const q = quizData[currentQuestion];
        questionEl.textContent = q.question;
        optionsEl.innerHTML = '';

        q.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option';
            btn.textContent = opt.text;
            btn.onclick = () => handleAnswer(opt.value);
            optionsEl.appendChild(btn);
        });
    };

    const handleAnswer = (val) => {
        scores[val]++;
        currentQuestion++;

        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    };

    const showResult = () => {
        quizScreen.classList.add('hidden');
        quizResult.classList.remove('hidden');

        // Final Progress
        progressFill.style.width = '100%';

        // Calculate highest score
        let maxScore = -1;
        let finalPath = 'dev'; // default fallback

        for (const [path, score] of Object.entries(scores)) {
            if (score > maxScore) {
                maxScore = score;
                finalPath = path;
            }
        }

        document.getElementById('result-title').textContent = resultsMap[finalPath].title;
        document.getElementById('result-desc').textContent = resultsMap[finalPath].desc;
    };

    retakeBtn.addEventListener('click', () => {
        currentQuestion = 0;
        scores = { data: 0, creative: 0, dev: 0, cyber: 0 };
        quizResult.classList.add('hidden');
        quizScreen.classList.remove('hidden');
        loadQuestion();
    });

    // Init Quiz
    loadQuestion();

    // ----------------------------
    // Project Idea Generator
    // ----------------------------
    const projectIdeas = {
        beginner: [
            { title: "Personal Portfolio Website", desc: "A simple HTML/CSS portfolio to showcase your resume and skills.", stack: "HTML, CSS" },
            { title: "To-Do List App", desc: "A task manager where users can add, delete, and mark tasks as done.", stack: "HTML, CSS, JS" },
            { title: "Weather Dashboard", desc: "Fetch live weather data from a public API and display it beautifully.", stack: "JS, Fetch API, CSS" }
        ],
        intermediate: [
            { title: "Movie Application", desc: "Search and discover movies using the TMDB API with real-time data.", stack: "JS/React, REST APIs" },
            { title: "Expense Tracker", desc: "Track income and expenses with local storage and dynamic charts.", stack: "JavaScript, Chart.js, LocalStorage" },
            { title: "E-Commerce Storefront", desc: "A mock online store with a shopping cart, product filtering, and total price calculation.", stack: "JavaScript, CSS Grid" }
        ],
        advanced: [
            { title: "Full-Stack Blog Engine", desc: "A complete blog with user authentication, database integration, and markdown support.", stack: "Node.js/Python, Database, JWT" },
            { title: "Real-Time Chat App", desc: "A chat room where users can talk to each other instantly via websockets.", stack: "WebSockets, Node/Socket.io" },
            { title: "AI Image Generator", desc: "Connect to an AI API (like OpenAI) to generate images from text prompts.", stack: "Next.js, AI API, Cloud Hosting" }
        ]
    };

    let selectedLevel = 'beginner';
    const diffBtns = document.querySelectorAll('.diff-btn');
    const generateBtn = document.getElementById('generate-btn');
    const ideaDisplay = document.getElementById('idea-display');

    diffBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            diffBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedLevel = btn.getAttribute('data-level');
        });
    });

    generateBtn.addEventListener('click', () => {
        const ideas = projectIdeas[selectedLevel];
        const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];

        document.getElementById('generated-idea-title').textContent = randomIdea.title;
        document.getElementById('generated-idea-desc').textContent = randomIdea.desc;
        document.getElementById('generated-idea-stack').innerHTML = `<strong>Tech Stack:</strong> ${randomIdea.stack}`;

        ideaDisplay.classList.remove('hidden');

        // Re-trigger animation
        ideaDisplay.style.animation = 'none';
        ideaDisplay.offsetHeight; /* trigger reflow */
        ideaDisplay.style.animation = null;
    });

    // Optional: add a slight hover animation to elements via JS for card stacks
    const stackCards = document.querySelectorAll('.glass-card');
    stackCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.zIndex = '10';
        });
        card.addEventListener('mouseleave', function () {
            // Revert original z-index classes
            if (this.classList.contains('stack-card-1')) this.style.zIndex = '3';
            if (this.classList.contains('stack-card-2')) this.style.zIndex = '2';
            if (this.classList.contains('stack-card-3')) this.style.zIndex = '1';
        });
    });
});
