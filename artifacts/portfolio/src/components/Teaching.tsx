import { motion } from "framer-motion";

const teaching = [
  {
    period: "2025.12–2026.06",
    role: "㈜ 엘리스그룹 QA 자동화 엔지니어 트랙 코치",
    desc: "3기 메인 코치로 전체 기간 만족도 4.7~4.9를 기록했습니다. 4~5기에서는 1차 프로젝트 코치, 코드리뷰, 발표평가를 담당하고 QA 테스트 자동화 특강을 진행했습니다."
  },
  {
    period: "2026.03",
    role: "㈜ 시사IT아카데미 특강",
    desc: "클라우드 기반 AI 활용 웹서비스 자바풀스택 실무과정. 깃/깃헙/포트폴리오 특강 진행."
  },
  {
    period: "2025.10–2026.04",
    role: "해외 실무자 대상 SWE 전환 멘토링",
    desc: "뉴욕 거주 해외 실무자를 대상으로 SWE 전환 목적의 프로젝트 기반 멘토링과 커리큘럼을 설계했습니다. Java, Git, 객체지향, 클린코드, 콘솔 게임 프로젝트, 웹개발 로드맵을 지도했습니다."
  },
  {
    period: "2024.10–2025.05",
    role: "카카오 테크 부트캠프 멘토",
    desc: "스타트업 코드, 클라우드 네이티브 제주 2기 과정에서 React 웹 프론트엔드, 포트폴리오, 면접 코칭을 담당했습니다."
  },
  {
    period: "2024.05–2024.10",
    role: "국민은행 IT's Your Life 주강사",
    desc: "K-digit 국민은행 KB IT's Your Life 5기 8회차 비전공 C반 주강사로 참여해 실무 개발 역량 강화와 프로젝트 수행을 지도했습니다."
  },
  {
    period: "2025.09 & 2024.11",
    role: "진로·이직 컨설팅 & TMD 성과발표회 멘토",
    desc: "SNS 기반 개발자 고민상담 스레드를 운영하고 이력서·포트폴리오 기반 1:1 진로/이직 멘토링을 진행했습니다. 강남구 TMD 성과발표회에서는 예비 개발자 웹 서비스 결과물을 검수했습니다."
  },
  {
    period: "2021–2024",
    role: "멀티캠퍼스 K-digit 강사진",
    desc: "웹 서비스 백엔드(캠퍼스세븐), 빅데이터 분석(JMP), 스타트업 과정(핀인싸이트) 보조강사 및 실무 지도."
  }
];

export default function Teaching() {
  return (
    <section className="py-24 px-6 relative bg-secondary/20 border-t border-border/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 flex flex-col md:items-end text-left md:text-right"
        >
          <p className="text-primary font-mono text-sm mb-3">learning beside the waves</p>
          <h2 className="text-4xl font-bold text-white mb-4">같이 헤엄친 수업들</h2>
          <div className="h-1 w-20 bg-primary" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {teaching.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="p-6 border border-border bg-background/50 rounded-xl hover:border-primary/50 transition-colors group"
            >
              <div className="font-mono text-xs text-primary mb-3 opacity-80">{item.period}</div>
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary transition-colors">{item.role}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
