import { motion } from "framer-motion";

const experiences = [
  {
    period: "2026~",
    role: "마케팅 플랫폼 운영사(J사) 개발 협력 파트너",
    desc: "제휴 영업 인력 관리 플랫폼의 개발 협업과 유지보수 지원을 담당했습니다. 사내 개발자 부재 환경에서 개발 자문, 트러블슈팅, AI 개발 도구 기반 구현 지원을 차분히 이어갔습니다."
  },
  {
    period: "2026~",
    role: "㈜ 바로인테리어 AI 시뮬레이션 서비스",
    desc: "OpenAI 이미지 생성 API를 활용해 사용자가 업로드한 인테리어 사진에 자사 시트지를 적용한 결과 이미지를 생성하는 서비스를 개발했습니다. 오프라인 샘플 상담 중심의 판매 구조를 온라인 체험형 구매 여정으로 천천히 옮겨 담았습니다."
  },
  {
    period: "2026~",
    role: "지역 기반 교육 서비스 플랫폼",
    desc: "경상권 대상 실무 교육 서비스의 웹 플랫폼과 디지털 마케팅 구조를 구축했습니다. Replit AI와 OpenAI Codex를 활용해 기존 CSR 구조를 분석·리팩토링하고 Next.js 기반 SSR 구조로 마이그레이션했습니다. 문자·카카오 알림 연동 구조로 운영 흐름을 잔잔하게 정리했습니다."
  },
  {
    period: "2025",
    role: "㈜ 아일리스 프린티어",
    desc: "Next.js 기반 한국소비자원 반응형 웹 서비스와 관리자 시스템 구축 프로젝트에 참여했습니다. Claude, Cursor, GPT 기반 AI 개발 워크플로우로 기존 코드 구조를 단기간에 파악하고 프론트엔드 개발, 트러블슈팅, 외부 감리 일정 대응에 기여했습니다."
  },
  {
    period: "2025",
    role: "동행 드라이브 & 잘파는연구소 수원지사",
    desc: "웹사이트 구축·운영 및 온라인 마케팅 대행. 온라인 마케팅 채널 연계를 통한 고객 유입·홍보"
  },
  {
    period: "2025",
    role: "방문 예약 및 알림 자동화 시스템 & (사)화성연구회",
    desc: "Google Sheets API와 Apps Script 기반으로 방문 예약 데이터를 DB화하고 모바일 알림을 연동하는 자동화 시스템을 구축했습니다. (사)화성연구회에서는 차년도 국가유산청 정부사업 선정을 위한 디지털 플랫폼을 기획·개발했습니다."
  },
  {
    period: "2023–2024",
    role: "음식 주문 챗봇 & AI 데이터 시각화",
    desc: "네이버 및 카카오톡 기반 음식 주문 챗봇 프로토타입을 개발했습니다. 의도 분류, 개체명 인식, 룰 기반 답변 검색 엔진을 구현하고, AI 모델 생성 데이터를 차트와 시간선 기반 애니메이션으로 시각화했습니다."
  },
  {
    period: "2021–2022",
    role: "㈜ 김리도 CEO",
    desc: "글로벌 화물 및 용역 중계 플랫폼 서비스를 기획하고 개발을 주도했습니다. 초기 서비스 구조 설계와 사업 운영 경험을 통해 제품 관점의 개발 역량을 쌓았습니다."
  },
  {
    period: "2019–2020",
    role: "㈜ 지바이크 & ㈜ 비마시스",
    desc: "공유 킥보드 서비스 개발 (지바이크) 및 현대 스마트 모빌리티 서비스 개발 (비마시스)"
  }
];

export default function Experience() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-3">things that floated</p>
          <h2 className="text-4xl font-bold text-white mb-4">물 위에 띄운 작업들</h2>
          <div className="h-1 w-20 bg-primary" />
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 md:gap-8 items-start group">
                <div className="md:col-span-1 mb-2 md:mb-0 pt-1">
                  <span className="font-mono text-primary text-sm">{exp.period}</span>
                </div>
                <div className="md:col-span-3 border-l-2 border-border pl-6 md:pl-8 py-2 relative">
                  <div className="absolute left-[-5px] top-4 w-2 h-2 rounded-full bg-border group-hover:bg-primary transition-colors duration-300" />
                  <h3 className="text-xl font-bold text-white mb-3">{exp.role}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    {exp.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
