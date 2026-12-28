import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      if (
        sectionIds.length > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 36
      ) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const scrollPosition = window.scrollY + 140;
      let current = sectionIds[0] ?? 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeId;
}
