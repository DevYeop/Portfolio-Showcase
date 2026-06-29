import { motion } from "framer-motion";

export default function OtherExperience() {
  const items = [
    {
      period: "2024–2025",
      title: "경희대학교 캠퍼스타운사업단 Master 멘토단",
      desc: "전문기술분야 멘토단(개발부문)"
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
          <h2 className="text-2xl font-bold text-white">Other Credentials</h2>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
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
