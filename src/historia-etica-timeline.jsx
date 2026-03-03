import { useState, useEffect, useRef } from "react";

const ethicsData = [
  {
  
  period: "Antigüedad",
  year: "600 – 300 a.C.",
  color: "#C8860A",
  accent: "#FFD166",
  icon: "🏛️",
  image: "https://i0.wp.com/filosofiaenimagenes.com/wp-content/uploads/2024/05/16412058218702-1.png",
  events: [
      {
        year: "~600 a.C.",
        title: "Presocráticos",
        philosopher: "Tales, Pitágoras, Heráclito",
        description:
          "Los primeros filósofos griegos reflexionan sobre el cosmos y el lugar del ser humano. Pitágoras introduce la idea de la virtud del alma y la vida contemplativa como ideal moral.",
        concept: "Armonía y orden natural",
      },
      {
        year: "470–399 a.C.",
        title: "Ética Socrática",
        philosopher: "Sócrates",
        description:
          '"Conócete a ti mismo." Sócrates establece que la virtud es conocimiento. El mal es producto de la ignorancia, y el autoconocimiento es el camino hacia la vida buena.',
        concept: "Virtud = Conocimiento",
      },
      {
        year: "428–348 a.C.",
        title: "Ética de las Ideas",
        philosopher: "Platón",
        description:
          "En La República, Platón propone que el bien supremo es la Idea del Bien. La justicia y la virtud se alcanzan cuando la razón gobierna el alma y el estado.",
        concept: "El Bien Supremo (Idea del Bien)",
      },
      {
        year: "384–322 a.C.",
        title: "Ética Nicomáquea",
        philosopher: "Aristóteles",
        description:
          "Aristóteles funda la ética como disciplina. La eudaimonía (felicidad/florecimiento) es el fin último. La virtud es el término medio entre dos extremos.",
        concept: "Eudaimonía y Virtud",
      },
      {
        year: "341–270 a.C.",
        title: "Epicureísmo",
        philosopher: "Epicuro",
        description:
          "El fin de la vida es el placer (hedoné), pero entendido como ausencia de dolor y perturbación (ataraxia). El placer verdadero es la tranquilidad del alma.",
        concept: "Ataraxia (paz del alma)",
      },
      {
        year: "~300 a.C.",
        title: "Estoicismo",
        philosopher: "Zenón de Citio",
        description:
          "Vivir conforme a la razón y la naturaleza es la máxima moral. Las pasiones son errores del juicio. La virtud es el único bien verdadero.",
        concept: "Virtud racional y Logos",
      },
    ],
  },
  {
    period: "Edad Media",
    year: "300 – 1400 d.C.",
    color: "#5C2D91",
    accent: "#B57BEE",
    icon: "✝️",
image: "https://www.laaventuradelahistoria.es/wp-content/uploads/2021/09/header_homepage-dialectics-final-ben-85046.jpg",

    events: [
      {
        year: "354–430 d.C.",
        title: "Ética Agustiniana",
        philosopher: "San Agustín de Hipona",
        description:
          "La ética se funda en la voluntad de Dios. El amor (caritas) hacia Dios y el prójimo es el principio moral supremo. El mal es ausencia de bien (privatio boni).",
        concept: "Amor a Dios (Caritas)",
      },
      {
        year: "1225–1274 d.C.",
        title: "Ética Tomista",
        philosopher: "Santo Tomás de Aquino",
        description:
          "Síntesis entre Aristóteles y la fe cristiana. La ley natural, grabada por Dios en la razón humana, es el fundamento de la moralidad. El bien común es el fin de la ley.",
        concept: "Ley Natural y Ley Divina",
      },
      {
        year: "1265–1308 d.C.",
        title: "Voluntarismo",
        philosopher: "Duns Escoto",
        description:
          "La voluntad de Dios es el fundamento absoluto de la moralidad. Algo es bueno porque Dios lo quiere, no al revés.",
        concept: "Voluntad Divina suprema",
      },
    ],
  },
  {
    period: "Modernidad",
    year: "1500 – 1800",
    color: "#0A6E5C",
    accent: "#06D6A0",
    icon: "⚙️",
    image: "https://i0.wp.com/filosofiaenimagenes.com/wp-content/uploads/2024/05/Crisis-de-la-etica-moderna-3.png?fit=650%2C374&ssl=1",

    events: [
      {
        year: "1469–1527",
        title: "Realismo Político",
        philosopher: "Nicolás Maquiavelo",
        description:
          'En "El Príncipe", separa la ética política de la moral religiosa. El fin político puede justificar ciertos medios. Nace la ética secular del poder.',
        concept: "Ética del poder y realismo",
      },
      {
        year: "1588–1679",
        title: "Contrato Social",
        philosopher: "Thomas Hobbes",
        description:
          "El estado natural del hombre es la guerra de todos contra todos. La moral surge del contrato social para garantizar la paz y seguridad colectiva.",
        concept: "Contrato Social y Soberanía",
      },
      {
        year: "1632–1704",
        title: "Empirismo Moral",
        philosopher: "John Locke",
        description:
          "Los derechos naturales (vida, libertad, propiedad) son el fundamento moral. El gobierno existe para protegerlos, y el pueblo puede resistir si los viola.",
        concept: "Derechos Naturales",
      },
      {
        year: "1711–1776",
        title: "Emotivismo Moral",
        philosopher: "David Hume",
        description:
          "La moralidad no viene de la razón sino de las emociones y sentimientos. El juicio moral es una respuesta emocional: aprobación o desaprobación.",
        concept: "Sentimiento Moral",
      },
      {
        year: "1724–1804",
        title: "Ética Deontológica",
        philosopher: "Immanuel Kant",
        description:
          'La ética se basa en el deber y la razón pura. El imperativo categórico: "Actúa solo según aquella máxima que puedas querer que se convierta en ley universal."',
        concept: "Imperativo Categórico",
      },
      {
        year: "1748–1832",
        title: "Utilitarismo",
        philosopher: "Jeremy Bentham",
        description:
          "El principio de la mayor felicidad para el mayor número. Las acciones son correctas si maximizan el bienestar y reducen el sufrimiento.",
        concept: "Mayor bienestar colectivo",
      },
    ],
  },
  {
    period: "Siglo XIX",
    year: "1800 – 1900",
    color: "#C0392B",
    accent: "#FF6B6B",
    icon: "⚡",
        image: "https://cdn.culturagenial.com/es/imagenes/nicolas-maquiavelo-cke.jpg?class=article",

    events: [
      {
        year: "1806–1873",
        title: "Utilitarismo refinado",
        philosopher: "John Stuart Mill",
        description:
          "Perfecciona el utilitarismo: no todo placer es igual, los placeres superiores (intelectuales) valen más. Defiende la libertad individual y los derechos de la mujer.",
        concept: "Calidad del placer y Libertad",
      },
      {
        year: "1818–1883",
        title: "Ética Materialista",
        philosopher: "Karl Marx",
        description:
          "La moralidad es producto de las condiciones materiales y las relaciones de producción. La alienación destruye la dignidad humana; la emancipación es el horizonte ético.",
        concept: "Ética de la emancipación",
      },
      {
        year: "1844–1900",
        title: "Voluntad de Poder",
        philosopher: "Friedrich Nietzsche",
        description:
          "Critica la moral cristiana como moral de esclavos. Propone la transmutación de los valores y la creación del Superhombre que crea su propia moral.",
        concept: "Transmutación de Valores",
      },
    ],
  },
  {
    period: "Siglo XX – XXI",
    year: "1900 – Presente",
    color: "#1565C0",
    accent: "#4FC3F7",
    icon: "🌐",
            image: "https://www.cultura.gob.ar/media/uploads/sartre_0.jpg",

    events: [
      {
        year: "1905–1980",
        title: "Existencialismo Moral",
        philosopher: "Jean-Paul Sartre",
        description:
          '"La existencia precede a la esencia." El ser humano está condenado a ser libre y a crear su propia moral. La responsabilidad radical es el núcleo ético.',
        concept: "Libertad y Responsabilidad radical",
      },
      {
        year: "1921–2002",
        title: "Teoría de la Justicia",
        philosopher: "John Rawls",
        description:
          "La justicia como equidad: detrás de un 'velo de ignorancia', los principios justos son los que elegiríamos sin saber qué posición ocuparemos en la sociedad.",
        concept: "Velo de Ignorancia y Equidad",
      },
      {
        year: "1929–",
        title: "Ética Comunicativa",
        philosopher: "Jürgen Habermas",
        description:
          "Las normas morales son válidas si todos los afectados pueden aceptarlas mediante el diálogo racional. La ética nace del consenso intersubjetivo.",
        concept: "Ética del Discurso",
      },
      {
        year: "1930–2019",
        title: "Ética de la Virtud",
        philosopher: "Alasdair MacIntyre",
        description:
          'En "Tras la virtud", recupera la ética aristotélica. Las virtudes sólo tienen sentido dentro de una tradición y comunidad narrativa.',
        concept: "Retorno a la Virtud y Comunidad",
      },
      {
        year: "Siglo XXI",
        title: "Bioética y Ética Global",
        philosopher: "Peter Singer, Hans Jonas",
        description:
          "Surgen nuevas ramas: bioética (dilemas médicos y biotecnología), ética ambiental (responsabilidad hacia las generaciones futuras) y ética de la inteligencia artificial.",
        concept: "Responsabilidad y Dignidad global",
      },
    ],
  },
];

function EventCard({ event, color, accent, index, isVisible }) {
  const isLeft = index % 2 === 0;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: isLeft ? "flex-start" : "flex-end",
        marginBottom: "2rem",
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "translateY(0)"
          : isLeft
          ? "translateX(-40px)"
          : "translateX(40px)",
        transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 0.08}s`,
      }}
    >
      <div
        style={{
          width: "45%",
          background: "rgba(255,255,255,0.04)",
          border: `1px solid ${color}55`,
          borderLeft: `3px solid ${color}`,
          borderRadius: "12px",
          padding: "1.25rem 1.5rem",
          position: "relative",
          backdropFilter: "blur(10px)",
          transition: "all 0.3s ease",
          cursor: "default",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = `${color}15`;
          e.currentTarget.style.borderColor = color;
          e.currentTarget.style.transform = "translateY(-3px)";
          e.currentTarget.style.boxShadow = `0 8px 32px ${color}30`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.04)";
          e.currentTarget.style.borderColor = `${color}55`;
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {/* Year badge */}
        <span
          style={{
            fontSize: "0.65rem",
            fontFamily: "'JetBrains Mono', monospace",
            color: accent,
            background: `${color}22`,
            padding: "2px 8px",
            borderRadius: "20px",
            border: `1px solid ${color}44`,
            letterSpacing: "0.05em",
          }}
        >
          {event.year}
        </span>

        {/* Title */}
        <h3
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: "#F0E6D3",
            fontSize: "1.05rem",
            margin: "0.5rem 0 0.2rem",
            fontWeight: 700,
          }}
        >
          {event.title}
        </h3>

        {/* Philosopher */}
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: accent,
            fontSize: "0.75rem",
            margin: "0 0 0.6rem",
            opacity: 0.9,
          }}
        >
          — {event.philosopher}
        </p>

        {/* Description */}
        <p
          style={{
            color: "#B8A99A",
            fontSize: "0.82rem",
            lineHeight: 1.65,
            margin: "0 0 0.75rem",
            fontFamily: "'Lora', Georgia, serif",
          }}
        >
          {event.description}
        </p>

        {/* Concept pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            background: `${color}20`,
            border: `1px solid ${color}50`,
            borderRadius: "6px",
            padding: "4px 10px",
          }}
        >
          <span style={{ color: accent, fontSize: "0.65rem" }}>◆</span>
          <span
            style={{
              color: accent,
              fontSize: "0.68rem",
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "0.03em",
            }}
          >
            {event.concept}
          </span>
        </div>

        {/* Connector dot */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            [isLeft ? "right" : "left"]: "-18px",
            transform: "translate(0,-50%)",
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: color,
            boxShadow: `0 0 10px ${color}`,
          }}
        />
      </div>
    </div>
  );
}

function PeriodSection({ period, onIntersect }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} style={{ marginBottom: "5rem" }}>
      {/* Period Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "2.5rem",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-20px)",
          transition: "all 0.7s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "14px",
            background: `${period.color}22`,
            border: `2px solid ${period.color}66`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.8rem",
            flexShrink: 0,
            boxShadow: `0 0 20px ${period.color}30`,
          }}
        >
          {period.icon}
        </div>
        <div>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: period.accent,
              fontSize: "1.6rem",
              margin: 0,
              fontWeight: 700,
            }}
          >
            {period.period}
          </h2>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "#6B7280",
              fontSize: "0.78rem",
              letterSpacing: "0.1em",
            }}
          >
            {period.year}
          </span>
        </div>
        <div
          style={{
            flex: 1,
            height: "1px",
            background: `linear-gradient(to right, ${period.color}66, transparent)`,
            marginLeft: "1rem",
          }}
        />
      </div>

      {/* Events */}
      <div style={{ position: "relative" }}>
        {/* Center line */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            bottom: 0,
            width: "1px",
            background: `linear-gradient(to bottom, ${period.color}88, ${period.color}22)`,
            transform: "translateX(-50%)",
          }}
        />

        {period.events.map((event, i) => (
          
          <EventCard
            key={i}
            event={event}
            color={period.color}
            accent={period.accent}
            index={i}
            isVisible={visible}
          />
        ))}
      </div>
      {/* Period Image */}
{period.image && (
  <div
    style={{
      marginTop: "3rem",
      textAlign: "center",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(20px)",
      transition: "all 0.8s ease",
    }}
  >
    <img
      src={period.image}
      alt={period.period}
      style={{
        width: "100%",
        maxWidth: "700px",
        borderRadius: "14px",
        border: `2px solid ${period.color}55`,
        boxShadow: `0 10px 40px ${period.color}30`,
      }}
    />
  </div>
)}
    </section>
  );
}

export default function HistoriaEtica() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0D0B08",
        backgroundImage: `
          radial-gradient(ellipse at 20% 20%, #1a0f0055 0%, transparent 60%),
          radial-gradient(ellipse at 80% 80%, #0a1a2a55 0%, transparent 60%)
        `,
        color: "#E8D5BE",
        fontFamily: "'Lora', Georgia, serif",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Lora:ital,wght@0,400;0,500;1,400&family=JetBrains+Mono:wght@400;500&display=swap');
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0D0B08; }
        ::-webkit-scrollbar-thumb { background: #C8860A55; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #C8860A; }
        * { box-sizing: border-box; }
      `}</style>

      {/* Sticky Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: scrolled ? "rgba(13,11,8,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(200,134,10,0.2)" : "none",
          transition: "all 0.3s ease",
          padding: "1rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span style={{ fontSize: "1.4rem" }}>⚖️</span>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1rem",
              color: "#C8860A",
              letterSpacing: "0.05em",
            }}
          >
            Historia de la Ética
          </span>
        </div>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.65rem",
            color: "#4B5563",
            letterSpacing: "0.1em",
          }}
        >
          FILOSOFÍA MORAL · LÍNEA DE TIEMPO
        </span>
      </header>

      {/* Hero */}
      <div
        style={{
          textAlign: "center",
          padding: "5rem 2rem 4rem",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        {/* Decorative top line */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <div style={{ height: "1px", width: "80px", background: "linear-gradient(to right, transparent, #C8860A)" }} />
          <span style={{ fontSize: "2.5rem" }}>⚖️</span>
          <div style={{ height: "1px", width: "80px", background: "linear-gradient(to left, transparent, #C8860A)" }} />
        </div>

        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 900,
            lineHeight: 1.1,
            margin: "0 0 1rem",
            background: "linear-gradient(135deg, #F0E6D3 0%, #C8860A 50%, #FFD166 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Historia de la Ética
        </h1>

        <p
          style={{
            fontFamily: "'Lora', Georgia, serif",
            fontStyle: "italic",
            color: "#8C7B6B",
            fontSize: "1.05rem",
            lineHeight: 1.8,
            maxWidth: "560px",
            margin: "0 auto 2rem",
          }}
        >
          Un recorrido por los grandes sistemas morales que han guiado el pensamiento humano, desde los filósofos griegos hasta la ética contemporánea.
        </p>

        {/* Stats */}
        <div style={{ display: "flex", justifyContent: "center", gap: "2.5rem", flexWrap: "wrap" }}>
          {[
            { num: "5", label: "Períodos" },
            { num: "22+", label: "Filósofos" },
            { num: "2600", label: "Años de historia" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "2rem",
                  fontWeight: 700,
                  color: "#C8860A",
                }}
              >
                {s.num}
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.65rem",
                  color: "#4B5563",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div
          style={{
            marginTop: "3rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
            animation: "bounce 2s infinite",
          }}
        >
          <span style={{ color: "#4B5563", fontSize: "0.7rem", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}>
            DESPLÁZATE PARA EXPLORAR
          </span>
          <span style={{ color: "#C8860A", fontSize: "1.2rem" }}>↓</span>
        </div>
      </div>

      {/* Timeline */}
      <main
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "0 2rem 6rem",
        }}
      >
        {ethicsData.map((period, i) => (
          <PeriodSection key={i} period={period} />
        ))}

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            borderTop: "1px solid rgba(200,134,10,0.2)",
            paddingTop: "3rem",
            marginTop: "2rem",
          }}
        >
          <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>⚖️</div>
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              color: "#4B5563",
              fontSize: "1rem",
            }}
          >
            "La filosofía moral es el intento de pensar con claridad sobre lo que importa."
          </p>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", color: "#3B3025", fontSize: "0.65rem", marginTop: "0.5rem" }}>
            — TAREA ACADÉMICA · HISTORIA DE LA ÉTICA
          </p>
        </div>
      </main>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
