import { useState, useEffect } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const TYPES = {
  1: {
    name: "개혁가",
    en: "The Reformer",
    emoji: "⚖️",
    color: "#C8A951",
    core: "원칙적이고 목적의식이 뚜렷한 유형",
    desire: "선하고 올바른 사람이 되는 것",
    fear: "나쁘거나 결함 있는 존재가 되는 것",
    motivation: "높은 기준을 유지하고 세상을 개선하려 한다",
    strength: "성실함, 책임감, 정직함, 자기 훈련",
    weakness: "완벽주의, 비판적 성향, 경직성, 분노 억제",
    growth: "자신과 타인에게 더 관대해지는 법을 배우세요. 완벽함보다 '충분히 좋음'을 수용하면 내면의 평화를 얻을 수 있습니다.",
    stress: "4번 유형처럼 감정적·자기비판적이 됨",
    integration: "7번 유형처럼 자발적이고 유쾌해짐",
    famous: "간디, 마거릿 대처, 앨 고어",
  },
  2: {
    name: "조력자",
    en: "The Helper",
    emoji: "💛",
    color: "#D4826A",
    core: "따뜻하고 타인을 배려하는 유형",
    desire: "사랑받고 필요한 존재가 되는 것",
    fear: "사랑받지 못하거나 원치 않는 존재가 되는 것",
    motivation: "타인의 필요를 채우고 관계를 소중히 여김",
    strength: "공감 능력, 너그러움, 관계 형성, 직관적 이해",
    weakness: "타인 의존, 자기 필요 무시, 조종 성향, 집착",
    growth: "자신의 필요와 감정도 중요하게 여기세요. 진정한 도움은 스스로를 사랑하는 것에서 시작됩니다.",
    stress: "8번 유형처럼 지배적·대립적이 됨",
    integration: "4번 유형처럼 자기 성찰적이고 창의적이 됨",
    famous: "테레사 수녀, 오프라 윈프리, 엘리자베스 테일러",
  },
  3: {
    name: "성취자",
    en: "The Achiever",
    emoji: "🏆",
    color: "#B8860B",
    core: "적응력 있고 성공 지향적인 유형",
    desire: "가치 있고 성공적인 사람이 되는 것",
    fear: "가치 없거나 실패한 존재가 되는 것",
    motivation: "목표 달성과 성공적인 이미지 유지",
    strength: "추진력, 효율성, 실용성, 자신감, 목표 지향",
    weakness: "이미지 집착, 경쟁심, 진실성 부족, 일 중독",
    growth: "성과보다 진정성에 집중하세요. 당신의 가치는 성공이 아닌 존재 자체에 있습니다.",
    stress: "9번 유형처럼 무기력해지고 무관심해짐",
    integration: "6번 유형처럼 헌신적이고 협력적이 됨",
    famous: "오바마, 테일러 스위프트, 톰 크루즈",
  },
  4: {
    name: "개인주의자",
    en: "The Individualist",
    emoji: "🎨",
    color: "#8B6EC8",
    core: "내성적이고 감성적이며 자기 인식이 강한 유형",
    desire: "자신만의 정체성과 의미를 찾는 것",
    fear: "정체성이 없거나 개인적 중요성이 없는 것",
    motivation: "진정성 있는 자기표현과 깊은 감정 경험",
    strength: "창의성, 깊은 감수성, 공감 능력, 심미안",
    weakness: "멜랑꼴리, 자기 집착, 질투, 현실 도피",
    growth: "현재의 아름다움을 발견하세요. 결핍보다 지금 가진 것에 감사할 때 창의성이 꽃핍니다.",
    stress: "2번 유형처럼 과도하게 의존적이 됨",
    integration: "1번 유형처럼 원칙적이고 생산적이 됨",
    famous: "버지니아 울프, 조니 뎁, 프린스",
  },
  5: {
    name: "탐구자",
    en: "The Investigator",
    emoji: "🔭",
    color: "#4A90D9",
    core: "통찰력 있고 고독을 즐기는 유형",
    desire: "유능하고 지식이 풍부한 사람이 되는 것",
    fear: "무능하거나 도움이 안 되는 존재가 되는 것",
    motivation: "지식 습득과 세상 이해를 통한 자립",
    strength: "분석력, 객관성, 집중력, 독창적 사고",
    weakness: "고립, 감정 단절, 탐욕적 지식 축적, 현실 회피",
    growth: "지식을 행동과 연결하세요. 세상에 참여하는 것이 진정한 지혜의 시작입니다.",
    stress: "7번 유형처럼 산만하고 충동적이 됨",
    integration: "8번 유형처럼 자신감 있고 행동력 있어짐",
    famous: "알베르트 아인슈타인, 빌 게이츠, 스티브 잡스",
  },
  6: {
    name: "충성가",
    en: "The Loyalist",
    emoji: "🛡️",
    color: "#5B8A3C",
    core: "헌신적이고 안전 지향적인 유형",
    desire: "안전하고 지지받는 것",
    fear: "지지 없이 혼자 남겨지는 것",
    motivation: "신뢰할 수 있는 관계와 시스템 구축",
    strength: "책임감, 충성심, 용기, 협력, 문제 예측",
    weakness: "불안, 의심, 우유부단, 권위에 대한 양가감정",
    growth: "내면의 지혜와 자신을 신뢰하세요. 두려움이 아닌 용기에서 행동할 때 진정한 안전을 얻습니다.",
    stress: "3번 유형처럼 경쟁적이고 이미지 집착적이 됨",
    integration: "9번 유형처럼 평화롭고 여유로워짐",
    famous: "톰 행크스, 엘렌 드제네러스, 조지 H.W. 부시",
  },
  7: {
    name: "열정가",
    en: "The Enthusiast",
    emoji: "✨",
    color: "#E8A030",
    core: "바쁘고 변화를 즐기는 다재다능한 유형",
    desire: "행복하고 만족스러운 삶을 사는 것",
    fear: "고통이나 결핍을 경험하는 것",
    motivation: "즐거운 경험 추구와 고통 회피",
    strength: "낙관주의, 창의성, 적응력, 열정, 다재다능",
    weakness: "충동성, 집중력 부족, 회피 성향, 약속 불이행",
    growth: "어려움과 불편함을 받아들이세요. 고통을 피하지 않을 때 더 깊은 기쁨을 경험할 수 있습니다.",
    stress: "1번 유형처럼 완벽주의적이고 비판적이 됨",
    integration: "5번 유형처럼 집중력 있고 통찰력 있어짐",
    famous: "로빈 윌리엄스, 일론 머스크, 미켈란젤로",
  },
  8: {
    name: "도전자",
    en: "The Challenger",
    emoji: "⚡",
    color: "#C0392B",
    core: "강력하고 지배적이며 자기 주장이 강한 유형",
    desire: "스스로를 보호하고 자신의 삶을 통제하는 것",
    fear: "타인에 의해 통제되거나 해를 입는 것",
    motivation: "힘과 자율성 유지, 약자 보호",
    strength: "자신감, 결단력, 보호 본능, 리더십, 정직함",
    weakness: "지배욕, 대립적 성향, 감정 억제, 과도한 통제",
    growth: "취약함도 힘의 한 형태임을 인정하세요. 마음을 열 때 진정한 영향력을 얻습니다.",
    stress: "5번 유형처럼 고립되고 철수적이 됨",
    integration: "2번 유형처럼 따뜻하고 타인을 배려하게 됨",
    famous: "마틴 루터 킹, 처칠, 크웬틴 타란티노",
  },
  9: {
    name: "평화주의자",
    en: "The Peacemaker",
    emoji: "☮️",
    color: "#5DADE2",
    core: "수용적이고 안정을 추구하는 유형",
    desire: "내면의 평화와 주변의 화합",
    fear: "갈등이나 분리를 경험하는 것",
    motivation: "화합 유지와 갈등 회피",
    strength: "인내심, 포용력, 중재 능력, 안정감, 개방성",
    weakness: "우유부단, 자기 망각, 고집, 수동적 공격성",
    growth: "자신의 목소리를 내세요. 당신의 존재와 의견은 소중합니다. 갈등도 성장의 기회입니다.",
    stress: "6번 유형처럼 불안하고 걱정이 많아짐",
    integration: "3번 유형처럼 자신감 있고 목표 지향적이 됨",
    famous: "달라이 라마, 오드리 헵번, 넬슨 만델라",
  },
};

const WINGS = {
  "1w2": { name: "이상주의자", desc: "1번의 원칙과 2번의 따뜻함이 결합. 사람들을 개선하고 돕고자 하는 강한 욕구를 가집니다. 개혁을 추구하면서도 공동체와 관계를 중시하며, 교사나 사회 개혁가 유형에 많습니다." },
  "1w9": { name: "수도자", desc: "1번의 원칙과 9번의 평온함이 결합. 조용하고 객관적으로 옳고 그름을 판단합니다. 철학자나 학자 유형에 많으며, 내면의 확신을 갖되 조용히 행동합니다." },
  "2w1": { name: "봉사자", desc: "2번의 따뜻함과 1번의 원칙이 결합. 더 이타적이고 윤리적인 도움을 추구합니다. 사회적 사명감을 갖고 돕는 유형으로 간호사, 사회복지사 유형에 많습니다." },
  "2w3": { name: "주최자", desc: "2번의 따뜻함과 3번의 성취욕이 결합. 사람들과 어울리고 그들을 이끄는 것을 좋아합니다. 매력적이고 사교적이며 사람들의 주목을 즐깁니다." },
  "3w2": { name: "매력가", desc: "3번의 성취욕과 2번의 친화력이 결합. 사람들에게 호감을 사면서 성공하려 합니다. 카리스마 있고 사교적이며 팀을 이끄는 리더 유형에 많습니다." },
  "3w4": { name: "전문가", desc: "3번의 성취욕과 4번의 독창성이 결합. 단순한 성공보다 자신만의 방식으로 탁월함을 추구합니다. 예술계나 전문직에서 독보적인 존재감을 발휘합니다." },
  "4w3": { name: "귀족", desc: "4번의 깊이와 3번의 성취욕이 결합. 자신의 감수성을 무대 위에서 표현하고 인정받으려 합니다. 배우나 음악가 등 퍼포밍 아티스트 유형에 많습니다." },
  "4w5": { name: "보헤미안", desc: "4번의 감수성과 5번의 탐구력이 결합. 더 내향적이고 지적이며 독창적인 방식으로 세상을 탐구합니다. 철학자적 예술가, 작가 유형에 많습니다." },
  "5w4": { name: "이콘클라스트", desc: "5번의 분석력과 4번의 감수성이 결합. 지식과 감정 세계 모두를 깊이 탐구합니다. 예술적 감각을 지닌 학자이며 독창적인 이론가 유형에 많습니다." },
  "5w6": { name: "문제 해결사", desc: "5번의 분석력과 6번의 충성심이 결합. 안전을 위한 지식 추구에 집중합니다. 실용적인 전문가로 엔지니어나 과학자 유형에 많습니다." },
  "6w5": { name: "방어자", desc: "6번의 충성심과 5번의 분석력이 결합. 더 내향적이고 지적이며 독립적입니다. 깊은 연구로 신뢰를 쌓으며 전략가 유형에 많습니다." },
  "6w7": { name: "동료", desc: "6번의 충성심과 7번의 활기가 결합. 더 외향적이고 유머러스하며 사교적입니다. 팀 플레이어로 커뮤니티를 소중히 여기는 유형에 많습니다." },
  "7w6": { name: "오락가", desc: "7번의 열정과 6번의 충성심이 결합. 사람들과 함께 즐기는 것을 중시하며 더 책임감 있습니다. 친구들과 모험을 함께하는 사교적 낙관주의자입니다." },
  "7w8": { name: "현실주의자", desc: "7번의 열정과 8번의 강인함이 결합. 더 대담하고 직접적이며 자기 주장이 강합니다. 기업가나 모험가 유형으로 두려움 없이 새로운 도전을 즐깁니다." },
  "8w7": { name: "독립자", desc: "8번의 강인함과 7번의 열정이 결합. 더 외향적이고 역동적이며 모험을 즐깁니다. 카리스마 넘치는 리더로 사업가나 정치인 유형에 많습니다." },
  "8w9": { name: "곰", desc: "8번의 강인함과 9번의 평온함이 결합. 더 차분하고 인내심 있으며 실용적입니다. 든든하고 묵직한 보호자 유형으로 실질적인 리더에 많습니다." },
  "9w8": { name: "중재자", desc: "9번의 평화로움과 8번의 강인함이 결합. 평화를 원하지만 필요할 때 단호하게 행동할 수 있습니다. 강한 존재감을 가진 평화주의자로 상담사나 중재자 유형에 많습니다." },
  "9w1": { name: "몽상가", desc: "9번의 평화로움과 1번의 원칙이 결합. 이상적인 세계를 꿈꾸며 조용히 선을 추구합니다. 내면에 깊은 도덕적 기준을 가진 평화주의자로 교육자나 상담사 유형에 많습니다." },
};

// 27 questions, 3 per type
const QUESTIONS = [
  // Type 1
  { id: 1, text: "나는 일이 제대로 되지 않으면 내가 직접 바로잡아야 한다고 느낀다.", type: 1 },
  { id: 2, text: "나는 옳고 그름에 대한 명확한 기준이 있고, 그 기준을 지키는 것이 중요하다.", type: 1 },
  { id: 3, text: "나는 실수를 하면 스스로에게 매우 엄격해지는 편이다.", type: 1 },
  // Type 2
  { id: 4, text: "나는 다른 사람들의 필요를 본능적으로 파악하고 채워주고 싶어한다.", type: 2 },
  { id: 5, text: "나는 사람들이 나를 필요로 할 때 가장 큰 보람을 느낀다.", type: 2 },
  { id: 6, text: "나는 내 감정보다 다른 사람의 감정을 더 우선시하는 경향이 있다.", type: 2 },
  // Type 3
  { id: 7, text: "나는 성공적이고 효율적인 이미지를 유지하는 것이 중요하다.", type: 3 },
  { id: 8, text: "나는 목표를 세우고 그것을 달성할 때 가장 살아있음을 느낀다.", type: 3 },
  { id: 9, text: "나는 다른 사람들이 나를 어떻게 보는지가 내 자신감에 영향을 준다.", type: 3 },
  // Type 4
  { id: 10, text: "나는 다른 사람들과 다르다는 느낌을 받으며, 이 독특함이 나의 정체성이다.", type: 4 },
  { id: 11, text: "나는 깊고 진정성 있는 경험과 감정을 갈망한다.", type: 4 },
  { id: 12, text: "나는 때로 내가 가지지 못한 것에 대해 강렬한 그리움을 느낀다.", type: 4 },
  // Type 5
  { id: 13, text: "나는 행동하기 전에 충분한 지식과 정보를 모아야 한다고 느낀다.", type: 5 },
  { id: 14, text: "나는 혼자만의 시간이 없으면 에너지가 고갈된다.", type: 5 },
  { id: 15, text: "나는 감정보다 분석과 논리로 세상을 이해하는 것이 편하다.", type: 5 },
  // Type 6
  { id: 16, text: "나는 잘못될 수 있는 일들에 대해 미리 걱정하고 대비하는 편이다.", type: 6 },
  { id: 17, text: "나는 신뢰할 수 있는 사람이나 집단에 헌신하는 것이 안정감을 준다.", type: 6 },
  { id: 18, text: "나는 권위자나 규칙에 대해 따르고 싶으면서도 의심하는 양가감정을 느낀다.", type: 6 },
  // Type 7
  { id: 19, text: "나는 새로운 경험과 가능성에 흥분하며 다양한 것을 시도하고 싶다.", type: 7 },
  { id: 20, text: "나는 고통이나 지루함을 피하기 위해 즐거운 것에 집중하는 편이다.", type: 7 },
  { id: 21, text: "나는 선택지를 열어두는 것이 좋고, 한 곳에 묶이는 것이 답답하다.", type: 7 },
  // Type 8
  { id: 22, text: "나는 통제당하거나 약해 보이는 것을 극도로 싫어한다.", type: 8 },
  { id: 23, text: "나는 직접적으로 말하고 갈등을 피하지 않는 편이다.", type: 8 },
  { id: 24, text: "나는 약자를 보호하거나 불의에 맞서는 것에 강한 충동을 느낀다.", type: 8 },
  // Type 9
  { id: 25, text: "나는 갈등을 피하고 모든 사람이 행복하기를 바란다.", type: 9 },
  { id: 26, text: "나는 다른 사람의 의견에 쉽게 동조하고 내 의견을 주장하기 어렵다.", type: 9 },
  { id: 27, text: "나는 내면의 평화와 안정을 가장 중요하게 여긴다.", type: 9 },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

const EnneagramDiagram = ({ activeType, onTypeClick }) => {
  const cx = 150, cy = 150, r = 110;
  const positions = Array.from({ length: 9 }, (_, i) => {
    const angle = ((i * 40) - 90) * (Math.PI / 180);
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });

  const lines = [[1,4],[4,2],[2,8],[8,5],[5,7],[7,1],[3,6],[6,9],[9,3]];

  return (
    <svg viewBox="0 0 300 300" style={{ width: "100%", maxWidth: 280 }}>
      <defs>
        <radialGradient id="bgGrad" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#1a1035" />
          <stop offset="100%" stopColor="#0a0820" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={145} fill="url(#bgGrad)" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#C8A95130" strokeWidth="1.5" />
      {[1,2,3].map(i => (
        <circle key={i} cx={cx} cy={cy} r={r * i / 3} fill="none" stroke="#ffffff08" strokeWidth="0.5" />
      ))}
      {lines.map(([a, b], i) => (
        <line key={i}
          x1={positions[a - 1].x} y1={positions[a - 1].y}
          x2={positions[b - 1].x} y2={positions[b - 1].y}
          stroke="#C8A95120" strokeWidth="1"
        />
      ))}
      {positions.map((pos, i) => {
        const t = i + 1;
        const isActive = activeType === t;
        const type = TYPES[t];
        return (
          <g key={t} onClick={() => onTypeClick(t)} style={{ cursor: "pointer" }}>
            <circle cx={pos.x} cy={pos.y} r={isActive ? 22 : 18}
              fill={isActive ? type.color : "#1e1a35"}
              stroke={type.color} strokeWidth={isActive ? 2.5 : 1.5}
              style={{ transition: "all 0.3s", filter: isActive ? `drop-shadow(0 0 8px ${type.color})` : "none" }}
            />
            <text x={pos.x} y={pos.y - 2} textAnchor="middle" fontSize={isActive ? 13 : 11} fill="white" fontWeight="bold">{t}</text>
            <text x={pos.x} y={pos.y + 9} textAnchor="middle" fontSize={6} fill={isActive ? "white" : "#aaa"}>{type.emoji}</text>
          </g>
        );
      })}
    </svg>
  );
};

const QuizMode = ({ onComplete }) => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [animating, setAnimating] = useState(false);

  const q = QUESTIONS[current];
  const progress = (current / QUESTIONS.length) * 100;

  const handleAnswer = (val) => {
    const newAnswers = { ...answers, [q.id]: { type: q.type, value: val } };
    setAnswers(newAnswers);
    setAnimating(true);
    setTimeout(() => {
      if (current < QUESTIONS.length - 1) {
        setCurrent(current + 1);
        setAnimating(false);
      } else {
        // Calculate scores
        const scores = {};
        for (let t = 1; t <= 9; t++) scores[t] = 0;
        Object.values(newAnswers).forEach(({ type, value }) => {
          scores[type] = (scores[type] || 0) + value;
        });
        const mainType = parseInt(Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0]);
        // Determine wing
        const wingOptions = [mainType === 1 ? 9 : mainType - 1, mainType === 9 ? 1 : mainType + 1];
        const wing = wingOptions.sort((a, b) => (scores[b] || 0) - (scores[a] || 0))[0];
        onComplete({ mainType, wing, scores });
      }
    }, 300);
  };

  return (
    <div style={{ maxWidth: 560, margin: "0 auto" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ color: "#aaa", fontSize: 13 }}>질문 {current + 1} / {QUESTIONS.length}</span>
          <span style={{ color: "#C8A951", fontSize: 13 }}>{Math.round(progress)}%</span>
        </div>
        <div style={{ background: "#1e1a35", borderRadius: 99, height: 4, overflow: "hidden" }}>
          <div style={{ background: "linear-gradient(90deg, #C8A951, #D4826A)", width: `${progress}%`, height: "100%", borderRadius: 99, transition: "width 0.4s ease" }} />
        </div>
      </div>

      <div style={{
        background: "#13102A",
        border: "1px solid #2a2550",
        borderRadius: 20,
        padding: "32px 28px",
        minHeight: 120,
        display: "flex",
        alignItems: "center",
        marginBottom: 28,
        opacity: animating ? 0 : 1,
        transform: animating ? "translateY(10px)" : "translateY(0)",
        transition: "all 0.3s ease"
      }}>
        <p style={{ fontSize: 18, lineHeight: 1.7, color: "#e8e4ff", margin: 0, textAlign: "center", width: "100%" }}>
          {q.text}
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
        {[
          { v: 1, label: "전혀\n아님" },
          { v: 2, label: "별로\n아님" },
          { v: 3, label: "보통" },
          { v: 4, label: "대체로\n그러함" },
          { v: 5, label: "매우\n그러함" },
        ].map(({ v, label }) => (
          <button key={v} onClick={() => handleAnswer(v)} style={{
            background: "#1e1a35",
            border: "1px solid #2a2550",
            borderRadius: 12,
            padding: "12px 6px",
            color: "#ccc",
            fontSize: 11,
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            transition: "all 0.2s",
            whiteSpace: "pre-line",
            lineHeight: 1.3,
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#2a2550"; e.currentTarget.style.borderColor = "#C8A951"; e.currentTarget.style.color = "#C8A951"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#1e1a35"; e.currentTarget.style.borderColor = "#2a2550"; e.currentTarget.style.color = "#ccc"; }}
          >
            <span style={{ fontSize: 20, fontWeight: "bold", color: "#C8A951" }}>{v}</span>
            {label}
          </button>
        ))}
      </div>

      <p style={{ textAlign: "center", color: "#555", fontSize: 12, marginTop: 16 }}>
        1 = 전혀 해당 없음 &nbsp;·&nbsp; 5 = 매우 잘 해당됨
      </p>
    </div>
  );
};

const DirectMode = ({ onComplete }) => {
  const [mainType, setMainType] = useState(null);
  const [wing, setWing] = useState(null);

  const wingOptions = mainType ? [
    mainType === 1 ? 9 : mainType - 1,
    mainType === 9 ? 1 : mainType + 1
  ] : [];

  return (
    <div style={{ maxWidth: 520, margin: "0 auto" }}>
      <p style={{ color: "#aaa", textAlign: "center", marginBottom: 28, fontSize: 15 }}>
        이미 자신의 유형을 알고 있다면 직접 선택하세요.
      </p>

      <div style={{ marginBottom: 28 }}>
        <h3 style={{ color: "#C8A951", marginBottom: 14, fontSize: 14, letterSpacing: 2, textTransform: "uppercase" }}>메인 유형</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {Array.from({ length: 9 }, (_, i) => i + 1).map(t => (
            <button key={t} onClick={() => { setMainType(t); setWing(null); }} style={{
              background: mainType === t ? TYPES[t].color + "22" : "#13102A",
              border: `1px solid ${mainType === t ? TYPES[t].color : "#2a2550"}`,
              borderRadius: 12,
              padding: "12px 8px",
              cursor: "pointer",
              transition: "all 0.2s",
              textAlign: "center",
            }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{TYPES[t].emoji}</div>
              <div style={{ color: mainType === t ? TYPES[t].color : "#e8e4ff", fontWeight: "bold", fontSize: 14 }}>{t}번</div>
              <div style={{ color: "#aaa", fontSize: 11, marginTop: 2 }}>{TYPES[t].name}</div>
            </button>
          ))}
        </div>
      </div>

      {mainType && (
        <div style={{ marginBottom: 28 }}>
          <h3 style={{ color: "#C8A951", marginBottom: 14, fontSize: 14, letterSpacing: 2, textTransform: "uppercase" }}>날개 유형</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {[...wingOptions, "none"].map((w) => (
              <button key={w} onClick={() => setWing(w === "none" ? null : w)} style={{
                background: wing === (w === "none" ? null : w) ? "#1e1a35" : "#13102A",
                border: `1px solid ${wing === (w === "none" ? null : w) ? "#C8A951" : "#2a2550"}`,
                borderRadius: 12,
                padding: "14px 8px",
                cursor: "pointer",
                transition: "all 0.2s",
                textAlign: "center",
              }}>
                {w !== "none" ? (
                  <>
                    <div style={{ color: "#e8e4ff", fontWeight: "bold", fontSize: 15 }}>{mainType}w{w}</div>
                    <div style={{ color: "#aaa", fontSize: 11, marginTop: 4 }}>{WINGS[`${mainType}w${w}`]?.name}</div>
                  </>
                ) : (
                  <div style={{ color: "#888", fontSize: 13 }}>날개 없음</div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        disabled={!mainType}
        onClick={() => onComplete({ mainType, wing })}
        style={{
          width: "100%",
          padding: "16px",
          background: mainType ? "linear-gradient(135deg, #C8A951, #D4826A)" : "#1e1a35",
          border: "none",
          borderRadius: 14,
          color: mainType ? "white" : "#555",
          fontSize: 16,
          fontWeight: "bold",
          cursor: mainType ? "pointer" : "not-allowed",
          transition: "all 0.3s",
          letterSpacing: 1,
        }}
      >
        결과 보기 →
      </button>
    </div>
  );
};

const ResultView = ({ result, onReset }) => {
  const { mainType, wing } = result;
  const type = TYPES[mainType];
  const wingKey = wing ? `${mainType}w${wing}` : null;
  const wingInfo = wingKey ? WINGS[wingKey] : null;
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "개요" },
    { id: "detail", label: "심층 분석" },
    { id: "growth", label: "성장 방향" },
  ];

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      {/* Result Header */}
      <div style={{
        background: `linear-gradient(135deg, ${type.color}22, ${type.color}11)`,
        border: `1px solid ${type.color}44`,
        borderRadius: 24,
        padding: "32px 28px",
        textAlign: "center",
        marginBottom: 24,
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -20, right: -20, fontSize: 120, opacity: 0.05 }}>{type.emoji}</div>
        <div style={{ fontSize: 56, marginBottom: 8 }}>{type.emoji}</div>
        <div style={{ fontSize: 13, color: type.color, letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>
          에니어그램 {mainType}번 유형
        </div>
        <h2 style={{ fontSize: 32, color: "white", margin: "4px 0", fontWeight: 900 }}>{type.name}</h2>
        <p style={{ color: type.color, fontSize: 14, fontStyle: "italic", margin: "4px 0 12px" }}>{type.en}</p>
        {wingInfo && (
          <div style={{
            display: "inline-block",
            background: "#ffffff15",
            borderRadius: 99,
            padding: "6px 18px",
            fontSize: 13,
            color: "#e8e4ff",
          }}>
            날개: <strong style={{ color: type.color }}>{mainType}w{wing}</strong> · {wingInfo.name}
          </div>
        )}
      </div>

      {/* Scores bar (quiz mode) */}
      {result.scores && (
        <div style={{ background: "#13102A", border: "1px solid #2a2550", borderRadius: 16, padding: "20px 24px", marginBottom: 24 }}>
          <h3 style={{ color: "#C8A951", fontSize: 13, letterSpacing: 2, marginBottom: 16 }}>유형별 점수</h3>
          {Object.entries(result.scores).sort((a, b) => b[1] - a[1]).map(([t, score]) => {
            const max = 15;
            return (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span style={{ width: 90, fontSize: 12, color: parseInt(t) === mainType ? TYPES[t].color : "#aaa", fontWeight: parseInt(t) === mainType ? "bold" : "normal" }}>
                  {t}번 {TYPES[t].name}
                </span>
                <div style={{ flex: 1, background: "#1e1a35", borderRadius: 99, height: 6 }}>
                  <div style={{
                    width: `${(score / max) * 100}%`,
                    height: "100%",
                    borderRadius: 99,
                    background: parseInt(t) === mainType ? `linear-gradient(90deg, ${TYPES[t].color}, ${TYPES[t].color}99)` : "#2a2550",
                    transition: "width 1s ease",
                  }} />
                </div>
                <span style={{ width: 24, fontSize: 12, color: "#888", textAlign: "right" }}>{score}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            flex: 1,
            padding: "10px",
            background: activeTab === tab.id ? type.color : "#13102A",
            border: `1px solid ${activeTab === tab.id ? type.color : "#2a2550"}`,
            borderRadius: 10,
            color: activeTab === tab.id ? "white" : "#aaa",
            fontSize: 13,
            fontWeight: activeTab === tab.id ? "bold" : "normal",
            cursor: "pointer",
            transition: "all 0.2s",
          }}>{tab.label}</button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ background: "#13102A", border: "1px solid #2a2550", borderRadius: 20, padding: "24px" }}>
        {activeTab === "overview" && (
          <div>
            <p style={{ color: "#e8e4ff", lineHeight: 1.8, fontSize: 15, marginBottom: 20 }}>{type.core}</p>
            {wingInfo && (
              <div style={{ background: `${type.color}11`, border: `1px solid ${type.color}33`, borderRadius: 12, padding: "16px", marginBottom: 20 }}>
                <h4 style={{ color: type.color, marginBottom: 8, fontSize: 14 }}>날개 {mainType}w{wing} · {wingInfo.name}</h4>
                <p style={{ color: "#ccc", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{wingInfo.desc}</p>
              </div>
            )}
            {[
              { label: "핵심 동기", value: type.motivation, icon: "💡" },
              { label: "핵심 욕구", value: type.desire, icon: "💫" },
              { label: "핵심 두려움", value: type.fear, icon: "🌑" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "flex-start" }}>
                <span style={{ fontSize: 20 }}>{item.icon}</span>
                <div>
                  <div style={{ color: "#888", fontSize: 12, marginBottom: 4 }}>{item.label}</div>
                  <div style={{ color: "#e8e4ff", fontSize: 14 }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "detail" && (
          <div>
            {[
              { label: "강점", value: type.strength, icon: "⚡", color: "#5DADE2" },
              { label: "약점 / 주의할 점", value: type.weakness, icon: "⚠️", color: "#E8A030" },
              { label: "스트레스 시", value: type.stress, icon: "🔴", color: "#C0392B" },
              { label: "통합 방향", value: type.integration, icon: "🟢", color: "#5B8A3C" },
              { label: "대표 인물", value: type.famous, icon: "🌟", color: "#C8A951" },
            ].map(item => (
              <div key={item.label} style={{ marginBottom: 20, padding: "16px", background: "#0f0d22", borderRadius: 12, borderLeft: `3px solid ${item.color}` }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                  <span>{item.icon}</span>
                  <span style={{ color: item.color, fontSize: 13, fontWeight: "bold" }}>{item.label}</span>
                </div>
                <p style={{ color: "#ccc", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{item.value}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "growth" && (
          <div>
            <div style={{ textAlign: "center", fontSize: 48, marginBottom: 16 }}>🌱</div>
            <h3 style={{ color: type.color, textAlign: "center", marginBottom: 20, fontSize: 18 }}>
              {mainType}번 {type.name}을 위한 성장 조언
            </h3>
            <p style={{ color: "#e8e4ff", lineHeight: 1.9, fontSize: 15, textAlign: "center" }}>{type.growth}</p>
            <div style={{ height: 1, background: "#2a2550", margin: "24px 0" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ background: "#0f0d22", borderRadius: 12, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>📉</div>
                <div style={{ color: "#C0392B", fontSize: 12, marginBottom: 6 }}>스트레스 방향</div>
                <div style={{ color: "#e8e4ff", fontSize: 13 }}>{type.stress}</div>
              </div>
              <div style={{ background: "#0f0d22", borderRadius: 12, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>📈</div>
                <div style={{ color: "#5B8A3C", fontSize: 12, marginBottom: 6 }}>통합 방향</div>
                <div style={{ color: "#e8e4ff", fontSize: 13 }}>{type.integration}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <button onClick={onReset} style={{
        width: "100%",
        marginTop: 20,
        padding: "14px",
        background: "transparent",
        border: "1px solid #2a2550",
        borderRadius: 14,
        color: "#888",
        fontSize: 14,
        cursor: "pointer",
        transition: "all 0.2s",
      }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = "#C8A951"; e.currentTarget.style.color = "#C8A951"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2550"; e.currentTarget.style.color = "#888"; }}
      >
        ↩ 처음으로 돌아가기
      </button>
    </div>
  );
};

// ─── MAIN APP ────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("home"); // home | quiz | direct | result
  const [result, setResult] = useState(null);
  const [diagramType, setDiagramType] = useState(1);

  const handleQuizComplete = (res) => { setResult(res); setScreen("result"); };
  const handleDirectComplete = (res) => { setResult(res); setScreen("result"); };
  const handleReset = () => { setResult(null); setScreen("home"); };

  const styles = {
    app: {
      minHeight: "100vh",
      background: "#080618",
      color: "#e8e4ff",
      fontFamily: "'Georgia', 'Noto Serif KR', serif",
      padding: "0 16px 40px",
    },
    header: {
      textAlign: "center",
      padding: "40px 0 32px",
    },
  };

  return (
    <div style={styles.app}>
      {/* Stars background */}
      <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
        {Array.from({ length: 60 }, (_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
            background: "white",
            borderRadius: "50%",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.1,
          }} />
        ))}
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <header style={styles.header}>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#C8A95188", textTransform: "uppercase", marginBottom: 8 }}>
            Personality Discovery
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 900, margin: "0 0 4px", background: "linear-gradient(135deg, #C8A951, #e8d4a0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            애니어그램
          </h1>
          <p style={{ color: "#888", fontSize: 14, margin: 0 }}>9가지 성격 유형 탐구</p>
        </header>

        {/* Screens */}
        {screen === "home" && (
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            {/* Diagram */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
              <EnneagramDiagram activeType={diagramType} onTypeClick={setDiagramType} />
            </div>

            {/* Selected type preview */}
            <div style={{
              background: `linear-gradient(135deg, ${TYPES[diagramType].color}15, #13102A)`,
              border: `1px solid ${TYPES[diagramType].color}33`,
              borderRadius: 16,
              padding: "20px 24px",
              marginBottom: 28,
              textAlign: "center",
              transition: "all 0.3s",
            }}>
              <span style={{ fontSize: 32 }}>{TYPES[diagramType].emoji}</span>
              <h3 style={{ color: TYPES[diagramType].color, margin: "8px 0 4px", fontSize: 20 }}>
                {diagramType}번 · {TYPES[diagramType].name}
              </h3>
              <p style={{ color: "#aaa", fontSize: 13, margin: 0 }}>{TYPES[diagramType].core}</p>
            </div>

            {/* CTA buttons */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <button onClick={() => setScreen("quiz")} style={{
                background: "linear-gradient(135deg, #C8A951, #B8860B)",
                border: "none",
                borderRadius: 16,
                padding: "20px 16px",
                color: "white",
                cursor: "pointer",
                transition: "all 0.3s",
              }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>📝</div>
                <div style={{ fontWeight: "bold", fontSize: 15, marginBottom: 4 }}>설문 검사</div>
                <div style={{ fontSize: 12, opacity: 0.85 }}>27문항으로 내 유형 찾기</div>
              </button>

              <button onClick={() => setScreen("direct")} style={{
                background: "linear-gradient(135deg, #4A90D9, #2c5f8a)",
                border: "none",
                borderRadius: 16,
                padding: "20px 16px",
                color: "white",
                cursor: "pointer",
                transition: "all 0.3s",
              }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>🔢</div>
                <div style={{ fontWeight: "bold", fontSize: 15, marginBottom: 4 }}>직접 입력</div>
                <div style={{ fontSize: 12, opacity: 0.85 }}>타입 & 날개 번호 선택</div>
              </button>
            </div>

            <p style={{ textAlign: "center", color: "#555", fontSize: 12, marginTop: 20 }}>
              도형을 클릭해 각 유형을 미리 확인하세요
            </p>
          </div>
        )}

        {screen === "quiz" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28, maxWidth: 560, margin: "0 auto 28px" }}>
              <button onClick={() => setScreen("home")} style={{
                background: "none", border: "1px solid #2a2550", borderRadius: 8,
                color: "#888", padding: "6px 12px", cursor: "pointer", fontSize: 13,
              }}>← 뒤로</button>
              <h2 style={{ margin: 0, fontSize: 18, color: "#e8e4ff" }}>성격 유형 설문</h2>
            </div>
            <QuizMode onComplete={handleQuizComplete} />
          </div>
        )}

        {screen === "direct" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28, maxWidth: 520, margin: "0 auto 28px" }}>
              <button onClick={() => setScreen("home")} style={{
                background: "none", border: "1px solid #2a2550", borderRadius: 8,
                color: "#888", padding: "6px 12px", cursor: "pointer", fontSize: 13,
              }}>← 뒤로</button>
              <h2 style={{ margin: 0, fontSize: 18, color: "#e8e4ff" }}>직접 입력</h2>
            </div>
            <DirectMode onComplete={handleDirectComplete} />
          </div>
        )}

        {screen === "result" && result && (
          <ResultView result={result} onReset={handleReset} />
        )}
      </div>
    </div>
  );
}
