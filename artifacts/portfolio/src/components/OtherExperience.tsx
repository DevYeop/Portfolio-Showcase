import { motion } from "framer-motion";

export default function OtherExperience() {
  const items = [
    {
      period: "2024–2025",
      title: "경희대학교 캠퍼스타운사업단 Master 멘토단",
      desc: "전문기술분야 멘토단(개발부문)"
    },
    {
      period: "2017–2019",
      title: "팀노바 3기 전 교육과정 수료",
      desc: "실무형 개발 교육과정 수료"
    },
    {
      period: "2017.05",
      title: "정보처리기사 취득",
      desc: ""
    },
    {
      period: "2017.02",
      title: "컴퓨터공학사 학사 학위 취득",
      desc: "학점은행제 및 독학사 병행, 군 복무 중 취득"
    },
    {
      period: "2009–2016",
      title: "제13특수임무여단 복무",
      desc: "특수전 정보작전 부사관, UN 동명 8진 파병, 7년차 중사 전역"
    }
  ];

  return (
    <section className="py-24 px-6 relative border-t border-border/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 text-center"
        >
          <p className="text-primary font-mono text-sm mb-3">small shells</p>
          <h2 className="text-2xl font-bold text-white">주머니 속 작은 조개들</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex-1 p-6 border border-border/50 bg-secondary/10 rounded-lg text-center hover:bg-secondary/30 transition-colors"
            >
              <div className="font-mono text-primary text-xs mb-2">{item.period}</div>
              <h3 className="text-white font-bold text-sm mb-2">{item.title}</h3>
              {item.desc && <p className="text-xs text-muted-foreground">{item.desc}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
