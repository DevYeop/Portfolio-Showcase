import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="py-32 px-6 relative border-t border-border">
      <div className="max-w-3xl mx-auto text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-black text-white mb-6">같이 만들어볼까요.</h2>
          <p className="text-muted-foreground text-lg mb-12">
            큰 파도 같은 문제도 천천히 보면 길이 보입니다. 제품, 자동화, 교육이 필요한 자리라면
            조용하지만 오래 가는 방식으로 함께하겠습니다.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-white font-mono text-sm md:text-base">
            <div className="flex flex-col items-center gap-2 group">
              <span className="text-muted-foreground text-xs uppercase tracking-widest">Email</span>
              <a href="mailto:lee.sangyeop0715@gmail.com" className="hover:text-primary transition-colors">
                lee.sangyeop0715@gmail.com
              </a>
            </div>
            <div className="hidden md:block w-px h-8 bg-border" />
            <div className="flex flex-col items-center gap-2 group">
              <span className="text-muted-foreground text-xs uppercase tracking-widest">Phone</span>
              <a href="tel:010-8567-9245" className="hover:text-primary transition-colors">
                010-8567-9245
              </a>
            </div>
            <div className="hidden md:block w-px h-8 bg-border" />
            <div className="flex flex-col items-center gap-2 group">
              <span className="text-muted-foreground text-xs uppercase tracking-widest">Location</span>
              <span className="text-foreground">경기도 수원시 장안구 연무동</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="pt-24 flex justify-between items-center text-xs font-mono text-muted-foreground/50 border-t border-border/30"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span>© 2026 LEE SANGYEOP</span>
          <span>CALM BUILDER BY THE SEA</span>
        </motion.div>
      </div>
    </section>
  );
}
