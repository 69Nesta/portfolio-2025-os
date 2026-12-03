import type { ProjectIcon as Icon } from '#/data/projects.ts';
import './style.scss';

interface ProjectIconProps {
    icon: Icon;
    alt: string;
    size?: number;
}

/** App-style icon: either an image, or a rounded gradient tile with a glyph. */
export const ProjectIcon = ({ icon, alt, size = 50 }: ProjectIconProps) => {
    if ('src' in icon)
        return <img className={`project-icon ${icon.bleed ? 'project-icon-bleed' : ''}`} src={icon.src} alt={alt} width={size} height={size} draggable={false} />;

    return (
        <div
            className={`project-icon project-icon-generated ${icon.glyph.length > 1 && /^[\w]+$/.test(icon.glyph) ? 'text' : ''}`}
            role="img"
            aria-label={alt}
            style={{
                width: size,
                height: size,
                fontSize: size * 0.5,
                background: `linear-gradient(160deg, ${icon.from}, ${icon.to})`,
            }}
        >
            <span>{icon.glyph}</span>
        </div>
    );
};
