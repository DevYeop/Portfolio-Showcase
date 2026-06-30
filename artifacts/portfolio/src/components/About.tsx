import { motion } from "framer-motion";

export default function About() {
  const skills = [
    "OpenAI API", "Codex", "Claude", "Cursor",
    "Next.js", "React", "Node.js", "TypeScript", "Python",
    "Google Sheets API", "Google Apps Script", "PostgreSQL",
    "SEO", "Chatbot Engine", "QA Automation", "Curriculum Design"
  ];

  return (
    <section className="py-24 px-6 relative border-t border-border/50 bg-secondary/30">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        <div className="lg:col-span-5 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-4"
          >
            <h2 className="text-3xl font-bold text-white">잔잔하지만 끝까지 가는 힘</h2>
            <p className="text-muted-foreground leading-relaxed">
              제13특수임무여단에서 7년간 복무하며 UN 평화유지군 파병을 완수했습니다. 
              극도의 압박 속에서 임무를 수행하던 경험은, 이제 복잡한 기술적 문제를 빠르게 구조화하고
              끝까지 실행하는 엔지니어링의 기반이 되었습니다. 겉으로는 조용해 보여도, 안쪽에서는
              제품 개발, 운영 자동화, 교육 커리큘럼 설계가 차분하게 맞물리도록 설계합니다.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="p-6 border border-border bg-background/50 rounded-lg relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <h3 className="font-mono text-primary text-sm mb-4">DEEP SEA RECORD</h3>
            <ul className="space-y-2 text-sm text-foreground/80 font-mono">
              <li>{">"} 제13특수임무여단 복무</li>
              <li>{">"} 특수전 정보작전 부사관</li>
              <li>{">"} UN 동명 8진 파병</li>
              <li>{">"} 7년차 중사 전역</li>
            </ul>
          </motion.div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h3 className="text-xl font-bold text-white mb-6">작은 도구함</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="px-4 py-2 border border-border bg-secondary text-sm font-mono text-foreground hover:border-primary hover:text-primary transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-border/50"
          >
            <div>
              <div className="text-2xl font-bold text-white mb-1">10+</div>
              <div className="text-sm text-muted-foreground">물 위에 띄운 제품들</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-1">4.8/5.0</div>
              <div className="text-sm text-muted-foreground">함께 배운 사람들의 만족도</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-1">7yr</div>
              <div className="text-sm text-muted-foreground">깊은 물에서도 버틴 경험</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-1">2021–</div>
              <div className="text-sm text-muted-foreground">차근차근 이어온 교육</div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
