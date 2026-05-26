'use client';

/* Reemplaza <Link> en navegaciones internas que deben tener scene-cut.
   Despacha un custom event que PageTransitionOverlay escucha para
   ejecutar la animación antes de que Next.js cambie de ruta. */
export default function TransitionLink({ href, children, ...props }) {
  const handleClick = (e) => {
    e.preventDefault();
    document.dispatchEvent(
      new CustomEvent('page-transition', { detail: { href } })
    );
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
