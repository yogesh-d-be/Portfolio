interface TechBadgeProps {
  children: string;
  primary?: boolean;
}

function TechBadge({ children, primary = false }: TechBadgeProps) {
  const className = primary ? 'tech-badge tech-badge--primary' : 'tech-badge';

  return <span className={className}>{children}</span>;
}

export default TechBadge;
