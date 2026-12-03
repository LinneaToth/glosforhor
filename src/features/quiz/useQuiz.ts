import { useCallback, useMemo, useReducer } from 'react';
import type { WordPair } from '../weeks/types';
import { playChime } from '../../lib/sound';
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

type Action = { type: 'answer'; given: string; grade: Grade } | { type: 'next' } | { type: 'restart'; questions: Question[] };

/** Rättar ett svar på en fråga, oavsett frågetyp. */
export function gradeAnswer(question: Question, given: string): Grade {
  if (question.kind === 'typed') return grade(given, question.accepted);
  const verdict = given === question.answer ? 'correct' : 'wrong';
  return { verdict, points: POINTS[verdict] };
}

function init(questions: Question[]): State {
  return { questions, index: 0, answers: [], pending: null };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'answer': {
      const question = state.questions[state.index];
      if (!question || state.pending) return state;
      return { ...state, pending: { question, given: action.given, grade: action.grade } };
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

  const current = state.pending ? undefined : state.questions[state.index];
  const answer = useCallback(
    (given: string) => {
      if (!current) return;
      // Spelas direkt i elevens klick/submit, så att Safari tillåter ljudet.
      const result = gradeAnswer(current, given);
      if (result.verdict !== 'wrong') playChime(result.verdict);
      dispatch({ type: 'answer', given, grade: result });
    },
    [current],
  );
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
