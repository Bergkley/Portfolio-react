import { useReveal } from '../hooks/useReveal';

export function Reveal({ as: Component = 'div', className = '', children, ...props }) {
  const { ref, revealClassName } = useReveal();
  const resolvedClassName = `${className} ${revealClassName}`.trim();

  return (
    <Component ref={ref} className={resolvedClassName} {...props}>
      {children}
    </Component>
  );
}
