import { DIMENSIONS } from './data/models.js';

// DOM Elements cache
let appContainer;
let currentView = null;

export const initRenderer = (containerId) => {
  appContainer = document.getElementById(containerId);
  if (!appContainer) throw new Error(`Container #${containerId} not found`);
};

// --- View Transitions ---
const setView = (htmlClass, contentHTML) => {
  appContainer.innerHTML = '';
  const viewElement = document.createElement('div');
  viewElement.className = `view active ${htmlClass}`;
  viewElement.innerHTML = contentHTML;
  appContainer.appendChild(viewElement);
  currentView = viewElement;

  // Add dark theme class to body if needed
  if (htmlClass.includes('theme-dark')) {
    document.body.classList.add('bg-dark');
  } else {
    document.body.classList.remove('bg-dark');
  }
};

// --- Landing Page ---
export const renderLanding = (onStart) => {
  setView('landing', `
    <div class="container section" style="text-align: center; margin-top: 10vh;">
      <h1 class="text-display" style="margin-bottom: var(--space-2)">AITI</h1>
      <p class="text-subheading" style="margin-bottom: var(--space-5); color: var(--color-olive-gray)">测测你内心是哪个 AI 模型</p>
      
      <div class="card" style="max-width: 600px; margin: 0 auto var(--space-8); text-align: left;">
        <p class="text-body" style="margin-bottom: var(--space-4)">
          在这个赛博狂飙的时代，每个人心里都住着一个大模型。但你是那个深思熟虑的 <strong>Claude</strong>，还是脑洞大开的 <strong>Gemini</strong>，抑或是端水大师 <strong>ChatGPT</strong>？
        </p>
        <p class="text-body" style="color: var(--color-olive-gray);">
          * 共 25 道情境题，凭直觉作答，预计耗时 3 分钟。
        </p>
      </div>
      
      <button id="start-btn" class="btn btn-primary" style="font-size: 1.25rem;">
        开始测试
      </button>
    </div>
  `);

  document.getElementById('start-btn').addEventListener('click', onStart);
};

// --- Quiz Page ---
export const renderQuiz = (question, currentIndex, totalQuestions, onAnswer) => {
  const progressPercent = ((currentIndex) / totalQuestions) * 100;
  
  let optionsHtml = '';
  question.options.forEach((opt, idx) => {
    optionsHtml += `
      <div class="card card-interactive option-card" data-index="${idx}" style="margin-bottom: var(--space-3)">
        <p class="text-body">${opt.text}</p>
      </div>
    `;
  });

  const quizHtml = `
    <div class="container section">
      <div style="display: flex; justify-content: space-between; align-items: center; color: var(--color-stone-gray);">
        <span class="text-small">AITI 匹配测试</span>
        <span class="text-small" id="quiz-counter">${currentIndex + 1} / ${totalQuestions}</span>
      </div>
      
      <div class="progress-container">
        <div class="progress-bar" id="quiz-progress" style="width: ${progressPercent}%"></div>
      </div>
      
      <h2 class="text-subheading" id="quiz-question" style="margin: var(--space-8) 0; text-align: center; line-height: 1.4;">
        ${question.text}
      </h2>
      
      <div class="options-container" id="quiz-options" style="max-width: 600px; margin: 0 auto;">
        ${optionsHtml}
      </div>
    </div>
  `;

  if (currentView && currentView.classList.contains('quiz')) {
    // We are already in quiz view, just update contents to avoid flicker
    document.getElementById('quiz-counter').innerText = `${currentIndex + 1} / ${totalQuestions}`;
    document.getElementById('quiz-progress').style.width = `${progressPercent}%`;
    document.getElementById('quiz-question').innerText = question.text;
    document.getElementById('quiz-options').innerHTML = optionsHtml;
    appContainer.classList.remove('locked');
  } else {
    // Initial quiz render
    setView('quiz', quizHtml);
  }

  const optionCards = document.querySelectorAll('.option-card');
  optionCards.forEach(card => {
    card.addEventListener('click', function() {
      // Prevent double clicking
      if (appContainer.classList.contains('locked')) return;
      appContainer.classList.add('locked');
      
      // Visual feedback
      this.classList.add('selected');
      
      const index = parseInt(this.getAttribute('data-index'));
      
      // Delay before next question
      setTimeout(() => {
        appContainer.classList.remove('locked');
        onAnswer(index);
      }, 300);
    });
  });
};

// --- Calculating Page ---
export const renderCalculating = () => {
  setView('calculating', `
    <div class="container section" style="text-align: center; display: flex; flex-direction: column; justify-content: center; min-height: 70vh;">
      <h2 class="text-subheading" style="margin-bottom: var(--space-5);">AI 正在分析你的人格</h2>
      <div style="display: flex; justify-content: center; margin-bottom: var(--space-4);">
        <span class="calculating-pulse"></span>
        <span class="calculating-pulse pulse-2"></span>
        <span class="calculating-pulse pulse-3"></span>
      </div>
      <p class="text-body" style="color: var(--color-stone-gray)">正在比对 5 维向量坐标...</p>
    </div>
  `);
};

// --- Result Page ---
export const renderResult = (resultData, onRetest, onShare) => {
  const { mainMatch, subMatch, dimensionResults } = resultData;
  const model = mainMatch.model;
  
  let dimensionsHtml = '';
  dimensionResults.forEach(dim => {
    dimensionsHtml += `
      <div class="dimension-item">
        <div class="dimension-header">
          <span>${dim.emoji} ${dim.name}</span>
          <span style="color: var(--color-brand-terracotta)">${dim.score} / 10</span>
        </div>
        <div class="progress-container" style="margin: var(--space-1) 0; height: 12px; background-color: var(--color-warm-sand)">
          <div class="progress-bar" style="width: ${dim.percentage}%"></div>
        </div>
        <div class="dimension-labels">
          <span>${dim.leftLabel}</span>
          <span>${dim.rightLabel}</span>
        </div>
        <p class="text-small" style="color: var(--color-olive-gray); margin-top: var(--space-1); font-style: italic;">
          "${dim.comment}"
        </p>
      </div>
    `;
  });

  // Relationship description
  import('./data/models.js').then(module => {
    const relText = module.getRelationshipDescription(model.id, subMatch.model.id);
    const element = document.getElementById('relationship-text');
    if (element) {
      element.innerText = relText;
    }
  });

  setView('result', `
    <div class="container section">
      <div style="text-align: center; margin-bottom: var(--space-6);">
        <p class="text-small" style="color: var(--color-stone-gray); text-transform: uppercase; letter-spacing: 2px;">你的 AI 匹配结果</p>
        <div style="margin: var(--space-4) 0; display: flex; justify-content: center; align-items: center; gap: var(--space-3);">
          <img src="${model.logo}" alt="Logo" style="width: 64px; height: 64px; border-radius: var(--radius-md);" onerror="this.style.display='none'">
          <h1 class="text-display" style="font-size: 5rem; margin: 0;">${model.code}</h1>
        </div>
        <h2 class="text-subheading" style="color: var(--color-olive-gray);">${model.name} : ${model.title}</h2>
      </div>

      <div class="card" style="margin-bottom: var(--space-6);">
        <h3 class="text-subheading" style="margin-bottom: var(--space-2); color: var(--color-brand-terracotta)">
          "${model.tagline}"
        </h3>
        <p class="text-body-large" style="margin-bottom: var(--space-4);">
          ${model.description}
        </p>
        <div style="display: flex; gap: var(--space-2); flex-wrap: wrap;">
          ${model.traits.map(t => `<span style="background-color: var(--color-warm-sand); padding: 4px 12px; border-radius: 20px; font-size: 0.88rem;">#${t}</span>`).join('')}
        </div>
      </div>

      <h3 class="text-heading" style="font-size: 2rem; margin-bottom: var(--space-4);">多维坐标系</h3>
      <div class="card" style="margin-bottom: var(--space-6);">
        ${dimensionsHtml}
      </div>

      <div class="card" style="margin-bottom: var(--space-6); background-color: var(--color-white); border-style: dashed;">
        <h4 class="text-body" style="font-weight: 600; margin-bottom: var(--space-2);">隐藏次级人格：${subMatch.model.name} (${subMatch.similarity}% 相似)</h4>
        <p class="text-body" id="relationship-text" style="color: var(--color-charcoal);">加载中...</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--space-3); align-items: center; padding-bottom: var(--space-8);">
        <button id="share-btn" class="btn btn-primary" style="width: 100%; max-width: 400px; padding: 16px;">
          生成专属分享卡片
        </button>
        <button id="retest-btn" class="btn btn-secondary" style="width: 100%; max-width: 400px; padding: 16px;">
          再测一次
        </button>
      </div>
    </div>
  `);

  document.getElementById('retest-btn').addEventListener('click', onRetest);
  document.getElementById('share-btn').addEventListener('click', () => onShare(resultData));
};
