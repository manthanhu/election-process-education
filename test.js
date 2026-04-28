// ============================================
// Election Process Education Assistant — Tests
// ============================================
// Run in browser console after loading index.html

(function runTests() {
  const results = [];
  let passed = 0;
  let failed = 0;

  function assert(condition, testName) {
    if (condition) {
      passed++;
      results.push(`✅ PASS: ${testName}`);
    } else {
      failed++;
      results.push(`❌ FAIL: ${testName}`);
    }
  }

  // DOM element tests
  assert(document.getElementById('app-header'), 'App header exists');
  assert(document.getElementById('chat-section'), 'Chat section exists');
  assert(document.getElementById('timeline-section'), 'Timeline section exists');
  assert(document.getElementById('rights-section'), 'Rights section exists');
  assert(document.getElementById('quiz-section'), 'Quiz section exists');
  assert(document.getElementById('chat-input'), 'Chat input exists');
  assert(document.getElementById('send-btn'), 'Send button exists');
  assert(document.getElementById('chat-messages'), 'Chat messages container exists');
  assert(document.getElementById('quick-questions'), 'Quick questions container exists');

  // Navigation tests
  const navBtns = document.querySelectorAll('.nav-btn');
  assert(navBtns.length >= 4, 'At least 4 navigation buttons exist');

  // Timeline tests
  const timelineSteps = document.querySelectorAll('.timeline-step');
  assert(timelineSteps.length === 7, 'All 7 timeline steps exist');

  // Rights cards tests
  const rightsCards = document.querySelectorAll('.rights-card');
  assert(rightsCards.length >= 4, 'At least 4 rights cards exist');

  // Quiz tests
  const quizContainer = document.getElementById('quiz-container');
  assert(quizContainer !== null, 'Quiz container exists');

  // API config test
  assert(typeof GEMINI_API_KEY !== 'undefined', 'GEMINI_API_KEY is defined');
  assert(typeof GEMINI_API_KEY === 'string', 'GEMINI_API_KEY is a string');
  assert(GEMINI_API_KEY.length > 0, 'GEMINI_API_KEY is not empty');

  // Accessibility tests
  const chatInput = document.getElementById('chat-input');
  assert(chatInput && chatInput.getAttribute('aria-label'), 'Chat input has aria-label');
  const sendBtn = document.getElementById('send-btn');
  assert(sendBtn && sendBtn.getAttribute('aria-label'), 'Send button has aria-label');

  // Print results
  console.log('\n========================================');
  console.log('  Election App Test Results');
  console.log('========================================');
  results.forEach(r => console.log(r));
  console.log('----------------------------------------');
  console.log(`Total: ${passed + failed} | Passed: ${passed} | Failed: ${failed}`);
  console.log('========================================\n');
})();
