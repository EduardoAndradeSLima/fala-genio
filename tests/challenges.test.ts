import { describe, expect, it } from 'vitest';
import { challenges, getChallenge } from '../app/data/challenges';

describe('desafios e quiz', () => {
  it('inclui os sete desafios solicitados com respostas e explicações', () => {
    expect(challenges).toHaveLength(7);
    for (const challenge of challenges) {
      expect(challenge.questions.length).toBeGreaterThanOrEqual(4);
      for (const question of challenge.questions) {
        expect(question.options[question.correct]).toBeTruthy();
        expect(question.explanation.length).toBeGreaterThan(25);
      }
    }
  });

  it('usa o desafio diário como fallback para uma rota inválida', () => {
    expect(getChallenge('inexistente').id).toBe('grandes-descobertas');
  });
});
