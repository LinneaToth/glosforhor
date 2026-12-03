import { useCallback, useMemo, useReducer } from 'react';
import type { WordPair } from '../weeks/types';
import { grade, POINTS, type Grade } from './grading';
import { buildQuestions, type Question, type QuizOptions } from './questions';

export interface AnswerRecord {
  question: Question;
  given: string;
  grade: Grade;
}

interface State {
  questions: Question[];
  index: number;
  answers: AnswerRecord[];
  /** Svaret på aktuell fråga, visas som återkoppling tills eleven går vidare. */
  pending: AnswerRecord | null;
}

type Action = { type: 'answer'; given: string } | { type: 'next' } | { type: 'restart'; questions: Question[] };

function init(questions: Question[]): State {
  return { questions, index: 0, answers: [], pending: null };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'answer': {
      const question = state.questions[state.index];
      if (!question || state.pending) return state;
      const result =
        question.kind === 'choice'
          ? action.given === question.answer
            ? { verdict: 'correct' as const, points: POINTS.correct }
            : { verdict: 'wrong' as const, points: POINTS.wrong }
          : grade(action.given, question.accepted);
      return { ...state, pending: { question, given: action.given, grade: result } };
    }
    case 'next':
      if (!state.pending) return state;
      return { ...state, answers: [...state.answers, state.pending], pending: null, index: state.index + 1 };
    case 'restart':
      return init(action.questions);
  }
}

export function useQuiz(words: readonly WordPair[], { answerIn }: QuizOptions = {}) {
  const [state, dispatch] = useReducer(reducer, words, (w) => init(buildQuestions(w, { answerIn })));

  const answer = useCallback((given: string) => dispatch({ type: 'answer', given }), []);
  const next = useCallback(() => dispatch({ type: 'next' }), []);
  const restart = useCallback(
    () => dispatch({ type: 'restart', questions: buildQuestions(words, { answerIn }) }),
    [words, answerIn],
  );

  const score = useMemo(() => state.answers.reduce((sum, a) => sum + a.grade.points, 0), [state.answers]);

  return {
    question: state.questions[state.index] as Question | undefined,
    position: state.index + 1,
    total: state.questions.length,
    pending: state.pending,
    answers: state.answers,
    score,
    done: state.index >= state.questions.length,
    answer,
    next,
    restart,
  };
}
