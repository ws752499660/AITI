import { expect, test, describe, beforeEach, afterEach } from 'vitest';
import { initApp, setState } from '../../src/app.js';
import { renderLanding, renderQuiz, renderResult } from '../../src/renderer.js';

describe('App Smoke Tests', () => {
  let container;

  beforeEach(() => {
    // Setup jsdom environment
    document.body.innerHTML = `
      <div id="app"></div>
    `;
    container = document.getElementById('app');
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('renderLanding renders titles and start button', () => {
    initApp('app');
    
    // Check if landing rendered automatically via initApp
    const title = container.querySelector('h1');
    expect(title).not.toBeNull();
    expect(title.textContent).toBe('AITI');
    
    const startBtn = container.querySelector('#start-btn');
    expect(startBtn).not.toBeNull();
    expect(startBtn.textContent).toContain('开始测试');
  });

  test('renderQuiz renders question text and options', () => {
    initApp('app');
    
    const mockQuestion = {
      id: 99,
      text: '这是一个测试问题吗？',
      options: [
        { text: '是的，绝对是' },
        { text: '可能吧' },
        { text: '不是' }
      ]
    };
    
    renderQuiz(mockQuestion, 1, 25, () => {});
    
    // Check question title
    const heading = container.querySelector('h2');
    expect(heading.textContent).toContain('这是一个测试问题吗？');
    
    // Check options
    const optionCards = container.querySelectorAll('.option-card');
    expect(optionCards.length).toBe(3);
    expect(optionCards[0].textContent).toContain('是的，绝对是');
    
    // Check progress
    const progress = container.querySelector('.progress-bar');
    expect(progress).not.toBeNull();
  });

  test('renderResult renders model and dimensions', () => {
    initApp('app');
    
    const mockResult = {
      mainMatch: {
        model: {
          code: 'TEST',
          name: '测试模型',
          title: '测试称号',
          tagline: '测试金句',
          description: '测试描述',
          traits: ['标签1', '标签2']
        },
        distance: 2,
        similarity: 90
      },
      subMatch: {
        model: { id: 'chatgpt', name: '次级模型' },
        similarity: 80
      },
      dimensionResults: [
        {
          id: 'logic',
          name: '处理能力',
          emoji: '🧠',
          leftLabel: '左',
          rightLabel: '右',
          score: 8,
          percentage: 80,
          comment: '不错的水平'
        }
      ]
    };
    
    renderResult(mockResult, () => {}, () => {});
    
    // Check model code and name
    const code = container.querySelector('h1');
    expect(code.textContent).toContain('TEST');
    
    const subTitle = container.querySelector('h2');
    expect(subTitle.textContent).toContain('测试模型');
    
    // Check traits
    expect(container.innerHTML).toContain('#标签1');
    
    // Check dimensions
    const dims = container.querySelectorAll('.dimension-item');
    expect(dims.length).toBe(1);
    expect(container.innerHTML).toContain('处理能力');
    
    // Check buttons
    expect(container.querySelector('#share-btn')).not.toBeNull();
    expect(container.querySelector('#retest-btn')).not.toBeNull();
  });
});
