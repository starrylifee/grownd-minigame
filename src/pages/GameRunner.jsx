import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { useAuth }                from '../context/AuthContext'
import { getActivity, getTodayPlayCount, saveGameScore, savePlayRound, getClass, isWeekendKST, consumePlayAttempt } from '../lib/firestore'
import { awardPoints }            from '../lib/growndApi'
import { getGame, getPassRatio, formatPassLine } from '../config/games'
import ActivityPasswordModal      from '../components/ActivityPasswordModal'
import PointRewardModal           from '../components/PointRewardModal'

export default function GameRunner() {
  const { gameId }  = useParams()
  const navigate    = useNavigate()
  const { student } = useAuth()

  const game = getGame(gameId)

  const [activity, setActivity]           = useState(null)
  const [needPassword, setNeedPassword]   = useState(false)
  const [passwordOk, setPasswordOk]       = useState(false)
  const [result, setResult]               = useState(null)
  const [awarding, setAwarding]           = useState(false)
  const [limitReached, setLimitReached]   = useState(null)   // { count, limit }
  const [isPracticeMode, setIsPracticeMode] = useState(false) // 연습 모드
  const [weekendLocked, setWeekendLocked] = useState(false)  // 주말 잠금
  const consumed = useRef(false)                             // 시작 차감 1회 보장

  useEffect(() => {
    if (!game) { navigate('/student/lobby'); return }
    async function load() {
      // 주말 잠금 체크 (로비를 거치지 않고 주소로 직접 들어와도 차단)
      const classData = await getClass(student.classCode)
      if (classData?.weekendLock && isWeekendKST()) { setWeekendLocked(true); return }

      const act = await getActivity(student.classCode, gameId)
      if (!act?.enabled) { navigate('/student/lobby'); return }

      const dailyLimit = act.dailyLimit ?? game.defaultDailyLimit ?? 5
      const count      = await getTodayPlayCount(student.classCode, gameId, student.studentCode)

      setActivity(act)

      if (count >= dailyLimit) {
        if (act.practiceMode) {
          // 교사가 연습 모드 허용 → 포인트 없이 플레이 가능
          setIsPracticeMode(true)
        } else {
          // 연습 모드 미허용 → 접속 차단
          setLimitReached({ count, limit: dailyLimit })
          return
        }
      }

      if (act.activityPassword) setNeedPassword(true)
      else setPasswordOk(true)
    }
    load()
  }, [gameId])

  // 게임 입장(비밀번호 통과) 시점에 횟수 차감 — 중간에 꺼도 차감 유지
  useEffect(() => {
    if (!passwordOk || !activity || isPracticeMode || consumed.current) return
    consumed.current = true
    const dailyLimit = activity.dailyLimit ?? game.defaultDailyLimit ?? 5
    consumePlayAttempt(student.classCode, gameId, student.studentCode, dailyLimit)
      .then(ok => {
        if (!ok) {
          // 다른 탭 등에서 이미 한도를 다 쓴 경우
          if (activity.practiceMode) setIsPracticeMode(true)
          else setLimitReached({ count: dailyLimit, limit: dailyLimit })
        }
      })
      .catch(() => {}) // 차감 실패(네트워크 등)해도 게임은 진행 — 포인트 한도는 서버가 지킨다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passwordOk, activity])

  async function handleComplete(gameResult) {
    // 회차 기록 저장 (연습 모드 포함)
    savePlayRound(student.classCode, gameId, student.studentCode, {
      scoreRatio:     gameResult?.scoreRatio ?? 1,
      completionTime: gameResult?.completionTime,
      score:          gameResult?.score,
      isPractice:     isPracticeMode,
    }).catch(() => {})

    // 연습 모드: 포인트 지급 없이 바로 완료
    if (isPracticeMode) {
      setResult({ points: 0, message: '연습 완료! 💪 오늘 도전 횟수를 모두 썼지만 연습은 계속할 수 있어요.' })
      return
    }

    // scoreRatio = 0: 마일스톤 미달성 → API 호출 없이 0포인트 완료
    if (gameResult?.scoreRatio === 0) {
      setResult({ points: 0, message: '아직 포인트 조건을 달성하지 못했어요. 다시 도전해 보세요!' })
      return
    }

    // 합격선 미달 (찍기 방지) → API 호출 없이 0포인트 완료
    const passRatio = getPassRatio(game, activity)
    const ratio     = gameResult?.scoreRatio
    if (passRatio > 0 && typeof ratio === 'number' && ratio + 1e-9 < passRatio) {
      setResult({
        points:  0,
        message: `이번 판은 ${formatPassLine(game, ratio)}예요. ${formatPassLine(game, passRatio)} 이상이면 포인트를 받아요. 다시 도전해 보세요!`,
      })
      return
    }

    setAwarding(true)
    try {
      const res = await awardPoints(
        student.classCode,
        student.studentCode,
        gameId,
        gameResult?.scoreRatio,
      )
      const finalPoints = res.points ?? activity.pointsPerCompletion
      // 리더보드 저장 (실패해도 무시)
      saveGameScore(
        student.classCode, gameId,
        student.studentCode, student.name,
        gameResult?.scoreRatio ?? 1,
        finalPoints,
        gameResult?.completionTime,
        gameResult?.score,
      ).catch(() => {})
      setResult({
        points:  finalPoints,
        message: res.message ?? '포인트가 지급됐어요!',
      })
    } catch (err) {
      const code = err?.code || ''
      if (code.includes('resource-exhausted')) {
        setResult({ points: 0, message: '오늘 플레이 횟수를 모두 사용했어요! 내일 다시 도전하세요 🌙' })
      } else {
        setResult({ points: activity?.pointsPerCompletion ?? 0, message: '포인트 지급 중 오류가 발생했습니다.' })
      }
    } finally {
      setAwarding(false)
    }
  }

  // 주말 잠금
  if (weekendLocked) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="card w-full max-w-sm text-center py-10 space-y-4">
          <div className="text-5xl">🌤️</div>
          <h2 className="text-xl font-black text-carnival-navy">주말에는 쉬어요!</h2>
          <p className="text-carnival-navy/60 text-sm">
            토요일·일요일에는 게임이 잠겨 있어요.<br />월요일에 다시 만나요 👋
          </p>
          <button
            onClick={() => navigate('/student/lobby')}
            className="btn-primary w-full"
          >
            로비로 돌아가기
          </button>
        </div>
      </div>
    )
  }

  // 로딩 중
  if (!game || !activity) {
    return (
      <div className="min-h-screen flex items-center justify-center text-4xl animate-bounce-slow">🎡</div>
    )
  }

  // 일일 횟수 초과 + 연습 모드 미허용 → 접속 차단
  if (limitReached) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="card w-full max-w-sm text-center py-10 space-y-4">
          <div className="text-5xl">🌙</div>
          <h2 className="text-xl font-black text-carnival-navy">오늘은 끝!</h2>
          <p className="text-carnival-navy/60 text-sm">
            오늘 <strong>{game.name}</strong>을 이미<br />
            <strong className="text-carnival-coral">{limitReached.count}번</strong> 플레이했어요.
          </p>
          <p className="text-carnival-navy/40 text-xs">
            하루 최대 {limitReached.limit}번까지 포인트를 받을 수 있어요.
          </p>
          <button
            onClick={() => navigate('/student/lobby')}
            className="btn-primary w-full"
          >
            로비로 돌아가기
          </button>
        </div>
      </div>
    )
  }

  const GameComponent = game.component

  return (
    <>
      {/* 활동 비밀번호 모달 */}
      {needPassword && !passwordOk && (
        <ActivityPasswordModal
          correctPassword={activity.activityPassword}
          onSuccess={() => setPasswordOk(true)}
          onCancel={() => navigate('/student/lobby')}
        />
      )}

      {/* 포인트 지급 결과 모달 */}
      {result && (
        <PointRewardModal
          points={result.points}
          message={result.message}
          onClose={() => navigate('/student/lobby')}
        />
      )}

      {/* 로딩 (지급 중) */}
      {awarding && (
        <div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center">
          <div className="card text-center p-8">
            <div className="text-4xl animate-bounce-slow mb-3">🌱</div>
            <p className="font-bold">포인트 지급 중...</p>
          </div>
        </div>
      )}

      {/* 연습 모드 배너 */}
      {isPracticeMode && passwordOk && !result && (
        <div className="fixed top-0 inset-x-0 z-30 bg-amber-400 text-amber-900 text-center text-sm font-bold py-2 px-4 shadow">
          ✏️ 연습 모드 — 오늘 도전 횟수를 모두 사용했어요. 이 플레이는 포인트가 지급되지 않아요.
        </div>
      )}

      {/* 게임 컴포넌트 */}
      {passwordOk && !result && !awarding && (
        <GameComponent
          activityId={`${student.classCode}_${gameId}`}
          activity={activity}
          passRatio={isPracticeMode ? 0 : getPassRatio(game, activity)}
          onComplete={handleComplete}
          onExit={() => navigate('/student/lobby')}
        />
      )}
    </>
  )
}
