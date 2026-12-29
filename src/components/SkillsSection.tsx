import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FiCpu, FiDatabase, FiGrid, FiLayout, FiServer, FiTool } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import { personalData } from '../data/data';
import type { SkillGroupId } from '../data/data';

const skillIcons: Record<SkillGroupId, IconType> = {
  frontend: FiLayout,
  backend: FiServer,
  database: FiDatabase,
  devops: FiTool,
  ai: FiCpu,
  other: FiGrid,
};

const SkillsSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="skills" className="py-24 px-6 bg-black/5 dark:bg-white/5">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-5xl mb-4">Keahlian Teknis</h2>
          <p className="opacity-70 max-w-2xl mx-auto">
            Teknologi dan tools yang saya gunakan untuk membangun aplikasi web, dari tampilan hingga
            database.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {personalData.skills.map((group, idx) => {
            const Icon = skillIcons[group.id];
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="h-full p-6 border border-gold/30 bg-offwhite/50 dark:bg-charcoal/50 backdrop-blur-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="p-2 rounded-full border border-gold/30 text-gold">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl leading-tight">{group.title}</h3>
                </div>
                {group.badge && (
                  <p className="mb-3 inline-block text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-gold/40 text-gold">
                    {group.badge}
                  </p>
                )}
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm px-3 py-1 border border-gold/25 bg-gold/5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
