/* "Ask me like an API": answers are stored here and never leave the browser.
   Edit the DATA object when your details change. */
(function () {
  'use strict';
  var DATA = {
    '/about': { name: 'Spoorthi M', role: 'Python Full Stack Developer', seeking: ['Software Developer', 'Python Full Stack Developer'], degree: 'BCA', cgpa: 9.2, builds: 'full-stack web applications', languages: ['Kannada', 'English', 'Hindi (Basic)'] },
    '/skills': {
      programming: ['Python', 'JavaScript', 'SQL', 'C'],
      backend: ['Django', 'Flask', 'RESTful APIs', 'JSON', 'Authentication & Authorization'],
      frontend: ['HTML5', 'CSS3', 'JavaScript', 'React (Basic)', 'Responsive Design', 'Chart.js'],
      databases: ['MySQL', 'SQLite', 'SQL Queries', 'Relational Database Design'],
      concepts: ['OOP', 'Data Structures', 'SDLC', 'Debugging', 'Problem Solving'],
      tools: ['Git', 'GitHub', 'VS Code', 'Power BI', 'MS Excel']
    },
    '/projects': [
      { name: 'Smart Ambulance Green Corridor', stack: ['Python', 'Django', 'SQLite'], repo: 'github.com/Spoorthi-ui/smart-ambulance-green-corridor' },
      { name: 'Food Zone', stack: ['Python', 'Django', 'SQLite'], repo: 'github.com/Spoorthi-ui/FoodZone' },
      { name: 'Rice Variety Classification', stack: ['Python', 'Flask', 'MySQL'], repo: 'github.com/Spoorthi-ui/Multiple-Rice-Variety-Classification-System' }
    ],
    '/education': [
      { course: 'BCA', at: 'Seshadripuram Degree College', score: 'CGPA 9.2', year: 2026 },
      { course: 'PUC', at: 'SDM PU College, Ujire', score: '90.6%', year: 2023 },
      { course: 'SSLC', at: 'Adarsha Vidyalaya, Krishnarajanagara', score: '93.6%', year: 2021 }
    ],
    '/hire': { message: 'Good choice. Let’s talk.', email: 'mspoorthi056@gmail.com', phone: '+91 94498 91033' }
  };
  var form = document.getElementById('api-form');
  var input = document.getElementById('api-input');
  var output = document.getElementById('api-output');
  var status = document.getElementById('api-status');

  function request(raw) {
    var path = '/' + raw.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
    var found = Object.prototype.hasOwnProperty.call(DATA, path);
    input.value = path;
    status.textContent = found ? '200 OK' : '404 Not Found';
    status.classList.toggle('is-error', !found);
    output.textContent = JSON.stringify(found ? DATA[path] : { error: 'No such route', try: Object.keys(DATA) }, null, 2);
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); request(input.value); });
  Array.prototype.forEach.call(document.querySelectorAll('[data-route]'), function (button) {
    button.addEventListener('click', function () { request(button.dataset.route); });
  });
  request('/about');
}());
