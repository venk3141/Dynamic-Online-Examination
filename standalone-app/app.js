// App State
let currentUser = null;
let currentExam = null;
let currentAttempt = null;
let timerInterval = null;

// Mock Database (Stored in LocalStorage for persistence)
function loadDB() {
    const defaultExams = [
        {
            id: 1,
            title: "Advanced Software Engineering",
            duration: 5,
            passingScore: 60,
            creator: "admin@exam.com",
            questions: [
                { id: 101, text: "What does API stand for?", type: "MCQ", options: ["Application Programming Interface", "Applied Processing Integration", "Application Program Integration"], answer: 0, marks: 10 },
                { id: 102, text: "Which HTTP method is used to update data completely?", type: "MCQ", options: ["GET", "POST", "PUT", "PATCH"], answer: 2, marks: 10 },
                { id: 103, text: "React is primarily used for building...", type: "MCQ", options: ["Databases", "User Interfaces", "Operating Systems", "APIs"], answer: 1, marks: 10 }
            ]
        }
    ];
    
    return {
        exams: JSON.parse(localStorage.getItem('exam_db_exams')) || defaultExams,
        results: JSON.parse(localStorage.getItem('exam_db_results')) || [],
        users: JSON.parse(localStorage.getItem('exam_db_users')) || [] // optional, currently just using role dropdown
    };
}

const DB = loadDB();

function saveToDB() {
    localStorage.setItem('exam_db_exams', JSON.stringify(DB.exams));
    localStorage.setItem('exam_db_results', JSON.stringify(DB.results));
}

// Elements
const appDiv = document.getElementById('app');
const navActions = document.getElementById('nav-actions');

// Helpers
function renderNav() {
    if (currentUser) {
        navActions.innerHTML = `
            <div class="flex items-center gap-4">
                <span class="text-xs font-bold px-2 py-1 bg-blue-100 text-blue-800 rounded uppercase hidden sm:inline">${currentUser.role}</span>
                <span class="text-gray-600 hidden sm:inline"><i class="fa-regular fa-user mr-2"></i>${currentUser.name}</span>
                <button onclick="logout()" class="text-sm text-red-600 hover:text-red-700 font-semibold px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors">Log out</button>
            </div>
        `;
    } else {
        navActions.innerHTML = `<span class="text-gray-500">Please Login</span>`;
    }
}

function render(html) {
    appDiv.innerHTML = html;
}

// Actions
function login(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const role = document.getElementById('role').value;
    
    currentUser = { name, email, role };
    renderNav();
    showDashboard();
}

function logout() {
    currentUser = null;
    currentExam = null;
    if(timerInterval) clearInterval(timerInterval);
    renderNav();
    showLogin();
}

// Student Actions
function startExam(examId) {
    currentExam = DB.exams.find(e => e.id === examId);
    currentAttempt = {
        examId: currentExam.id,
        answers: {},
        timeRemaining: currentExam.duration * 60,
    };
    showExamUI();
}

function selectAnswer(questionId, optionIndex) {
    currentAttempt.answers[questionId] = optionIndex;
}

function submitExam() {
    clearInterval(timerInterval);
    
    let score = 0;
    let totalMarks = 0;
    
    currentExam.questions.forEach(q => {
        totalMarks += q.marks;
        if (currentAttempt.answers[q.id] === q.answer) {
            score += q.marks;
        }
    });
    
    const percentage =totalMarks > 0 ? (score / totalMarks) * 100 : 0;
    const passed = percentage >= currentExam.passingScore;
    
    const resultSummary = {
        examId: currentExam.id,
        examTitle: currentExam.title,
        studentName: currentUser.name,
        studentEmail: currentUser.email,
        score,
        totalMarks,
        percentage,
        passed,
        date: new Date().toLocaleString()
    };
    
    DB.results.push(resultSummary);
    saveToDB();
    showResultScreen(resultSummary);
}

// Examiner Actions
let newExamDraft = { title: "", duration: 30, passingScore: 50, questions: [] };

function setupCreateExam() {
    newExamDraft = { title: "", duration: 30, passingScore: 50, questions: [] };
    showCreateExamUI();
}

function addDraftQuestion(e) {
    e.preventDefault();
    const text = document.getElementById('q_text').value;
    const opt1 = document.getElementById('q_opt1').value;
    const opt2 = document.getElementById('q_opt2').value;
    const opt3 = document.getElementById('q_opt3').value;
    const opt4 = document.getElementById('q_opt4').value;
    const ans = parseInt(document.getElementById('q_ans').value);
    const marks = parseInt(document.getElementById('q_marks').value);

    newExamDraft.questions.push({
        id: Date.now(),
        text,
        type: "MCQ",
        options: [opt1, opt2, opt3, opt4],
        answer: ans,
        marks
    });
    showCreateExamUI(); // re-render
}

function saveNewExam() {
    newExamDraft.title = document.getElementById('e_title').value;
    newExamDraft.duration = parseInt(document.getElementById('e_duration').value);
    newExamDraft.passingScore = parseInt(document.getElementById('e_pass').value);
    
    if(!newExamDraft.title || newExamDraft.questions.length === 0) {
        alert("Please provide a title and at least one question.");
        return;
    }

    DB.exams.push({
        id: Date.now(),
        title: newExamDraft.title,
        duration: newExamDraft.duration,
        passingScore: newExamDraft.passingScore,
        creator: currentUser.email,
        questions: [...newExamDraft.questions]
    });
    
    saveToDB();
    alert("Exam created successfully!");
    showDashboard();
}

function deleteExam(id) {
    if(confirm("Are you sure you want to delete this exam?")) {
        DB.exams = DB.exams.filter(e => e.id !== id);
        saveToDB();
        showDashboard();
    }
}

// Views
function showLogin() {
    render(`
        <div class="glass-panel rounded-2xl p-10 w-full max-w-md mx-auto fade-in shadow-xl">
            <div class="text-center mb-8">
                <div class="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                    <i class="fa-solid fa-graduation-cap"></i>
                </div>
                <h2 class="text-3xl font-bold tracking-tight text-gray-900">Sign In</h2>
                <p class="text-gray-500 mt-2 text-sm">Access the Exam System</p>
            </div>
            <form onsubmit="login(event)" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input id="name" type="text" required class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="John Doe">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input id="email" type="email" required class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="john@example.com">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <select id="role" class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                        <option value="Student">Student (Take Exams)</option>
                        <option value="Examiner">Examiner (Create Exams)</option>
                        <option value="Admin">Admin (Manage All)</option>
                    </select>
                </div>
                <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-blue-200 transition-all transform hover:-translate-y-0.5 mt-4">
                    Enter Dashboard <i class="fa-solid fa-arrow-right ml-2 text-sm"></i>
                </button>
            </form>
        </div>
    `);
}

function showDashboard() {
    if (currentUser.role === 'Student') {
        showStudentDashboard();
    } else {
        showExaminerDashboard(); // Both admin and examiner share a similar dashboard for now
    }
}

function showStudentDashboard() {
    const pastResults = DB.results.filter(r => r.studentEmail === currentUser.email);
    
    let examsHtml = DB.exams.map(exam => `
        <div class="bg-white border text-left border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div class="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4 opacity-50 transition-transform group-hover:scale-110"></div>
            <h3 class="font-bold text-xl text-gray-900 mb-2 relative z-10">${exam.title}</h3>
            <div class="text-sm text-gray-500 mb-6 space-y-1 relative z-10">
                <p><i class="fa-regular fa-clock mr-2"></i> ${exam.duration} Minutes Duration</p>
                <p><i class="fa-solid fa-list-check mr-2"></i> ${exam.questions.length} Questions</p>
                <p><i class="fa-solid fa-bullseye mr-2"></i> Passing Score: ${exam.passingScore}%</p>
            </div>
            <button onclick="startExam(${exam.id})" class="w-full bg-gray-900 hover:bg-blue-600 text-white py-2.5 rounded-xl font-medium transition-colors relative z-10 cursor-pointer">
                Start Exam
            </button>
        </div>
    `).join('');

    let resultsHtml = pastResults.length === 0 
        ? `<div class="text-gray-400 text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-200">No attempts yet.</div>`
        : pastResults.map(r => `
            <div class="flex items-center justify-between p-4 border-b last:border-0 hover:bg-gray-50 rounded-lg transition-colors">
                <div>
                    <h4 class="font-semibold text-gray-800">${r.examTitle}</h4>
                    <p class="text-xs text-gray-500 mt-1">${r.date}</p>
                </div>
                <div class="text-right">
                    <div class="font-bold text-lg ${r.passed ? 'text-green-600' : 'text-red-500'}">${r.percentage.toFixed(0)}%</div>
                    <div class="text-xs font-medium px-2 py-1 rounded-md inline-block ${r.passed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${r.passed ? 'PASSED' : 'FAILED'}</div>
                </div>
            </div>
        `).join('');

    render(`
        <div class="w-full fade-in">
            <div class="mb-8">
                <h1 class="text-3xl font-bold text-gray-900">Student Dashboard</h1>
                <p class="text-gray-500 mt-2">Available exams and your results.</p>
            </div>
            
            <div class="grid md:grid-cols-3 gap-8 items-start w-full">
                <div class="md:col-span-2 space-y-6">
                    <h2 class="text-xl font-bold flex items-center gap-2"><i class="fa-solid fa-book-open text-blue-500"></i> Available Exams</h2>
                    <div class="grid sm:grid-cols-2 gap-4">
                        ${examsHtml || '<p class="text-gray-500 col-span-2">No exams available currently.</p>'}
                    </div>
                </div>

                <div class="glass-panel rounded-2xl p-6 md:col-span-1 shadow-sm sticky top-24">
                    <h2 class="text-lg font-bold mb-4 flex items-center gap-2"><i class="fa-solid fa-chart-line text-blue-500"></i> Your Results</h2>
                    <div class="space-y-2 max-h-[500px] overflow-y-auto pr-2">
                        ${resultsHtml}
                    </div>
                </div>
            </div>
        </div>
    `);
}

function showExaminerDashboard() {
    let examsList = currentUser.role === 'Admin' ? DB.exams : DB.exams.filter(e => e.creator === currentUser.email);
    let resultsList = currentUser.role === 'Admin' ? DB.results : DB.results.filter(r => examsList.some(e => e.id === r.examId));

    let examsHtml = examsList.map(exam => `
        <div class="bg-white border text-left border-gray-100 rounded-xl p-4 shadow-sm flex justify-between items-center group">
            <div>
                <h3 class="font-bold text-lg text-gray-900">${exam.title}</h3>
                <p class="text-sm text-gray-500">${exam.questions.length} Questions | ${exam.duration} mins</p>
            </div>
            <button onclick="deleteExam(${exam.id})" class="text-red-500 hover:text-red-700 p-2 rounded hover:bg-red-50 hidden group-hover:block transition" title="Delete Exam">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `).join('');

    let resultsHtml = resultsList.map(r => `
        <tr>
            <td class="px-4 py-3 border-b text-sm font-medium text-gray-900">${r.studentName}</td>
            <td class="px-4 py-3 border-b text-sm text-gray-500">${r.examTitle}</td>
            <td class="px-4 py-3 border-b text-sm font-bold ${r.passed ? 'text-green-600' : 'text-red-600'}">${r.percentage.toFixed(0)}%</td>
            <td class="px-4 py-3 border-b text-sm text-gray-500">${r.date}</td>
        </tr>
    `).join('');

    render(`
        <div class="w-full fade-in">
            <div class="mb-8 flex justify-between items-end border-b pb-4">
                <div>
                    <h1 class="text-3xl font-bold text-gray-900">${currentUser.role} Dashboard</h1>
                    <p class="text-gray-500 mt-2">Manage exams and view candidate performance.</p>
                </div>
                <button onclick="setupCreateExam()" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-xl shadow transition-all cursor-pointer">
                    <i class="fa-solid fa-plus mr-2"></i> Create Exam
                </button>
            </div>

            <div class="grid md:grid-cols-2 gap-8 items-start w-full">
                <!-- Managed Exams-->
                <div>
                    <h2 class="text-xl font-bold mb-4 flex items-center gap-2"><i class="fa-solid fa-folder text-blue-500"></i> ${currentUser.role === 'Admin' ? 'All' : 'Your'} Exams</h2>
                    <div class="space-y-3">
                        ${examsHtml || '<p class="text-gray-500 bg-white p-4 rounded border">No exams created yet.</p>'}
                    </div>
                </div>

                <!-- Recent Submissions -->
                <div>
                    <h2 class="text-xl font-bold mb-4 flex items-center gap-2"><i class="fa-solid fa-users text-blue-500"></i> Candidate Submissions</h2>
                    <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden overflow-x-auto">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider">
                                    <th class="px-4 py-3 border-b">Student</th>
                                    <th class="px-4 py-3 border-b">Exam</th>
                                    <th class="px-4 py-3 border-b">Score</th>
                                    <th class="px-4 py-3 border-b">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${resultsHtml || '<tr><td colspan="4" class="text-center p-4 text-gray-500">No submissions found.</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `);
}

function showCreateExamUI() {
    let draftedQuestionsHtml = newExamDraft.questions.map((q, i) => `
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-3 relative">
            <span class="absolute top-2 right-4 font-bold text-gray-400">#${i+1}</span>
            <p class="font-semibold text-gray-800 text-sm mb-2">${q.text} <span class="text-blue-600">(${q.marks} marks)</span></p>
            <ul class="text-sm space-y-1 text-gray-600 ml-4 list-disc">
                ${q.options.map((opt, idx) => `<li class="${idx === q.answer ? 'text-green-600 font-bold' : ''}">${opt} ${idx === q.answer ? ' (Correct)' : ''}</li>`).join('')}
            </ul>
        </div>
    `).join('');

    render(`
        <div class="w-full max-w-4xl mx-auto fade-in pb-16">
            <div class="mb-4 flex items-center justify-between">
                <button onclick="showDashboard()" class="text-gray-500 hover:text-gray-800"><i class="fa-solid fa-arrow-left mr-2"></i> Back to Dashboard</button>
                <button onclick="saveNewExam()" class="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg shadow cursor-pointer">
                    <i class="fa-solid fa-save mr-2"></i> Publish Complete Exam
                </button>
            </div>

            <div class="glass-panel p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
                <h2 class="text-2xl font-bold mb-6 text-gray-900 border-b pb-4">1. Exam Configuration</h2>
                <div class="grid md:grid-cols-3 gap-6">
                    <div class="col-span-3">
                        <label class="block text-sm font-medium text-gray-700 mb-1">Exam Title</label>
                        <input id="e_title" type="text" value="${newExamDraft.title}" class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Midterm Physics">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Duration (Minutes)</label>
                        <input id="e_duration" type="number" value="${newExamDraft.duration}" class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Passing Score (%)</label>
                        <input id="e_pass" type="number" value="${newExamDraft.passingScore}" class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                </div>
            </div>

            <div class="grid md:grid-cols-2 gap-8 items-start">
                
                <!-- Add Question Form -->
                <div class="glass-panel p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 class="text-xl font-bold mb-4 text-gray-900 border-b pb-3">2. Add Question</h2>
                    <form onsubmit="addDraftQuestion(event)" class="space-y-4">
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Question Text</label>
                            <textarea id="q_text" required rows="2" class="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 outline-none text-sm" placeholder="What is the capital of France?"></textarea>
                        </div>
                        <div class="grid grid-cols-2 gap-3">
                            <div><input id="q_opt1" required class="w-full px-3 py-2 border rounded text-sm outline-none focus:border-blue-500" placeholder="Option 1"></div>
                            <div><input id="q_opt2" required class="w-full px-3 py-2 border rounded text-sm outline-none focus:border-blue-500" placeholder="Option 2"></div>
                            <div><input id="q_opt3" required class="w-full px-3 py-2 border rounded text-sm outline-none focus:border-blue-500" placeholder="Option 3"></div>
                            <div><input id="q_opt4" required class="w-full px-3 py-2 border rounded text-sm outline-none focus:border-blue-500" placeholder="Option 4"></div>
                        </div>
                        <div class="flex gap-4">
                            <div class="flex-1">
                                <label class="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Correct Answer</label>
                                <select id="q_ans" class="w-full px-3 py-2 border rounded outline-none bg-white text-sm">
                                    <option value="0">Option 1</option><option value="1">Option 2</option><option value="2">Option 3</option><option value="3">Option 4</option>
                                </select>
                            </div>
                            <div class="w-24">
                                <label class="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Marks</label>
                                <input id="q_marks" type="number" value="10" min="1" required class="w-full px-3 py-2 border rounded outline-none text-sm">
                            </div>
                        </div>
                        <button type="submit" class="w-full bg-gray-900 text-white font-medium py-2 rounded-lg hover:bg-gray-800 transition shadow">Add Question to Exam</button>
                    </form>
                </div>

                <!-- Preview Drafted Questions -->
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 class="text-xl font-bold mb-4 text-gray-900 border-b pb-3">Drafted Questions (${newExamDraft.questions.length})</h2>
                    <div class="max-h-[500px] overflow-y-auto pr-2">
                        ${draftedQuestionsHtml || '<p class="text-gray-400 text-center py-8">No questions added yet.</p>'}
                    </div>
                </div>

            </div>
        </div>
    `);
}

function showExamUI() {
    let questionsHtml = currentExam.questions.map((q, qIndex) => `
        <div class="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-6 pb-8">
            <h3 class="font-bold text-lg text-gray-800 mb-4"><span class="text-blue-500 mr-2">Q${qIndex + 1}.</span> ${q.text}</h3>
            <div class="space-y-3">
                ${q.options.map((opt, oIndex) => `
                    <label class="option-label flex items-center p-4 border border-gray-200 rounded-xl relative overflow-hidden group">
                        <input type="radio" name="q${q.id}" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 cursor-pointer" onclick="selectAnswer(${q.id}, ${oIndex})">
                        <span class="ml-3 text-gray-700 group-hover:text-gray-900 z-10">${opt}</span>
                    </label>
                `).join('')}
            </div>
        </div>
    `).join('');

    render(`
        <div class="w-full max-w-3xl mx-auto fade-in">
            <div class="sticky top-[72px] z-40 bg-white/90 backdrop-blur pb-4 pt-4 mb-2 border-b border-gray-100 flex justify-between items-center">
                <div>
                    <h2 class="text-2xl font-bold text-gray-900">${currentExam.title}</h2>
                    <p class="text-sm text-gray-500">Attempting as ${currentUser.name}</p>
                </div>
                <div class="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-mono text-lg font-bold border border-red-100 shadow-sm shadow-red-50 flex items-center gap-2">
                    <i class="fa-regular fa-clock animate-pulse"></i>
                    <span id="timerDisplay">--:--</span>
                </div>
            </div>
            <div class="mt-8">${questionsHtml}</div>
            <div class="flex justify-end mt-4 mb-16">
                <button onclick="submitExam()" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center gap-2">
                    Submit Exam <i class="fa-solid fa-paper-plane text-sm"></i>
                </button>
            </div>
        </div>
    `);

    // Timer logic
    const timerDisplay = document.getElementById('timerDisplay');
    updateTimerUI(); // initial

    timerInterval = setInterval(() => {
        currentAttempt.timeRemaining--;
        if (currentAttempt.timeRemaining <= 0) {
            submitExam();
        } else {
            updateTimerUI();
        }
    }, 1000);

    function updateTimerUI() {
        const m = Math.floor(currentAttempt.timeRemaining / 60);
        const s = currentAttempt.timeRemaining % 60;
        timerDisplay.innerText = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        
        if(currentAttempt.timeRemaining < 60) {
            timerDisplay.parentElement.classList.remove('bg-red-50', 'text-red-600', 'border-red-100');
            timerDisplay.parentElement.classList.add('bg-red-500', 'text-white', 'border-red-600', 'animate-bounce');
        }
    }
}

function showResultScreen(res) {
    if(timerInterval) clearInterval(timerInterval);
    
    render(`
        <div class="glass-panel p-10 rounded-3xl w-full max-w-xl text-center fade-in shadow-xl relative overflow-hidden">
            <div class="absolute top-0 right-0 w-32 h-32 bg-${res.passed ? 'green' : 'red'}-50 rounded-bl-full -mr-4 -mt-4 opacity-50"></div>
            
            <div class="w-24 h-24 mx-auto bg-${res.passed ? 'green' : 'red'}-100 text-${res.passed ? 'green' : 'red'}-600 rounded-full flex items-center justify-center text-4xl mb-6 shadow-inner ring-4 ring-white">
                <i class="fa-solid fa-${res.passed ? 'check-circle' : 'xmark-circle'}"></i>
            </div>
            
            <h2 class="text-3xl font-bold mb-2 text-gray-900">${res.passed ? 'Congratulations!' : 'Need more practice.'}</h2>
            <p class="text-gray-500 mb-8">You have successfully submitted the ${res.examTitle}</p>
            
            <div class="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-8 flex divide-x divide-gray-200">
                <div class="flex-1 px-4">
                    <p class="text-sm text-gray-500 font-medium">Your Score</p>
                    <p class="text-3xl font-bold text-gray-900 mt-1">${res.score} <span class="text-base font-normal text-gray-400">/ ${res.totalMarks}</span></p>
                </div>
                <div class="flex-1 px-4">
                    <p class="text-sm text-gray-500 font-medium">Percentage</p>
                    <p class="text-3xl font-bold text-${res.passed ? 'green' : 'red'}-600 mt-1">${res.percentage.toFixed(0)}%</p>
                </div>
            </div>
            
            <button onclick="showDashboard()" class="bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-8 rounded-xl transition-colors w-full sm:w-auto">
                Return to Dashboard
            </button>
        </div>
    `);
}

// Initial Setup
renderNav();
showLogin();
