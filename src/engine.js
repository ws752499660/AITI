import { MODELS, DIMENSIONS } from './data/models.js';
import { QUESTIONS } from './data/questions.js';

// --- State Management ---
let state = {
  questions: [],
  currentIndex: 0,
  scores: {
    logic: 0,
    signal: 0,
    filter: 0,
    focus: 0,
    align: 0
  },
  answers: []
};

// --- Question Utilities ---

// Fisher-Yates shuffle
export const shuffle = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const initQuiz = () => {
  state = {
    questions: shuffle(QUESTIONS),
    currentIndex: 0,
    scores: { logic: 0, signal: 0, filter: 0, focus: 0, align: 0 },
    answers: []
  };
  return state;
};

export const getCurrentQuestion = () => {
  return state.questions[state.currentIndex];
};

export const getTotalQuestions = () => {
  return state.questions.length;
};

export const recordAnswer = (optionIndex) => {
  const question = getCurrentQuestion();
  const option = question.options[optionIndex];
  
  // Record the answer for debugging/history
  state.answers.push({
    questionId: question.id,
    optionIndex
  });
  
  // Accumulate scores
  if (option.scores) {
    for (const [dim, value] of Object.entries(option.scores)) {
      if (state.scores[dim] !== undefined) {
        state.scores[dim] += value;
      }
    }
  }
  
  state.currentIndex++;
  
  return {
    isComplete: state.currentIndex >= state.questions.length,
    scores: { ...state.scores }
  };
};

export const getState = () => ({ ...state });

// --- Scoring & Matching Algorithms ---

// Helper to calculate the theoretical min/max possible points for a dimension based on the questions asked
export const calculateScoreBounds = (questions) => {
  const bounds = {
    logic: { min: 0, max: 0 },
    signal: { min: 0, max: 0 },
    filter: { min: 0, max: 0 },
    focus: { min: 0, max: 0 },
    align: { min: 0, max: 0 }
  };
  
  for (const q of questions) {
    const dimValues = { logic: [], signal: [], filter: [], focus: [], align: [] };
    
    // Collect all possible scores for each dimension in this question
    for (const opt of q.options) {
      for (const dim of Object.keys(bounds)) {
        dimValues[dim].push((opt.scores && opt.scores[dim]) || 0);
      }
    }
    
    // Add the min/max of this question to the total bounds
    for (const dim of Object.keys(bounds)) {
      bounds[dim].min += Math.min(...dimValues[dim]);
      bounds[dim].max += Math.max(...dimValues[dim]);
    }
  }
  
  return bounds;
};

// Normalize a raw score array to 1-10 range based on calculated bounds
export const normalizeScores = (rawScores, bounds) => {
  const normalized = {};
  
  for (const dim of Object.keys(rawScores)) {
    const raw = rawScores[dim];
    const { min, max } = bounds[dim];
    
    if (min === max) {
      normalized[dim] = 5; // Fallback if no variance
      continue;
    }
    
    // Map from [min, max] to [1, 10]
    let scaled = 1 + ((raw - min) / (max - min)) * 9;
    
    // Clamp between 1 and 10 and round
    normalized[dim] = Math.max(1, Math.min(10, Math.round(scaled)));
  }
  
  return normalized;
};

// Euclidean distance between two 5D vectors
export const calculateEuclideanDistance = (v1, v2) => {
  let sumSquaredDiffs = 0;
  for (const dim of Object.keys(v1)) {
    const diff = v1[dim] - v2[dim];
    sumSquaredDiffs += diff * diff;
  }
  return Math.sqrt(sumSquaredDiffs);
};

// Convert distance to a similarity percentage (roughly mapped, where dist=0 is 100% and dist=20 is ~50%)
export const distanceToPercentage = (distance) => {
  // Max possible distance between two [1..10] vectors in 5D is sqrt(5 * 9^2) ≈ 20.1
  const maxDist = 20.1;
  const percentage = 100 * (1 - (distance / maxDist));
  return Math.max(0, Math.min(100, Math.round(percentage)));
};

// Main matching function
export const calculateMatch = (rawScores, questions) => {
  // 1. Normalize scores
  const bounds = calculateScoreBounds(questions);
  const normalizedUserVector = normalizeScores(rawScores, bounds);
  
  // 2. Calculate distances to all models
  const modelDistances = MODELS.map(model => {
    const distance = calculateEuclideanDistance(normalizedUserVector, model.vector);
    const similarity = distanceToPercentage(distance);
    return {
      model,
      distance,
      similarity
    };
  });
  
  // 3. Sort by distance (closest first)
  modelDistances.sort((a, b) => a.distance - b.distance);
  
  const mainMatch = modelDistances[0];
  const subMatch = modelDistances[1];
  
  // 4. Generate dimension match data for UI
  const dimensionResults = Object.keys(DIMENSIONS).map(dim => {
    const score = normalizedUserVector[dim];
    const percentage = ((score - 1) / 9) * 100; // 1 -> 0%, 10 -> 100%
    
    const dimConfig = DIMENSIONS[dim];
    
    // Select comment based on tertiles
    let commentLevel = 'medium';
    if (score <= 3) commentLevel = 'low';
    if (score >= 8) commentLevel = 'high';
    
    return {
      id: dim,
      name: dimConfig.name,
      emoji: dimConfig.emoji,
      leftLabel: dimConfig.leftLabel,
      rightLabel: dimConfig.rightLabel,
      score,
      percentage,
      comment: dimConfig.comments[commentLevel]
    };
  });
  
  return {
    normalizedUserVector,
    mainMatch,
    subMatch,
    dimensionResults
  };
};

// Run the full calculation for the current state
export const finishQuiz = () => {
  return calculateMatch(state.scores, state.questions);
};
