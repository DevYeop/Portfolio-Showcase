import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden px-6">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] opacity-50" />
      
      <div className="relative z-10 max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-block border border-primary/30 bg-primary/10 px-4 py-1.5 rounded-full">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">SOFTWARE ENGINEER & EDUCATOR</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight">
            이상엽
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
              Craftsman.
            </span>
          </h1>
          
          <p className="max-w-2xl text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
            특수전 부사관의 규율과 스타트업 CEO의 시야를 가진 소프트웨어 엔지니어. 
            단순한 코드가 아닌, 비즈니스 가치를 창출하는 프로덕트를 설계합니다.
          </p>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Scroll</span>
        <motion.div 
          className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"
          animate={{ scaleY: [0, 1, 0], originY: [0, 0, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
