import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { personalData } from '../data/data';
import type { Portfolio } from '../data/data';

interface PortfolioCardProps {
  project: Portfolio;
  index: number;
  inView: boolean;
}

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';

const PortfolioCard = ({ project, index, inView }: PortfolioCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      className="group flex flex-col overflow-hidden bg-offwhite dark:bg-charcoal border border-gold/20 hover:border-gold/50 transition-colors"
    >
      <div className="aspect-video overflow-hidden border-b border-gold/10 bg-charcoal/5 dark:bg-offwhite/5">
        <img
          src={project.image}
          alt={`Pratinjau proyek ${project.title}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-display text-xl mb-2">{project.title}</h3>
        <p className="text-sm opacity-80 leading-relaxed mb-4 flex-1">{project.description}</p>

        <ul className="flex flex-wrap gap-2 mb-5" aria-label={`Teknologi ${project.title}`}>
          {project.tags.map((tag) => (
            <li key={tag} className="text-xs px-2 py-1 bg-gold text-charcoal rounded">
              {tag}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3 mt-auto">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm bg-gold text-charcoal font-medium hover:bg-gold/80 transition ${focusRing}`}
            >
              <FiExternalLink aria-hidden="true" />
              Demo
              <span className="sr-only"> {project.title}</span>
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm border border-gold text-gold hover:bg-gold hover:text-charcoal transition ${focusRing}`}
          >
            <FiGithub aria-hidden="true" />
            GitHub
            <span className="sr-only"> {project.title}</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
};

const PortfolioSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="container mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="font-display text-4xl md:text-5xl mb-16"
        >
          Portofolio
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {personalData.portfolio.map((project, idx) => (
            <PortfolioCard key={project.title} project={project} index={idx} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
