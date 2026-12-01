// Named concept and historical nodes supplement the invention records in the graph.
// Dates identify a documented milestone. Conceptual relationships have no implied chronology.
export const knowledgeNodes = [
  {
    id: "electromagnetic-force",
    name: "Current and magnetic force",
    kind: "Discovery",
    year: 1820,
    period: "1820 · Ørsted’s current and compass experiment",
  },
  {
    id: "induction",
    name: "Electromagnetic induction",
    kind: "Discovery",
    year: 1831,
    period: "1831 · Faraday’s induction ring",
  },
  {
    id: "ray-optics",
    name: "Ray optics",
    kind: "Concept",
    year: 1020,
    period: "11th century · Ibn al-Haytham’s optical studies",
  },
  {
    id: "boolean-algebra",
    name: "Boolean algebra",
    kind: "Concept",
    year: 1847,
    period: "1847 · Boole’s The Mathematical Analysis of Logic",
  },
  {
    id: "analytical-engine",
    name: "Analytical Engine",
    kind: "Historical design",
    year: 1837,
    period: "1830s · Babbage’s designs",
  },
  {
    id: "computer",
    name: "Digital computer",
    kind: "Technology",
    year: 1940,
    period: "1940s · early digital machines",
  },
  {
    id: "feedback",
    name: "Negative feedback",
    kind: "Concept",
    year: 1788,
    period: "1788 · a mechanical feedback example",
  },
];

const source = {
  motor: [
    "Royal Institution · Electromagnetic rotation",
    "https://www.rigb.org/explore-science/explore/collection/michael-faradays-electric-magnetic-rotation-apparatus-motor",
  ],
  induction: [
    "Royal Institution · Faraday’s induction ring",
    "https://www.rigb.org/index.php/explore-science/explore/collection/michael-faradays-ring-coil-apparatus",
  ],
  generator: [
    "Royal Institution · Faraday’s generator",
    "https://www.rigb.org/explore-science/explore/collection/michael-faradays-generator",
  ],
  clock: [
    "Science Museum Group · Weight-driven clock movement",
    "https://collection.sciencemuseumgroup.org.uk/objects/co8557995/gothic-style-german-chamber-clock-lantern-clock-foliot",
  ],
  governor: [
    "Science Museum Group · Boulton and Watt’s 1788 engine",
    "https://collection.sciencemuseumgroup.org.uk/objects/co50948/rotative-steam-engine-by-boulton-and-watt-1788-beam-engine-steam-engine",
  ],
  mill: [
    "American Precision Museum · Brown & Sharpe universal mill",
    "https://americanprecision.org/learning-resources/machine-of-the-month-brown-sharpe-universal-mill/",
  ],
  calc: [
    "Computer History Museum · Schickard’s calculator and the Pascaline",
    "https://www.computerhistory.org/revolution/calculators/1/47",
  ],
  shannon: [
    "Computer History Museum · How do digital computers think?",
    "https://www.computerhistory.org/revolution/digital-logic/12/269",
  ],
  loom: [
    "Computer History Museum · Punched cards and the Jacquard loom",
    "https://www.computerhistory.org/storageengine/punched-cards-control-jacquard-loom/",
  ],
  lenses: [
    "OpenStax · Microscopes and telescopes",
    "https://openstax.org/books/university-physics-volume-3/pages/2-8-microscopes-and-telescopes",
  ],
  camera: [
    "Harry Ransom Center · The Niépce heliograph",
    "https://www.hrc.utexas.edu/niepce-heliograph/",
  ],
  trans: [
    "Computer History Museum · The point-contact transistor",
    "https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/",
  ],
  pend: [
    "Museo Galileo · Application of the pendulum to the clock",
    "https://catalogue.museogalileo.it/object/ApplicationPendulumToClock.html",
  ],
  cold: [
    "ASME · Perkins vapor-compression cycle",
    "https://www.asme.org/about-asme/engineering-history/landmarks/274-perkins-vapor-compression-cycle-for-refrigeration",
  ],
  pump: [
    "ASME · Newcomen engine",
    "https://www.asme.org/about-asme/engineering-history/landmarks/70-newcomen-engine",
  ],
};

// "documented" needs a historical apparatus or a written record of influence.
// "technological" is a functional dependency. "conceptual" is an explanatory connection.
function edge(from, to, type, detail, reference) {
  const [title, url] = source[reference];
  return { from, to, type, detail, source: { title, url } };
}

export const relationships = [
  edge(
    "electromagnetic-force",
    "motor",
    "documented",
    "Faraday’s rotation experiment grew out of work on the interaction of current and magnetic needles.",
    "motor",
  ),
  edge(
    "battery",
    "motor",
    "documented",
    "Faraday’s early apparatus used a battery to supply the current driving continuous rotation.",
    "motor",
  ),
  edge(
    "electromagnetic-force",
    "electromagnet",
    "conceptual",
    "A current-carrying winding generates a field, which a magnetizable core can concentrate.",
    "motor",
  ),
  edge(
    "induction",
    "generator",
    "documented",
    "Faraday developed a generator soon after demonstrating that changing magnetic flux could induce a current.",
    "generator",
  ),
  edge(
    "induction",
    "transformer",
    "documented",
    "Faraday’s ring carried two windings and exhibited the mutual induction used in transformers.",
    "induction",
  ),
  edge(
    "motor",
    "generator",
    "conceptual",
    "The two machines relate shaft work to electrical work in opposite directions.",
    "generator",
  ),
  edge(
    "gears",
    "clock",
    "technological",
    "A clock train carries torque to its escapement and sets the rates of its indicators.",
    "clock",
  ),
  edge(
    "gears",
    "calculator",
    "technological",
    "Mechanical digit wheels and carry mechanisms transmit discrete steps between place values.",
    "calc",
  ),
  edge(
    "gears",
    "milling",
    "technological",
    "Geared machine-tool drives can set the ratio between a drive shaft and the spindle or feed.",
    "mill",
  ),
  edge(
    "pendulum",
    "pendulum-clock",
    "documented",
    "Seventeenth-century clock designers explicitly adopted pendulum oscillation to regulate the escape wheel.",
    "pend",
  ),
  edge(
    "steam",
    "pump",
    "documented",
    "Newcomen’s atmospheric engine drove mine pumps.",
    "pump",
  ),
  edge(
    "governor",
    "steam",
    "documented",
    "The surviving 1788 Boulton and Watt rotative engine incorporated a centrifugal governor.",
    "governor",
  ),
  edge(
    "feedback",
    "governor",
    "conceptual",
    "A rise in shaft speed moves the weights and opposes the increase in drive.",
    "governor",
  ),
  edge(
    "ray-optics",
    "telescope",
    "conceptual",
    "A ray construction connects the objective’s image to the angular view through the eyepiece.",
    "lenses",
  ),
  edge(
    "ray-optics",
    "microscope",
    "conceptual",
    "A short-focus objective and an eyepiece can magnify a nearby specimen in successive stages.",
    "lenses",
  ),
  edge(
    "ray-optics",
    "camera",
    "conceptual",
    "Projection maps points in a scene to a light-sensitive plane.",
    "camera",
  ),
  edge(
    "camera-obscura",
    "camera",
    "documented",
    "Niépce experimented with the camera obscura while seeking to fix its projected image.",
    "camera",
  ),
  edge(
    "boolean-algebra",
    "logic-gates",
    "documented",
    "Shannon applied Boole’s algebra to the design of switching circuits.",
    "shannon",
  ),
  edge(
    "relay",
    "logic-gates",
    "documented",
    "Shannon showed how relay contact networks could implement specified Boolean conditions.",
    "shannon",
  ),
  edge(
    "transistor",
    "logic-gates",
    "technological",
    "Semiconductor switches can realize the conducting paths specified by a gate.",
    "trans",
  ),
  edge(
    "logic-gates",
    "computer",
    "technological",
    "Gates combine into circuits for arithmetic, decisions and memory.",
    "shannon",
  ),
  edge(
    "loom",
    "analytical-engine",
    "documented",
    "Babbage’s plan to use punched cards for control followed the example of patterned weaving.",
    "loom",
  ),
  edge(
    "refrigerator",
    "heat-pump",
    "documented",
    "Vapor compression developed for refrigeration became a basis for heat pumps.",
    "cold",
  ),
];
