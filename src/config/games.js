/**
 * 미니게임 레지스트리
 *
 * 새 미니게임을 추가할 때는 이 배열에 항목을 추가하세요.
 * 각 항목의 id는 Firestore activities/{classCode}_{id} 문서 키로 사용됩니다.
 */

import WordTypingGame    from '../pages/games/WordTypingGame'
import TypingGame        from '../pages/games/TypingGame'
import MathQuiz          from '../pages/games/MathQuiz'
import RaidTypingGame    from '../pages/games/RaidTypingGame'
import VocabGame         from '../pages/games/VocabGame'
import CountryQuizGame   from '../pages/games/CountryQuizGame'
import CountryQuizGame2  from '../pages/games/CountryQuizGame2'
import FlagQuizGame      from '../pages/games/FlagQuizGame'
import HistoryQuizGame    from '../pages/games/HistoryQuizGame'
import ProverbChosungGame from '../pages/games/ProverbChosungGame'
import IdiomChosungGame   from '../pages/games/IdiomChosungGame'
import WordMeaningGame   from '../pages/games/WordMeaningGame'
import ClozeGame         from '../pages/games/ClozeGame'
import ScienceQuizGame   from '../pages/games/ScienceQuizGame'
import VerbFormsGame     from '../pages/games/VerbFormsGame'
import OperatorOrderGame from '../pages/games/OperatorOrderGame'
import CardTenGame       from '../pages/games/CardTenGame'
import EstimateMakerGame, { starsNeeded } from '../pages/games/EstimateMakerGame'
// 레거시: 끝말잇기 (학생 난이도 문제로 비공개, 코드는 보존)
// import WordChainGame     from '../pages/games/WordChainGame'
// import WordChainGameEn   from '../pages/games/WordChainGameEn'
import LadybugGame       from '../pages/games/LadybugGame'
import SpaceDockingGame  from '../pages/games/SpaceDockingGame'
import ShapeRotationGame from '../pages/games/ShapeRotationGame'

export const GAMES = [
  {
    id:                'word-typing',
    name:              '낱말 타자',
    icon:              '🔤',
    description:       '레벨에 맞는 낱말 10개를 정확히 입력하세요!',
    duration:          '약 1분',
    color:             'bg-carnival-green',
    component:         WordTypingGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
  },
  {
    id:                'typing',
    name:              '문장 타자',
    icon:              '⌨️',
    description:       '레벨에 맞는 문장 5개를 정확하게 입력하세요!',
    duration:          '약 2분',
    color:             'bg-carnival-sky',
    component:         TypingGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
  },
  {
    id:                'math-quiz',
    name:              '사칙연산',
    icon:              '➗',
    description:       '선생님이 설정한 유형의 수학 문제 10개를 풀어보세요!',
    duration:          '약 3분',
    color:             'bg-carnival-purple',
    component:         MathQuiz,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0,
  },
  {
    id:                'vocab',
    name:              '영어 단어',
    icon:              '🇬🇧',
    description:       '선생님이 설정한 Unit의 단어 10개! 한글 뜻을 보고 영어로 타이핑하세요.',
    duration:          '약 3분',
    color:             'bg-blue-400',
    component:         VocabGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0,
  },
  {
    id:                'country-quiz',
    name:              '나라 수도',
    icon:              '🌍',
    description:       '세계 나라의 수도를 맞혀보세요! 국기를 보고 수도 이름을 입력하세요.',
    duration:          '약 3분',
    color:             'bg-emerald-400',
    component:         CountryQuizGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0,
  },
  {
    id:                'country-quiz-2',
    name:              '나라 수도 2',
    icon:              '🗺️',
    description:       '나라 수도 퀴즈 두 번째 세트! 새로운 나라들의 수도를 맞혀보세요.',
    duration:          '약 3분',
    color:             'bg-teal-400',
    component:         CountryQuizGame2,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0,
  },
  {
    id:                'flag-quiz',
    name:              '국기 퀴즈',
    icon:              '🚩',
    description:       '국기만 보고 어느 나라인지 맞혀보세요! 교사가 난이도(쉬움 50개국·어려움 100여 개국)를 정할 수 있어요.',
    duration:          '약 3분',
    color:             'bg-rose-400',
    component:         FlagQuizGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0,
  },
  {
    id:                'history-quiz',
    name:              '역사 퀴즈',
    icon:              '🏛️',
    description:       '한국사 문제를 초등 눈높이로! 교사가 고른 시대(선사~근현대)에서 10문제가 출제됩니다.',
    duration:          '약 3분',
    color:             'bg-amber-500',
    component:         HistoryQuizGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0.5,
  },
  {
    id:                'proverb-chosung',
    name:              '속담 초성 퀴즈',
    icon:              '📜',
    description:       '초성만 보고 속담을 완성하세요! 막히면 뜻과 첫 글자 힌트가 나와요.',
    duration:          '약 4분',
    color:             'bg-amber-400',
    component:         ProverbChosungGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0,
  },
  {
    id:                'idiom-chosung',
    name:              '사자성어 초성 퀴즈',
    icon:              '🀄',
    description:       '초성만 보고 사자성어를 완성하세요! 막히면 뜻과 한자 힌트가 나와요.',
    duration:          '약 4분',
    color:             'bg-rose-400',
    component:         IdiomChosungGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0,
  },
  {
    id:                'word-meaning',
    name:              '동형어·다의어',
    icon:              '📚',
    description:       '두 문장 속 같은 낱말이 동형어(동음이의어)인지 다의어인지 맞혀보세요!',
    duration:          '약 3분',
    color:             'bg-indigo-400',
    component:         WordMeaningGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0.6,
  },
  {
    id:                'cloze',
    name:              '문해력 빈칸 퀴즈',
    icon:              '📖',
    description:       '문장 속 빈칸에 알맞은 낱말을 골라요! 국립국어원 등급별 어휘로 만든 문맥 추론 퀴즈입니다.',
    duration:          '약 3분',
    color:             'bg-violet-500',
    component:         ClozeGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0.5,
  },
  {
    id:                'science-quiz',
    name:              '과학 상식 퀴즈',
    icon:              '🔬',
    description:       '초등 과학 상식을 재미있게! 교사가 고른 영역(물질·생명·지구·에너지·생활상식)에서 10문제가 출제됩니다.',
    duration:          '약 3분',
    color:             'bg-cyan-500',
    component:         ScienceQuizGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0.5,
  },
  {
    id:                'verb-forms',
    name:              '동사 변화',
    icon:              '🔁',
    description:       '영어 불규칙 동사의 현재·과거·과거분사형을 익혀요! 객관식과 타이핑 중 난이도를 고를 수 있어요.',
    duration:          '약 3분',
    color:             'bg-fuchsia-400',
    component:         VerbFormsGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0.4,
  },
  {
    id:                'operator-order',
    name:              '연산 순서',
    icon:              '🧮',
    description:       '식을 계산하는 순서대로 연산자를 클릭하세요! 5문제를 모두 맞혀야 포인트를 받아요.',
    duration:          '약 3분',
    color:             'bg-cyan-500',
    component:         OperatorOrderGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
  },
  {
    id:                'card-ten',
    name:              '10 만들기 카드 대결',
    icon:              '🃏',
    description:       '컴퓨터와 카드 대결! 0~9 카드를 최대 3장 뒤집어 합을 10에 가장 가깝게 만들어요. 남은 숫자를 보고 뽑을지 멈출지 전략을 세워요.',
    duration:          '약 3분',
    color:             'bg-pink-500',
    component:         CardTenGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
  },
  {
    id:                'estimate-maker',
    name:              '어림 만들기',
    icon:              '📏',
    description:       '주어진 길이·각도·넓이를 자 없이 눈대중으로 만들어요! 문제는 매번 무작위로 나오고, 목표에 가까울수록 별을 받아요.',
    duration:          '약 3분',
    color:             'bg-orange-400',
    component:         EstimateMakerGame,
    defaultDailyLimit: 5,
    defaultPoints:     10,
    defaultPassRatio:  0.4,
  },
  // ── 레거시: 끝말잇기 (학생 난이도 문제로 비공개) ──
  // 다시 살리려면 위 import 2줄과 아래 항목의 주석을 해제하세요.
  // {
  //   id:                'word-chain-ko',
  //   name:              '끝말잇기 (한글)',
  //   icon:              '🔗',
  //   description:       '컴퓨터와 끝말잇기 대결! 제한 시간 안에 단어를 이어 목표 개수를 달성하세요. 두음법칙도 인정됩니다.',
  //   duration:          '약 3분',
  //   color:             'bg-lime-500',
  //   component:         WordChainGame,
  //   defaultDailyLimit: 5,
  //   defaultPoints:     10,
  // },
  // {
  //   id:                'word-chain-en',
  //   name:              'Word Chain (영어)',
  //   icon:              '🔠',
  //   description:       '영어 끝말잇기! 단어의 마지막 알파벳으로 시작하는 단어를 제한 시간 안에 이어가세요.',
  //   duration:          '약 3분',
  //   color:             'bg-sky-500',
  //   component:         WordChainGameEn,
  //   defaultDailyLimit: 5,
  //   defaultPoints:     10,
  // },
  {
    id:                'ladybug',
    name:              '무당벌레 무늬',
    icon:              '🐞',
    description:       '좌표를 입력해 목표 무늬를 완성하세요! 5단계를 모두 클리어해야 포인트를 받을 수 있어요.',
    duration:          '약 5분',
    color:             'bg-red-400',
    component:         LadybugGame,
    defaultDailyLimit: 3,
    defaultPoints:     15,
  },
  {
    id:                'space-docking',
    name:              '우주 도킹',
    icon:              '🚀',
    description:       '우주선 모듈의 방향을 맞춰 도킹하세요! 10·15·20단계마다 포인트가 쌓입니다.',
    duration:          '약 5분',
    color:             'bg-gradient-to-r from-slate-800 to-cyan-900',
    component:         SpaceDockingGame,
    defaultDailyLimit: 3,
    defaultPoints:     15,
  },
  {
    id:                'shape-rotation',
    name:              '도형 돌리기',
    icon:              '🌀',
    description:       '사진을 16조각으로 나눠 돌려놓은 퍼즐! 90°·180°·270° 돌아간 조각을 클릭해서 모두 바른 방향으로 맞춰보세요.',
    duration:          '약 5분',
    color:             'bg-blue-500',
    component:         ShapeRotationGame,
    defaultDailyLimit: 3,
    defaultPoints:     15,
  },
  {
    id:                'raid-typing',
    name:              '학급 레이드',
    icon:              '🐉',
    description:       '학급 전체가 힘을 합쳐 보스를 물리쳐요! 그라운드 드래곤이 함께 싸웁니다.',
    duration:          '약 5분',
    color:             'bg-gradient-to-r from-purple-600 to-indigo-600',
    component:         RaidTypingGame,
    defaultDailyLimit: 1,
    defaultPoints:     20,
  },
]

export function getGame(id) {
  return GAMES.find(g => g.id === id)
}

// ── 포인트 합격선 ──────────────────────────────────────────────
// 점수가 정답 비율로 나오는 게임만 defaultPassRatio를 가진다 (0 = 합격선 없음).
// 완주형(타자·레이드·퍼즐)·올오어낫싱형(연산 순서·카드·도킹)은 해당 없음.
// 기본값은 실제 플레이 기록(2026-11)에서 15초 안에 찍은 판과 찬찬히 푼 판을 비교해 정했다.

export function supportsPassRatio(game) {
  return game?.defaultPassRatio !== undefined
}

/** 교사 설정값 → 없으면 게임 기본값 → 없으면 0 */
export function getPassRatio(game, activity) {
  if (!supportsPassRatio(game)) return 0
  return activity?.passRatio ?? game.defaultPassRatio
}

/** 학생에게 보여줄 합격선 문구. 어림 만들기는 게임 안에서 별로 채점하므로 별 개수로 */
export function formatPassLine(game, ratio) {
  if (game?.id === 'estimate-maker') return `별 ${starsNeeded(ratio)}개`
  return `정답 ${Math.round(ratio * 100)}%`
}
