import { expect, test, describe } from 'vitest';
import { MODELS, DIMENSIONS } from '../../src/data/models.js';
import { QUESTIONS } from '../../src/data/questions.js';

describe('Data Integrity - Models', () => {
  test('There are exactly 7 AI models', () => {
    expect(MODELS.length).toBe(7);
  });

  test('All models have required fields and correct vector format', () => {
    const requiredDims = ['logic', 'signal', 'filter', 'focus', 'align'];
    
    MODELS.forEach(model => {
      expect(model.id).toBeDefined();
      expect(model.code).toMatch(/^[A-Z0-9]{3,4}$/); // 3-4 uppercase alphanumeric
      expect(model.name).toBeDefined();
      expect(model.title).toBeDefined();
      expect(model.tagline).toBeDefined();
      expect(model.description).toBeDefined();
      expect(Array.isArray(model.traits)).toBe(true);
      expect(model.traits.length).toBeGreaterThanOrEqual(3);
      
      // Check vectors
      expect(model.vector).toBeDefined();
      requiredDims.forEach(dim => {
        expect(model.vector[dim]).toBeDefined();
        // Vector values must be 1-10
        expect(model.vector[dim]).toBeGreaterThanOrEqual(1);
        expect(model.vector[dim]).toBeLessThanOrEqual(10);
      });
    });
  });
});

describe('Data Integrity - Dimensions', () => {
  test('All dimensions have complete metadata', () => {
    const dimKeys = ['logic', 'signal', 'filter', 'focus', 'align'];
    
    dimKeys.forEach(dim => {
      const config = DIMENSIONS[dim];
      expect(config).toBeDefined();
      expect(config.name).toBeDefined();
      expect(config.emoji).toBeDefined();
      expect(config.leftLabel).toBeDefined();
      expect(config.rightLabel).toBeDefined();
      expect(config.comments.low).toBeDefined();
      expect(config.comments.medium).toBeDefined();
      expect(config.comments.high).toBeDefined();
    });
  });
});

describe('Data Integrity - Questions', () => {
  test('There are between 25 and 28 questions', () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(25);
    expect(QUESTIONS.length).toBeLessThanOrEqual(28);
  });

  test('All questions have required fields and 3-4 options', () => {
    QUESTIONS.forEach(q => {
      expect(q.id).toBeGreaterThan(0);
      expect(q.text.length).toBeGreaterThan(0);
      expect(Array.isArray(q.options)).toBe(true);
      expect(q.options.length).toBeGreaterThanOrEqual(3);
      expect(q.options.length).toBeLessThanOrEqual(4);
    });
  });

  test('Option scores only use valid dimensions', () => {
    const validDims = ['logic', 'signal', 'filter', 'focus', 'align'];
    
    QUESTIONS.forEach(q => {
      q.options.forEach(opt => {
        expect(opt.text.length).toBeGreaterThan(0);
        if (opt.scores) {
          Object.keys(opt.scores).forEach(dim => {
            expect(validDims.includes(dim)).toBe(true);
          });
        }
      });
    });
  });

  test('Every dimension is covered by at least 5 questions', () => {
    const coverage = {
      logic: 0, signal: 0, filter: 0, focus: 0, align: 0
    };
    
    QUESTIONS.forEach(q => {
      const qDims = new Set();
      q.options.forEach(opt => {
        if (opt.scores) {
          Object.keys(opt.scores).forEach(dim => qDims.add(dim));
        }
      });
      qDims.forEach(dim => coverage[dim]++);
    });
    
    Object.entries(coverage).forEach(([dim, count]) => {
      // Expect each dimension to be tested at least 5 times
      expect(count, `Dimension ${dim} only has ${count} coverage`).toBeGreaterThanOrEqual(5);
    });
  });
});
