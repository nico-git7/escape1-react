
import Icon from '../Icon';
import { rememberHomeScroll } from '../../utils/scrollMemory';
import { catalogPath } from '../../utils/useRoute';
import FondoSeccion from '../FondoSeccion';

const MARQUEE_WORDS = [
  'Escapes originales',
  'Línea deportiva',
  'Fabricación a medida',
  'Catalizadores',
  'Downpipes',
  'Acero inoxidable',
  'Autos, camionetas y motos',
];

// Imágenes adaptables: versiones pequeñas para móviles y grandes para escritorio.
const CATEGORY_TILES = [
  {
    href: catalogPath('escapes-originales'),
    image: '/img/categorias/originales.webp',
    srcSet: '/img/categorias/originales-320.webp 320w, /img/categorias/originales-420.webp 420w, /img/categorias/originales.webp 683w',
    alt: 'Silenciador original junto a un Peugeot 206',
    label: 'Escapes originales',
  },
  {
    href: catalogPath('escapes-deportivos'),
    image: '/img/categorias/deportiva.webp',
    srcSet: '/img/categorias/deportiva-320.webp 320w, /img/categorias/deportiva-420.webp 420w, /img/categorias/deportiva.webp 687w',
    alt: 'Silenciador deportivo SilenPro de acero colocado en un auto',
    label: 'Línea deportiva',
    position: 'right center',
  },
  {
    href: '#catalogo',
    image: '/img/categorias/camionetas.webp',
    srcSet: '/img/categorias/camionetas-320.webp 320w, /img/categorias/camionetas-420.webp 420w, /img/categorias/camionetas.webp 686w',
    alt: 'Toyota Hilux en el taller',
    label: 'Autos y camionetas',
  },
  {
    href: catalogPath('catalizadores'),
    image: '/img/categorias/catalizadores.webp',
    srcSet: '/img/categorias/catalizadores-320.webp 320w, /img/categorias/catalizadores-420.webp 420w, /img/categorias/catalizadores.webp 692w',
    alt: 'Catalizadores de escape',
    label: 'Catalizadores',
  },
  {
    href: catalogPath('enganches'),
    image: '/img/categorias/accesorios.webp',
    srcSet: '/img/categorias/accesorios-320.webp 320w, /img/categorias/accesorios-420.webp 420w, /img/categorias/accesorios.webp 692w',
    alt: 'Enganches colgados en la pared del taller',
    label: 'Accesorios',
  },
];

const REASONS = [
  {
    title: 'Trabajo a medida',
    text: 'Medidas, recorrido, salidas y sonido adaptados a lo que necesitás.',
  },
  {
    title: 'Acero inoxidable',
    text: 'Fabricación y modificaciones con materiales preparados para el uso real.',
  },
  {
    title: 'Asesoramiento directo',
    text: 'Revisamos tu vehículo y te explicamos las alternativas antes de empezar.',
  },
];

// La lista se repite dos veces para que la animación sea continua.
const MarqueeList = ({ hidden }) => (
  <ul className="marquee-list" aria-hidden={hidden || undefined}>
    {MARQUEE_WORDS.map((word) => (
      <li key={word}>{word}</li>
    ))}
  </ul>
);

const CategoriesAndReasons = () => (
  <>
    <div className="marquee" role="presentation">
      <div className="marquee-track">
        <MarqueeList />
        <MarqueeList hidden />
      </div>
    </div>

    <section className="cat-strip" aria-label="Categorías principales">
      {CATEGORY_TILES.map((tile, index) => (
        <a
          className="cat-tile"
          href={tile.href}
          key={tile.label}
          onClick={tile.href.startsWith('/') ? rememberHomeScroll : undefined}
        >
          <img
            className="cat-tile-photo"
            src={tile.image}
            srcSet={tile.srcSet}
            sizes="(max-width: 600px) 100vw, 20vw"
            alt={tile.alt}
            width="420"
            height="315"
            loading="lazy"
            decoding="async"
            style={tile.position ? { objectPosition: tile.position } : undefined}
          />

          <span className="cat-index" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>

          <span className="cat-label">
            {tile.label}
            <Icon name="arrow" />
          </span>
        </a>
      ))}
    </section>

    <section className="photo-section is-subtle" id="nosotros">
      <FondoSeccion src="/img/fondos/nosotros.webp" />

      <div className="wrap about">
        <figure className="about-photo" data-reveal>
          <img
            src="/img/nosotros-taller.webp"
            alt="Auto dentro del taller, frente a la pared de caños y repuestos de escape"
            width="1000"
            height="1250"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="about-text">
          <div data-reveal>
            <p className="eyebrow">El trabajo bien hecho se nota</p>
            <h2 className="section-title">Una solución para cada vehículo</h2>
            <div className="rule" />
          </div>

          <ul className="about-list">
            {REASONS.map((reason, index) => (
              <li key={reason.title} data-reveal={index + 1}>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  </>
);

export default CategoriesAndReasons;
