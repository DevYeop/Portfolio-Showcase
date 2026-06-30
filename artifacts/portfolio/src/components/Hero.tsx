import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden px-6">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:28px_28px] opacity-50" />
      <div className="absolute -top-24 right-[-10%] h-72 w-72 rounded-full border border-primary/20 bg-primary/10 blur-3xl" />
      <div className="absolute bottom-24 left-[-8%] h-56 w-56 rounded-full border border-accent/20 bg-accent/10 blur-3xl" />
      
      <div className="relative z-10 grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_320px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-block border border-primary/30 bg-primary/10 px-4 py-1.5 rounded-full">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">CALM AI PRODUCT ENGINEER</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight">
            이상엽
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-sky-300 to-accent">
              천천히 깊게.
            </span>
          </h1>
          
          <p
            className="text-base md:text-xl text-muted-foreground font-light leading-relaxed"
            style={{
              maxWidth: "min(34rem, calc(100vw - 3rem))",
              overflowWrap: "anywhere",
            }}
          >
            <span className="block">문제를 오래 들여다보고,</span>
            <span className="block">AI 도구와 웹서비스를 엮어</span>
            <span className="block">오래 떠 있는 제품을 만듭니다.</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.25, duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[260px] lg:max-w-[320px]"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-primary/10 blur-2xl" />
          <img
            src="/bono/bono2.jpg"
            alt="파란 캐릭터 인형이 무지개 배경 앞에 있는 이미지"
            className="relative aspect-[4/3] w-full rounded-[1.5rem] border border-primary/30 object-cover shadow-2xl shadow-primary/10"
          />
          <motion.img
            src="/bono/bono1.jpg"
            alt="정말 대단해 문구가 있는 파란 캐릭터 일러스트"
            className="absolute -bottom-8 -left-6 w-28 rounded-2xl border border-accent/60 shadow-xl shadow-accent/10 md:w-32"
            animate={{ y: [0, -8, 0], rotate: [-4, 2, -4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Float Down</span>
        <motion.div 
          className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"
          animate={{ scaleY: [0, 1, 0], originY: [0, 0, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
