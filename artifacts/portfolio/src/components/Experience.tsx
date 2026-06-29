import { motion } from "framer-motion";

const experiences = [
  {
    period: "2026~",
    role: "마케팅 플랫폼 운영사(J사) 개발 협력 파트너",
    desc: "AI 기반 개발 협력 파트너. 제휴 영업 인력 관리 플랫폼 개발 협업 및 유지보수 지원. 사내 개발자 부재 환경에서 개발 자문, 트러블슈팅 및 AI 개발 도구 기반 개발 지원 수행"
  },
  {
    period: "2026~",
    role: "㈜ 바로인테리어 AI 시뮬레이션 서비스",
    desc: "OpenAI 기반 인테리어 AI 시뮬레이션 서비스 개발. 오프라인 샘플 상담 중심의 판매 구조를 온라인 체험형으로 전환. OpenAI 이미지 생성 API를 활용해 사용자가 업로드한 사진에 시트지를 적용한 결과 생성"
  },
  {
    period: "2026~",
    role: "지역 기반 교육 서비스 플랫폼",
    desc: "경상권 대상 실무 교육 서비스 웹 플랫폼 개발. Replit AI 및 OpenAI Codex 기반으로 기존 CSR 구조 분석·리팩토링 및 Next.js 기반 SSR로 마이그레이션. 알림 연동 시스템 설계로 효율화"
  },
  {
    period: "2025",
    role: "㈜ 아일리스 프린티어",
    desc: "Next.js 기반 한국소비자원 반응형 웹 서비스 및 관리자 시스템 구축. Claude·Cursor·GPT 기반 AI 워크플로우를 활용해 코드 구조를 파악하고 프론트엔드 개발 및 감리 대응"
  },
  {
    period: "2025",
    role: "동행 드라이브 & 잘파는연구소 수원지사",
    desc: "웹사이트 구축·운영 및 온라인 마케팅 대행. 온라인 마케팅 채널 연계를 통한 고객 유입·홍보"
  },
  {
    period: "2025",
    role: "방문 예약 및 알림 자동화 시스템 & (사)화성연구회",
    desc: "Google Sheets API와 Apps Script 기반 DB화 및 모바일 알림 연동 시스템 구축. 차년도 국가유산청 정부사업 선정을 위한 디지털 플랫폼 기획 및 개발"
  },
  {
    period: "2023–2024",
    role: "음식 주문 챗봇 & AI 데이터 시각화",
    desc: "네이버 및 카카오톡 기반 챗봇 프로토타입. 의도 분류, 개체명 인식, 룰 기반 검색 엔진 구현. AI 모델 생성 데이터를 다양한 차트로 시각화 및 미래 예측치 애니메이션 표현"
  },
  {
    period: "2021–2022",
    role: "㈜ 김리도 CEO",
    desc: "글로벌 화물 및 용역 중계 플랫폼 서비스 기획 및 개발 주도"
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
          <h2 className="text-4xl font-bold text-white mb-4">Engineering</h2>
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
