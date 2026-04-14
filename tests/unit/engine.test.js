import { expect, test, describe } from 'vitest';
import { 
  calculateScoreBounds, 
  normalizeScores, 
  calculateEuclideanDistance,
  distanceToPercentage,
  calculateMatch
} from '../../src/engine.js';
import { MODELS } from '../../src/data/models.js';

describe('Engine - Math & Normalization', () => {
  const mockQuestions = [
    {
      id: 1,
      options: [
        { scores: { logic: -3, signal: +2 } }, // Min logic: -3, Max signal: +2
        { scores: { logic: +3, filter: -1 } }  // Max logic: +3, Min filter: -1
      ]
    },
    {
      id: 2,
      options: [
        { scores: { logic: -2, signal: -2 } }, // Min logic: -2, Min signal: -2
        { scores: { logic: +2, filter: +2 } }  // Max logic: +2, Max filter: +2
      ]
    }
  ];

  test('calculateScoreBounds finds correct min/max ranges', () => {
    const bounds = calculateScoreBounds(mockQuestions);
    
    // Q1 logic: [-3, 3], Q2 logic: [-2, 2] -> Total min: -5, Total max: +5
    expect(bounds.logic).toEqual({ min: -5, max: 5 });
    
    // Q1 signal: [0, 2], Q2 signal: [-2, 0] -> Total min: -2, Total max: 2
    expect(bounds.signal).toEqual({ min: -2, max: 2 });
    
    // Q1 filter: [-1, 0], Q2 filter: [0, 2] -> Total min: -1, Total max: 2
    expect(bounds.filter).toEqual({ min: -1, max: 2 });
    
    // Undefined scores should be 0
    expect(bounds.focus).toEqual({ min: 0, max: 0 });
    expect(bounds.align).toEqual({ min: 0, max: 0 });
  });

  test('normalizeScores maps to 1-10 range', () => {
    const bounds = {
      logic: { min: -10, max: 10 },
      signal: { min: 0, max: 20 },
      filter: { min: -5, max: -1 },
      focus: { min: 0, max: 0 }, // Edge case: no variance
      align: { min: -20, max: 20 }
    };

    const rawScores = {
      logic: -10, // Min -> 1
      signal: 20, // Max -> 10
      filter: -3, // Mid -> 5.5 -> 6
      focus: 0,   // No variance -> 5
      align: 0    // Mid -> 5.5 -> 6
    };

    const normalized = normalizeScores(rawScores, bounds);
    
    expect(normalized.logic).toBe(1);
    expect(normalized.signal).toBe(10);
    expect(normalized.filter).toBe(6);
    expect(normalized.focus).toBe(5);
    expect(normalized.align).toBe(6); // 1 + ((0 - -20)/(40)) * 9 = 1 + 0.5*9 = 5.5 -> 6
  });

  test('calculateEuclideanDistance computes correct distance', () => {
    const v1 = { a: 1, b: 2, c: 3 };
    const v2 = { a: 4, b: 6, c: 3 };
    // Diff: 3, 4, 0 -> squared: 9, 16, 0 -> sum: 25 -> sqrt: 5
    const dist = calculateEuclideanDistance(v1, v2);
    expect(dist).toBe(5);
  });

  test('distanceToPercentage converts distance appropriately', () => {
    expect(distanceToPercentage(0)).toBe(100);
    expect(distanceToPercentage(20.1)).toBe(0);
    expect(distanceToPercentage(10.05)).toBe(50);
  });
});

describe('Engine - Matching Logic', () => {
  const mockModels = MODELS;
  
  test('calculateMatch correctly finds main and sub matches', () => {
    // Generate mock questions that would create [0, 10] theoretical bounds for all 5 dimensions
    // to make our raw score normalization predictable
    const generateMockBoundsQuestions = () => {
      return [{
        id: 1,
        options: [
          { scores: { logic: 0, signal: 0, filter: 0, focus: 0, align: 0 } },
          { scores: { logic: 10, signal: 10, filter: 10, focus: 10, align: 10 } }
        ]
      }];
    };

    // If raw is 0, norm is 1. If raw is 10, norm is 10.
    // Let's create a user vector that exactly matches Grok
    // Grok vector: { logic: 4, signal: 8, filter: 10, focus: 6, align: 10 }
    // Convert to raw scores needed for these norm values: raw = (norm - 1) / 9 * 10
    const rawToMatchGrok = {
      logic: (3/9)*10, // ~3.33 -> maps to norm 4
      signal: (7/9)*10, // ~7.77 -> maps to norm 8
      filter: 10,       // -> maps to norm 10
      focus: (5/9)*10,  // ~5.55 -> maps to norm 6
      align: 10         // -> maps to norm 10
    };

    const matchData = calculateMatch(rawToMatchGrok, generateMockBoundsQuestions());
    
    expect(matchData.mainMatch.model.id).toBe('grok');
    expect(matchData.mainMatch.distance).toBeLessThan(1); // Should be very close
    
    // Sub match should be next closest
    expect(matchData.subMatch).toBeDefined();
    expect(matchData.subMatch.model.id).not.toBe('grok');
    
    // dimensionResults should have all 5 dimensions with correct structure
    expect(matchData.dimensionResults).toHaveLength(5);
    expect(matchData.dimensionResults[0]).toHaveProperty('score');
    expect(matchData.dimensionResults[0]).toHaveProperty('percentage');
    expect(matchData.dimensionResults[0]).toHaveProperty('comment');
  });
});
