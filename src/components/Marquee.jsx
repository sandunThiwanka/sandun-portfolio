import { useContent } from "../context/ContentContext";

export default function Marquee() {
  const { content } = useContent();
  return (
    <ul className="specialty-strip" aria-label={content.services.title}>
      {content.hero.specialties.map(({ label, number }) => (
        <li key={number}><a href="#services">{label}</a></li>
      ))}
    </ul>
  );
}
