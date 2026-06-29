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
          <h2 className="text-5xl font-black text-white mb-6">Let's Build.</h2>
          <p className="text-muted-foreground text-lg mb-12">
            단순한 개발을 넘어, 문제를 해결하고 가치를 만드는 여정에 함께할 팀을 찾습니다.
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
          <span>CRAFTSMAN & ENGINEER</span>
        </motion.div>
      </div>
    </section>
  );
}
