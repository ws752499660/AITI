import { initRenderer, renderLanding, renderQuiz, renderCalculating, renderResult } from './renderer.js';
import { initQuiz, getCurrentQuestion, getTotalQuestions, recordAnswer, finishQuiz } from './engine.js';

// Define Application States
const STATES = {
  LANDING: 'LANDING',
  QUIZ: 'QUIZ',
  CALCULATING: 'CALCULATING',
  RESULT: 'RESULT'
};

let currentState = null;

// The main state transition function
export const setState = (newState) => {
  currentState = newState;
  
  switch (newState) {
    case STATES.LANDING:
      renderLanding(() => {
        // Start quiz handler
        initQuiz();
        setState(STATES.QUIZ);
      });
      break;
      
    case STATES.QUIZ:
      import('./engine.js').then(({ getCurrentQuestion, getState }) => {
        const state = getState();
        renderQuiz(
          getCurrentQuestion(),
          state.currentIndex,
          state.questions.length,
          handleAnswer
        );
      });
      break;
      
    case STATES.CALCULATING:
      renderCalculating();
      // Simulate calculation time
      setTimeout(() => {
        const result = finishQuiz();
        renderResult(result, handleRetest, handleShare);
      }, 2500);
      break;
      
    case STATES.RESULT:
      // handled by Calculating transition
      break;
  }
};

// Quick fix for quiz render to get current index, we pass the logic cleanly
const handleAnswer = (optionIndex) => {
  const { isComplete } = recordAnswer(optionIndex);
  
  if (isComplete) {
    setState(STATES.CALCULATING);
  } else {
    // Re-render next question
    const { getState } = import('./engine.js'); // lazy but bad, let's just use window or refactor
    import('./engine.js').then(({ getCurrentQuestion, getState }) => {
      const state = getState();
      renderQuiz(
        getCurrentQuestion(),
        state.currentIndex,
        state.questions.length,
        handleAnswer
      );
    });
  }
};

const handleRetest = () => {
  window.scrollTo(0, 0);
  setState(STATES.LANDING);
};

const handleShare = async (resultData) => {
  // Try to load share.js dynamically to avoid canvas overhead initially
  const { generateShareCard } = await import('./share.js');
  const btn = document.getElementById('share-btn');
  const originalText = btn.innerText;
  
  btn.innerText = '生成中...';
  btn.disabled = true;
  
  try {
    await generateShareCard(resultData);
  } catch (error) {
    console.error('Share generation failed', error);
    alert('抱歉，卡片生成失败，请稍后重试。');
  } finally {
    btn.innerText = originalText;
    btn.disabled = false;
  }
};

export const initApp = (containerId) => {
  initRenderer(containerId);
  setState(STATES.LANDING);
};
