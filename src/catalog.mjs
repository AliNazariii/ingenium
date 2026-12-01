// Dates locate the milestones qualified in "period". They do not assert absolute priority.
export const catalog = [
  {
    "id": "lever",
    "name": "Lever",
    "aliases": [
      "Pry bar",
      "balance beam"
    ],
    "category": "Mechanical systems",
    "year": -25,
    "period": "Antiquity · described by Vitruvius in the 1st century BCE",
    "contributors": [
      "Ancient builders",
      "Vitruvius (writer)"
    ],
    "history": "A lever was ordinary workshop equipment long before Roman authors described it. Vitruvius explained how a person with a bar could raise a weight beyond their unassisted strength.",
    "problem": "Lift or balance a load with a limited applied force.",
    "principles": [
      "Mechanical advantage",
      "Torque",
      "Conservation of energy"
    ],
    "materials": [
      "Rigid beam",
      "Bearing surface"
    ],
    "components": [
      "Effort arm",
      "Fulcrum",
      "Load arm"
    ],
    "flow": "The hand does work on one arm and the other arm lifts the load.",
    "sequence": [
      "Apply force to the effort arm",
      "Turn the beam about the fulcrum",
      "Raise the load through a shorter distance"
    ],
    "parameters": [
      "Effort-arm length",
      "Load-arm length",
      "Applied force"
    ],
    "limitations": "Bearing friction and flex reduce the gain in a real bar.",
    "variants": "The position of effort, load and pivot distinguishes the three classes of lever.",
    "related": [
      "pulley",
      "hydraulic",
      "governor"
    ],
    "sources": [
      {
        "title": "Vitruvius · On Architecture, Book X (LacusCurtius)",
        "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/10%2A.html"
      },
      {
        "title": "Museo Galileo · Simple machines",
        "url": "https://catalogue.museogalileo.it/indepth/SimpleMachines.html"
      }
    ]
  },
  {
    "id": "pulley",
    "name": "Pulley",
    "aliases": [
      "Block and tackle",
      "sheave"
    ],
    "category": "Mechanical systems",
    "year": -25,
    "period": "Antiquity · Roman lifting machines documented in the 1st century BCE",
    "contributors": [
      "Ancient riggers and builders",
      "Vitruvius (writer)"
    ],
    "history": "Vitruvius described cranes with ropes and multiple sheaves for lifting stone. Counting the rope segments that support a moving block explains how a similar rig can serve quite different loads.",
    "problem": "Raise loads or change the direction of a pull.",
    "principles": [
      "Mechanical advantage",
      "Tension",
      "Conservation of energy"
    ],
    "materials": [
      "Flexible rope",
      "Axle bearings"
    ],
    "components": [
      "Sheave",
      "Rope",
      "Moving block",
      "Fixed support"
    ],
    "flow": "A pull takes up rope while several tensioned segments support the moving block.",
    "sequence": [
      "Tension the line",
      "Rotate each free sheave",
      "Lift the supported block"
    ],
    "parameters": [
      "Supporting strands",
      "Load weight",
      "Pull distance"
    ],
    "limitations": "Unequal tension, rope stiffness and sheave friction reduce the ideal gain.",
    "variants": "A single fixed pulley only redirects a force. A moving block can multiply force.",
    "related": [
      "lever",
      "elevator"
    ],
    "sources": [
      {
        "title": "Vitruvius · On Architecture, Book X (LacusCurtius)",
        "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/10%2A.html"
      },
      {
        "title": "Museo Galileo · Simple machines",
        "url": "https://catalogue.museogalileo.it/indepth/SimpleMachines.html"
      }
    ]
  },
  {
    "id": "gears",
    "name": "Gear train",
    "aliases": [
      "Gear systems",
      "cogwheels",
      "compound gears"
    ],
    "category": "Mechanical systems",
    "year": -150,
    "period": "2nd century BCE · Antikythera mechanism",
    "contributors": [
      "Hellenistic instrument makers (individuals unknown)"
    ],
    "history": "Fragments recovered from the Antikythera shipwreck preserve bronze gears that linked astronomical cycles. Tooth counts let researchers reconstruct motions even where the original instrument is incomplete.",
    "problem": "Transmit rotation while choosing a speed ratio and direction.",
    "principles": [
      "Mechanical advantage",
      "Angular velocity",
      "Conservation of energy"
    ],
    "materials": [
      "Toothed wheels",
      "Aligned shafts",
      "Bearings"
    ],
    "components": [
      "Driver",
      "Driven gear",
      "Intermediate shaft"
    ],
    "flow": "Shaft work passes from each driving tooth to a tooth on the mating wheel.",
    "sequence": [
      "Turn the input shaft",
      "Mesh teeth at a common pitch speed",
      "Read output speed and torque"
    ],
    "parameters": [
      "Tooth count",
      "Driving speed",
      "Shaft arrangement"
    ],
    "limitations": "Rigid meshing ignores backlash, friction and tooth elasticity.",
    "variants": "An idler reverses direction at each mesh. Compound stages put two wheels on one shaft.",
    "related": [
      "clock",
      "calculator",
      "milling",
      "bicycle"
    ],
    "sources": [
      {
        "title": "National Archaeological Museum, Athens · Gear trains in the Antikythera mechanism",
        "url": "https://antikythera-mechanism.namuseum.gr/en/engineer/"
      },
      {
        "title": "National Archaeological Museum, Athens · Dating the mechanism",
        "url": "https://antikythera-mechanism.namuseum.gr/en/science-historian/"
      }
    ]
  },
  {
    "id": "screw",
    "name": "Screw",
    "aliases": [
      "Threaded screw",
      "power screw"
    ],
    "category": "Mechanical systems",
    "year": -25,
    "period": "Antiquity · described in the 1st century BCE",
    "contributors": [
      "Ancient Mediterranean mechanics",
      "Vitruvius (writer)"
    ],
    "history": "Ancient mechanical traditions used helical geometry for lifting water and for applying pressure. A threaded power screw turns that geometry into controlled straight-line travel.",
    "problem": "Advance a load gradually with a rotating input.",
    "principles": [
      "Mechanical advantage",
      "Torque",
      "Friction"
    ],
    "materials": [
      "Mating threads",
      "Rigid screw stock"
    ],
    "components": [
      "Thread",
      "Nut",
      "Drive head"
    ],
    "flow": "Torque on a thread produces an axial force against the mating surface.",
    "sequence": [
      "Turn the shaft",
      "Slide mating helical faces",
      "Advance by one lead per revolution"
    ],
    "parameters": [
      "Thread lead",
      "Applied torque",
      "Friction coefficient"
    ],
    "limitations": "Thread friction consumes work and can make a screw self-lock.",
    "variants": "A power screw drives a nut or load. A water screw transports pockets of liquid along a helix.",
    "related": [
      "printing",
      "milling",
      "pump"
    ],
    "sources": [
      {
        "title": "Museo Galileo · Simple machines",
        "url": "https://catalogue.museogalileo.it/indepth/SimpleMachines.html"
      },
      {
        "title": "Vitruvius · On Architecture, Book X (LacusCurtius)",
        "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/10%2A.html"
      }
    ]
  },
  {
    "id": "clock",
    "name": "Mechanical clock",
    "aliases": [
      "Escapement clock",
      "weight-driven clock"
    ],
    "category": "Mechanical systems",
    "year": 1300,
    "period": "Late Middle Ages · European tower clocks around 1300",
    "contributors": [
      "Medieval clockmakers",
      "Later escapement makers"
    ],
    "history": "Early European mechanical clocks regulated a descending weight with toothed wheels and an escapement. Their verge-and-foliot regulators preceded the pendulum regulator shown in the lab.",
    "problem": "Divide a source of slow mechanical work into countable time intervals.",
    "principles": [
      "Oscillation",
      "Mechanical transmission",
      "Energy transfer"
    ],
    "materials": [
      "Cut gears",
      "Bearings",
      "Weight or spring"
    ],
    "components": [
      "Weight",
      "Gear train",
      "Escapement",
      "Oscillator",
      "Indicator"
    ],
    "flow": "Stored energy reaches the escapement, which delivers small impulses and meters the train.",
    "sequence": [
      "Release stored energy",
      "Alternately lock and free the escape wheel",
      "Accumulate releases at the dial"
    ],
    "parameters": [
      "Oscillator period",
      "Gear ratio",
      "Stored energy"
    ],
    "limitations": "Bearing drag and impulse disturbances make a physical clock drift.",
    "variants": "Early examples used a foliot. Later designs used pendulums or spring balances.",
    "related": [
      "gears",
      "pendulum",
      "pendulum-clock"
    ],
    "sources": [
      {
        "title": "Museo Galileo · Measuring time",
        "url": "https://exhibits.museogalileo.it/waldseemuller/ewal.php?c%5B%5D=38906"
      },
      {
        "title": "Science Museum Group · German chamber clock and foliot",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co8557995/gothic-style-german-chamber-clock-lantern-clock-foliot"
      },
      {
        "title": "Museo Galileo · Application of the pendulum to the clock",
        "url": "https://catalogue.museogalileo.it/object/ApplicationPendulumToClock.html"
      }
    ]
  },
  {
    "id": "pendulum-clock",
    "name": "Pendulum clock",
    "aliases": [
      "Regulator clock"
    ],
    "category": "Mechanical systems",
    "year": 1657,
    "period": "1656–57 · Huygens design and Coster patent",
    "contributors": [
      "Christiaan Huygens",
      "Salomon Coster",
      "Galileo Galilei (earlier proposal)"
    ],
    "history": "Huygens designed a practical pendulum clock and Coster obtained a Dutch patent in 1657. Earlier drawings associated with Galileo and later priority disputes distinguish the idea from a working commercial instrument.",
    "problem": "Keep a gear train advancing at repeatable intervals.",
    "principles": [
      "Oscillation",
      "Gravity",
      "Mechanical transmission"
    ],
    "materials": [
      "Low-friction pivot",
      "Escapement",
      "Clockwork"
    ],
    "components": [
      "Pendulum bob",
      "Suspension",
      "Escape wheel",
      "Hands"
    ],
    "flow": "A falling weight replenishes oscillator losses while pendulum crossings release the escape wheel.",
    "sequence": [
      "Release a tooth",
      "Impulse the pendulum",
      "Count the next half-swing"
    ],
    "parameters": [
      "Pendulum length",
      "Swing amplitude",
      "Local gravity"
    ],
    "limitations": "Changes in length, acceleration or amplitude alter the rate.",
    "variants": "Cycloidal guides and later small-amplitude escapements offered different routes to regularity.",
    "related": [
      "pendulum",
      "clock",
      "gears"
    ],
    "sources": [
      {
        "title": "Museo Galileo · Application of the pendulum to the clock",
        "url": "https://catalogue.museogalileo.it/object/ApplicationPendulumToClock.html"
      },
      {
        "title": "Science Museum Group · Salomon Coster’s early pendulum clock",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co1031/early-pendulum-clock-by-salomon-coster-c-1657"
      },
      {
        "title": "Museo Galileo · Isochronism of the pendulum",
        "url": "https://catalogue.museogalileo.it/indepth/IsochronismPendulum.html"
      }
    ]
  },
  {
    "id": "governor",
    "name": "Mechanical governor",
    "aliases": [
      "Centrifugal governor",
      "flyball governor"
    ],
    "category": "Mechanical systems",
    "year": 1788,
    "period": "1788 · governor on the Boulton and Watt rotative engine",
    "contributors": [
      "James Watt",
      "Matthew Boulton",
      "Millwrights (governor antecedents)"
    ],
    "history": "The Science Museum’s surviving 1788 engine carries an early speed governor. The linkage made the engine’s own shaft speed influence steam admission as the workshop load changed.",
    "problem": "Keep a machine near a chosen speed when its load varies.",
    "principles": [
      "Feedback control",
      "Rotational dynamics",
      "Negative feedback"
    ],
    "materials": [
      "Rotating shaft",
      "Weighted linkage",
      "Adjustable valve"
    ],
    "components": [
      "Flyweights",
      "Spindle",
      "Sliding sleeve",
      "Throttle"
    ],
    "flow": "Shaft speed positions the weights, whose linkage adjusts the energy supplied to the shaft.",
    "sequence": [
      "Speed rises",
      "The flyweights lift and the sleeve moves",
      "The throttle reduces drive"
    ],
    "parameters": [
      "Load torque",
      "Feedback gain",
      "Response time"
    ],
    "limitations": "Lag can cause hunting and proportional feedback can leave a steady speed error.",
    "variants": "Centrifugal, spring-loaded and electronic governors sense and actuate in different ways.",
    "related": [
      "steam",
      "motor"
    ],
    "sources": [
      {
        "title": "Science Museum Group · Boulton and Watt’s 1788 rotative engine",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co50948/rotative-steam-engine-by-boulton-and-watt-1788-beam-engine-steam-engine"
      },
      {
        "title": "Smithsonian Studies in History and Technology · Feedback Mechanisms in the Historical Collections",
        "url": "https://repository.si.edu/server/api/core/bitstreams/6209f5f4-9488-4f0a-bf6f-0250cfe12568/content"
      },
      {
        "title": "ASME · Boulton and Watt engines and governors",
        "url": "https://www.asme.org/about-asme/engineering-history/landmarks/111-boulton-watt-rotative-steam-engine"
      }
    ]
  },
  {
    "id": "bicycle",
    "name": "Bicycle drivetrain",
    "aliases": [
      "Bicycle transmission",
      "chain drive"
    ],
    "category": "Mechanical systems",
    "year": 1885,
    "period": "1885 · Rover safety bicycle",
    "contributors": [
      "John Kemp Starley",
      "Starley & Sutton workshop"
    ],
    "history": "The Rover drove its rear wheel through a chain. A designer could select the distance traveled per pedal turn without making the front wheel of the bicycle dangerously large.",
    "problem": "Match a rider’s pedaling rate to wheel speed and available torque.",
    "principles": [
      "Mechanical advantage",
      "Angular velocity",
      "Conservation of energy"
    ],
    "materials": [
      "Roller chain",
      "Sprocket teeth",
      "Wheel bearings"
    ],
    "components": [
      "Cranks",
      "Chainring",
      "Chain",
      "Rear sprocket",
      "Wheel"
    ],
    "flow": "Work at the pedal turns the chainring, pulls the chain and rotates the rear hub.",
    "sequence": [
      "Turn the cranks",
      "Move one chain pitch per passing tooth",
      "Rotate the wheel through the selected ratio"
    ],
    "parameters": [
      "Front teeth",
      "Rear teeth",
      "Cadence",
      "Wheel circumference"
    ],
    "limitations": "Air resistance, tire deformation and chain losses affect road speed under load.",
    "variants": "Direct drive, chain drive, geared hubs and derailleur systems select ratios differently.",
    "related": [
      "gears",
      "lever"
    ],
    "sources": [
      {
        "title": "Science Museum Group · Rover safety bicycle, 1885",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co25833/rover-safety-bicycle"
      },
      {
        "title": "The Henry Ford · Safety bicycles and the chain drive",
        "url": "https://www.thehenryford.org/collections/explore/artifact/462405"
      }
    ]
  },
  {
    "id": "hydraulic",
    "name": "Hydraulic press",
    "aliases": [
      "Bramah press"
    ],
    "category": "Mechanical systems",
    "year": 1796,
    "period": "1790s · Bramah’s industrial hydraulic press",
    "contributors": [
      "Joseph Bramah",
      "Blaise Pascal (pressure principle)"
    ],
    "history": "Bramah applied pressure transmission to an industrial press in the 1790s. A small input piston could create a large pressing force at a larger ram.",
    "problem": "Apply a large compressive force with a smaller input force.",
    "principles": [
      "Pressure",
      "Mechanical advantage",
      "Conservation of energy"
    ],
    "materials": [
      "Confined liquid",
      "Sealed cylinders"
    ],
    "components": [
      "Input piston",
      "Liquid passage",
      "Output ram"
    ],
    "flow": "The input does pressure-volume work and the larger piston trades travel for force.",
    "sequence": [
      "Push the small piston",
      "Transmit the pressure increase",
      "Move the large piston a shorter distance"
    ],
    "parameters": [
      "Piston areas",
      "Input force",
      "Input travel"
    ],
    "limitations": "Ideal equal pressure assumes negligible height differences, leakage and seal friction.",
    "variants": "Industrial presses often use pumps and working strokes distinct from a two-piston classroom model.",
    "related": [
      "pump",
      "lever",
      "elevator"
    ],
    "sources": [
      {
        "title": "ASME · ALCOA hydraulic forging press",
        "url": "https://www.asme.org/about-asme/engineering-history/landmarks/71-alcoa-50000-ton-hydraulic-forging-press"
      },
      {
        "title": "OpenStax · Pascal’s principle and hydraulics",
        "url": "https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics"
      }
    ]
  },
  {
    "id": "pendulum",
    "name": "Pendulum",
    "aliases": [
      "Simple pendulum",
      "gravity pendulum"
    ],
    "category": "Mechanical systems",
    "year": 1600,
    "period": "Around 1600 · Galileo’s pendulum studies",
    "contributors": [
      "Galileo Galilei",
      "Christiaan Huygens"
    ],
    "history": "Galileo investigated the regularity of pendulum swings. A circular pendulum departs from equal-period motion at large amplitudes, a distinction central to Huygens’s later clock research.",
    "problem": "Provide a repeatable motion for timing and measuring gravity.",
    "principles": [
      "Oscillation",
      "Gravity",
      "Conservation of energy"
    ],
    "materials": [
      "Suspension",
      "Concentrated mass"
    ],
    "components": [
      "Pivot",
      "Rod or cord",
      "Bob"
    ],
    "flow": "Gravitational potential energy becomes kinetic energy on descent and returns on ascent.",
    "sequence": [
      "Release the bob",
      "Pass through equilibrium at maximum speed",
      "Reverse at the far turning point"
    ],
    "parameters": [
      "Length",
      "Gravity",
      "Initial angle",
      "Damping"
    ],
    "limitations": "The small-angle period loses accuracy at large angles. Damping changes amplitude over time.",
    "variants": "The point-mass pendulum differs from a physical pendulum with a distributed mass.",
    "related": [
      "clock",
      "pendulum-clock"
    ],
    "sources": [
      {
        "title": "Museo Galileo · Isochronism of the pendulum",
        "url": "https://catalogue.museogalileo.it/indepth/IsochronismPendulum.html"
      },
      {
        "title": "Museo Galileo · Application of the pendulum to the clock",
        "url": "https://catalogue.museogalileo.it/object/ApplicationPendulumToClock.html"
      }
    ]
  },
  {
    "id": "steam",
    "name": "Steam engine",
    "aliases": [
      "Reciprocating steam engine",
      "rotative engine"
    ],
    "category": "Energy and thermodynamics",
    "year": 1712,
    "period": "1712 · Newcomen atmospheric pumping engine",
    "contributors": [
      "Thomas Newcomen",
      "John Calley",
      "James Watt",
      "Matthew Boulton"
    ],
    "history": "Newcomen and Calley’s early engine pumped mines by condensing steam inside a cylinder. Later Watt engines separated condensation and drove rotating factory shafts. The lab follows a later crank engine.",
    "problem": "Turn a pressure difference into useful reciprocating or rotary work.",
    "principles": [
      "Pressure",
      "Heat transfer",
      "Energy transfer"
    ],
    "materials": [
      "Steam source",
      "Machined cylinder",
      "Linkage"
    ],
    "components": [
      "Steam source",
      "Valve",
      "Cylinder",
      "Piston",
      "Connecting rod",
      "Crankshaft",
      "Flywheel"
    ],
    "flow": "Thermal energy maintains a working fluid whose pressure moves a piston and turns a shaft.",
    "sequence": [
      "Admit working fluid",
      "Drive the piston and crank",
      "Exhaust and return for another stroke"
    ],
    "parameters": [
      "Pressure difference",
      "Valve timing",
      "Load",
      "Shaft speed"
    ],
    "limitations": "Steam states and boiler dynamics require a fuller thermodynamic model.",
    "variants": "Atmospheric pumping, rotative, condensing and noncondensing machines represent distinct designs.",
    "related": [
      "governor",
      "pump",
      "steam-turbine"
    ],
    "sources": [
      {
        "title": "ASME · Newcomen engine",
        "url": "https://www.asme.org/about-asme/engineering-history/landmarks/70-newcomen-engine"
      },
      {
        "title": "Science Museum Group · Boulton and Watt’s 1788 rotative engine",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co50948/rotative-steam-engine-by-boulton-and-watt-1788-beam-engine-steam-engine"
      }
    ]
  },
  {
    "id": "steam-turbine",
    "name": "Steam turbine",
    "aliases": [
      "Reaction turbine",
      "impulse turbine"
    ],
    "category": "Energy and thermodynamics",
    "year": 1884,
    "period": "1884 · Parsons compound reaction turbine",
    "contributors": [
      "Charles Algernon Parsons",
      "Gustaf de Laval"
    ],
    "history": "Parsons distributed expansion across stages of a rotating turbine. His approach and contemporary impulse machines helped make compact high-speed shaft power available for electrical generation.",
    "problem": "Convert a continuous expanding flow into rotary power.",
    "principles": [
      "Energy transfer",
      "Angular momentum",
      "Fluid flow"
    ],
    "materials": [
      "Blade rows",
      "Rotor bearings",
      "Steam supply"
    ],
    "components": [
      "Stationary guide blades",
      "Rotor blades",
      "Shaft",
      "Exhaust"
    ],
    "flow": "Steam loses enthalpy as blade rows direct its momentum into a turning shaft.",
    "sequence": [
      "Direct the flow",
      "Exchange momentum with rotor blades",
      "Exhaust at lower available energy"
    ],
    "parameters": [
      "Mass flow",
      "Pressure ratio",
      "Blade speed"
    ],
    "limitations": "Moisture, exhaust losses and leakage reduce useful output.",
    "variants": "Impulse and reaction stages distribute pressure drop differently.",
    "related": [
      "generator",
      "steam"
    ],
    "sources": [
      {
        "title": "ASME · Charles A. Parsons",
        "url": "https://www.asme.org/topics-resources/content/charles-a-parsons"
      }
    ]
  },
  {
    "id": "combustion",
    "name": "Internal combustion engine",
    "aliases": [
      "Four-stroke engine",
      "Otto engine"
    ],
    "category": "Energy and thermodynamics",
    "year": 1876,
    "period": "1876 · Otto four-stroke engine",
    "contributors": [
      "Nikolaus Otto",
      "Crossley Brothers (manufacturing)"
    ],
    "history": "The adoption of Otto’s four-stroke cycle followed earlier gas engines. Crossley Brothers obtained rights in 1876 and produced four-stroke engines for industrial use.",
    "problem": "Convert energy released inside a cylinder into shaft work.",
    "principles": [
      "Heat transfer",
      "Pressure",
      "Energy transfer"
    ],
    "materials": [
      "Cylinder",
      "Timed valves",
      "Crank linkage"
    ],
    "components": [
      "Cylinder",
      "Piston",
      "Valve pair",
      "Connecting rod",
      "Crankshaft"
    ],
    "flow": "A working gas receives energy inside the cylinder, expands and transfers work to the shaft.",
    "sequence": [
      "Admit and compress the working charge",
      "Add heat and expand",
      "Discharge the working gas"
    ],
    "parameters": [
      "Swept volume",
      "Cycle frequency",
      "Load torque"
    ],
    "limitations": "The ideal cycle omits heat loss, friction and finite combustion duration.",
    "variants": "Piston engines also use two-stroke and compression-ignition cycles.",
    "related": [
      "steam",
      "stirling"
    ],
    "sources": [
      {
        "title": "Science Museum Group · Crossley Brothers and Otto engine production",
        "url": "https://collection.sciencemuseumgroup.org.uk/people/ap20258/crossley-brothers"
      },
      {
        "title": "ASME · Coolspring Power Museum engine collection",
        "url": "https://www.asme.org/wwwasmeorg/media/resourcefiles/aboutasme/who%20we%20are/engineering%20history/landmarks/215-coolspring-power-museum.pdf"
      }
    ]
  },
  {
    "id": "stirling",
    "name": "Stirling engine",
    "aliases": [
      "Hot-air engine",
      "regenerative engine"
    ],
    "category": "Energy and thermodynamics",
    "year": 1816,
    "period": "Around 1816 · Stirling’s hot-air engine",
    "contributors": [
      "Robert Stirling"
    ],
    "history": "Stirling’s hot-air engine kept the working gas inside the engine while heat crossed its boundary. A regenerator stored heat temporarily as the gas shuttled between hot and cold regions.",
    "problem": "Produce shaft work from an externally supplied temperature difference.",
    "principles": [
      "Heat transfer",
      "Energy transfer",
      "Pressure"
    ],
    "materials": [
      "Heat exchangers",
      "Sealed working space",
      "Regenerator material"
    ],
    "components": [
      "Heater",
      "Cooler",
      "Regenerator",
      "Displacer",
      "Power piston"
    ],
    "flow": "External heat expands the hot gas. Cooling reduces the work needed for compression.",
    "sequence": [
      "Move gas to the hot region",
      "Expand against the power piston",
      "Cool, compress and regenerate"
    ],
    "parameters": [
      "Hot temperature",
      "Cold temperature",
      "Swept volume",
      "Phase angle"
    ],
    "limitations": "Heat leakage, dead volume and finite transfer rates limit power.",
    "variants": "Alpha, beta and gamma layouts distribute displacement and power pistons differently.",
    "related": [
      "steam",
      "refrigerator",
      "heat-pump"
    ],
    "sources": [
      {
        "title": "Science Museum Group · Sectioned model of Stirling’s hot-air engine",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co61993/stirlings-hot-air-engine-c-1816"
      },
      {
        "title": "ASME · British engineering pioneers",
        "url": "https://www.asme.org/topics-resources/society-news/asme-news/adam-hartdavis-profiles-pioneers-british-roe"
      }
    ]
  },
  {
    "id": "refrigerator",
    "name": "Refrigerator & heat pump",
    "aliases": [
      "Refrigerator",
      "vapour-compression refrigerator",
      "vapor-compression refrigerator"
    ],
    "category": "Energy and thermodynamics",
    "year": 1834,
    "period": "1834 · Perkins vapor-compression patent",
    "contributors": [
      "Oliver Evans",
      "Jacob Perkins",
      "John Hague"
    ],
    "history": "Evans proposed continuous refrigeration and Perkins patented a vapor-compression machine in 1834. Hague built an early apparatus. The same cycle can serve a cold cabinet or a heated room.",
    "problem": "Remove heat from a cold region by supplying work.",
    "principles": [
      "Heat transfer",
      "Conservation of energy",
      "Thermodynamics"
    ],
    "materials": [
      "Working fluid",
      "Heat exchangers",
      "Compressor"
    ],
    "components": [
      "Evaporator",
      "Compressor",
      "Condenser",
      "Expansion device"
    ],
    "flow": "The hot side rejects the sum of heat extracted at the cold side and work supplied.",
    "sequence": [
      "Absorb heat by evaporation",
      "Compress and reject heat by condensation",
      "Throttle and return to the evaporator"
    ],
    "parameters": [
      "Cold-side temperature",
      "Hot-side temperature",
      "Work input"
    ],
    "limitations": "Reversible performance is an upper bound. Real throttling and finite temperature differences reduce it.",
    "variants": "Absorption systems use a different driving process. Vapor compression can provide either cooling or heating.",
    "related": [
      "heat-pump",
      "stirling"
    ],
    "sources": [
      {
        "title": "ASME · The Perkins vapor-compression cycle",
        "url": "https://www.asme.org/about-asme/engineering-history/landmarks/274-perkins-vapor-compression-cycle-for-refrigeration"
      },
      {
        "title": "OpenStax · Heat pumps and refrigerators",
        "url": "https://openstax.org/books/college-physics-2e/pages/15-5-applications-of-thermodynamics-heat-pumps-and-refrigerators"
      }
    ]
  },
  {
    "id": "heat-pump",
    "name": "Heat pump",
    "aliases": [
      "Reverse-cycle heater"
    ],
    "category": "Energy and thermodynamics",
    "year": 1852,
    "period": "1852 · Thomson’s proposal for space heating",
    "contributors": [
      "William Thomson (Lord Kelvin)",
      "Peter von Rittinger"
    ],
    "history": "Thomson described using supplied work to move heat into a building. ASHRAE records an early industrial vapor-recompression installation for salt production in 1855.",
    "problem": "Deliver useful heat from a cooler source to a warmer destination.",
    "principles": [
      "Heat transfer",
      "Conservation of energy",
      "Thermodynamics"
    ],
    "materials": [
      "Working fluid",
      "Compressor drive",
      "Heat exchangers"
    ],
    "components": [
      "Source exchanger",
      "Compressor",
      "Sink exchanger",
      "Expansion device"
    ],
    "flow": "Heat from the source joins the compressor input as heat delivered to the sink.",
    "sequence": [
      "Extract source heat",
      "Increase working-fluid pressure",
      "Release heat at the destination and expand"
    ],
    "parameters": [
      "Source temperature",
      "Sink temperature",
      "Heating load"
    ],
    "limitations": "A larger temperature lift generally reduces the attainable heating coefficient of performance.",
    "variants": "Air-source, ground-source and water-source units use different thermal reservoirs.",
    "related": [
      "refrigerator"
    ],
    "sources": [
      {
        "title": "ASHRAE · Air-conditioning and refrigeration milestones",
        "url": "https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline"
      },
      {
        "title": "OpenStax · Heat pumps and refrigerators",
        "url": "https://openstax.org/books/college-physics-2e/pages/15-5-applications-of-thermodynamics-heat-pumps-and-refrigerators"
      }
    ]
  },
  {
    "id": "water-wheel",
    "name": "Water wheel",
    "aliases": [
      "Waterwheel",
      "mill wheel"
    ],
    "category": "Energy and thermodynamics",
    "year": -25,
    "period": "1st century BCE · water mill described by Vitruvius",
    "contributors": [
      "Ancient millwrights",
      "Vitruvius (writer)"
    ],
    "history": "Vitruvius described river-driven wheels and gearing for grain mills. Millwrights could choose an arrangement to suit the local fall and flow of water.",
    "problem": "Supply continuous rotary work from a stream or water drop.",
    "principles": [
      "Fluid flow",
      "Gravity",
      "Energy transfer"
    ],
    "materials": [
      "Watercourse",
      "Wheel shaft",
      "Paddles or buckets"
    ],
    "components": [
      "Inlet",
      "Wheel rim",
      "Blades",
      "Drive shaft"
    ],
    "flow": "The falling or moving water exerts a torque that is carried to the mill shaft.",
    "sequence": [
      "Admit water to the wheel",
      "Turn the loaded blades",
      "Discharge water downstream"
    ],
    "parameters": [
      "Flow rate",
      "Head",
      "Wheel diameter"
    ],
    "limitations": "Seasonal flow, splashing and bearing losses limit power.",
    "variants": "Undershot wheels draw chiefly on current while overshot buckets exploit the weight of falling water.",
    "related": [
      "gears",
      "pump"
    ],
    "sources": [
      {
        "title": "Vitruvius · On Architecture, Book X (LacusCurtius)",
        "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/10%2A.html"
      }
    ]
  },
  {
    "id": "wind-turbine",
    "name": "Wind turbine",
    "aliases": [
      "Wind-electric generator",
      "aerogenerator"
    ],
    "category": "Energy and thermodynamics",
    "year": 1880,
    "period": "Around 1880 · Farmer wind-electric model",
    "contributors": [
      "Moses Gerrish Farmer",
      "Windmill makers and electrical engineers"
    ],
    "history": "Farmer proposed coupling a wind-driven machine to an electric generator and storage battery around 1880. In that decade Charles Brush built a wind-electric machine in Cleveland.",
    "problem": "Turn wind energy into electrical power.",
    "principles": [
      "Fluid flow",
      "Energy transfer",
      "Electromagnetic induction"
    ],
    "materials": [
      "Aerodynamic blades",
      "Shaft bearings",
      "Generator"
    ],
    "components": [
      "Rotor blades",
      "Hub",
      "Shaft",
      "Generator"
    ],
    "flow": "Wind transfers energy to the rotor and the shaft powers an electrical generator.",
    "sequence": [
      "Pass air over the blades",
      "Develop rotor torque",
      "Drive the generator"
    ],
    "parameters": [
      "Wind speed",
      "Swept area",
      "Blade pitch"
    ],
    "limitations": "Wind continues moving behind the rotor, limiting the energy that can be captured.",
    "variants": "Horizontal-axis and vertical-axis machines organize blade motion differently.",
    "related": [
      "generator",
      "governor",
      "water-wheel"
    ],
    "sources": [
      {
        "title": "National Museum of American History · Farmer wind-electric generator model",
        "url": "https://americanhistory.si.edu/collections/object/nmah_846957"
      },
      {
        "title": "US Department of Energy · Early wind-electric machines",
        "url": "https://www.energy.gov/cmei/systems/articles/1970s-pioneers-todays-wind-industry-aerospace-researchers-championed-wind"
      }
    ]
  },
  {
    "id": "battery",
    "name": "Electric battery",
    "aliases": [
      "Voltaic pile",
      "electrochemical cell"
    ],
    "category": "Electricity and magnetism",
    "year": 1800,
    "period": "1800 · Volta reports his pile",
    "contributors": [
      "Alessandro Volta",
      "Luigi Galvani (earlier experiments)"
    ],
    "history": "Volta’s letter to the Royal Society described a stack of dissimilar conductors and moist separators. Continuous current gave experimenters a new tool for studying electricity.",
    "problem": "Supply electrical energy from chemical change.",
    "principles": [
      "Electrochemistry",
      "Energy transfer",
      "Electric circuits"
    ],
    "materials": [
      "Two electrode materials",
      "Electrolyte",
      "Conducting connections"
    ],
    "components": [
      "Negative electrode",
      "Electrolyte",
      "Positive electrode",
      "External circuit"
    ],
    "flow": "Chemical reactions drive external electron flow while ions carry charge inside the cell.",
    "sequence": [
      "Close the external circuit",
      "Oxidize material at the anode",
      "Reduce material at the cathode as ions redistribute"
    ],
    "parameters": [
      "Cell chemistry",
      "Number of series cells",
      "Load resistance"
    ],
    "limitations": "Internal resistance and changing concentrations make terminal voltage load-dependent.",
    "variants": "Primary cells are consumed in use and rechargeable cells allow substantial reaction reversal.",
    "related": [
      "electromagnet",
      "motor",
      "telegraph"
    ],
    "sources": [
      {
        "title": "Smithsonian Libraries · Alessandro Volta’s 1800 paper",
        "url": "https://library.si.edu/digital-library/book/onelectricitye9021800volt"
      }
    ]
  },
  {
    "id": "electromagnet",
    "name": "Electromagnet",
    "aliases": [
      "Solenoid magnet",
      "iron-core coil"
    ],
    "category": "Electricity and magnetism",
    "year": 1825,
    "period": "1820s · Sturgeon and Henry’s experiments",
    "contributors": [
      "William Sturgeon",
      "Joseph Henry"
    ],
    "history": "Sturgeon’s early electromagnet and Henry’s subsequent winding experiments showed how a battery-powered coil could lift iron and operate distant mechanisms.",
    "problem": "Make a magnetic force that can be controlled electrically.",
    "principles": [
      "Magnetism",
      "Electric circuits",
      "Energy transfer"
    ],
    "materials": [
      "Insulated wire",
      "Soft magnetic core"
    ],
    "components": [
      "Coil",
      "Core",
      "Supply",
      "Movable armature"
    ],
    "flow": "Current establishes a magnetic field that attracts a nearby ferromagnetic part.",
    "sequence": [
      "Energize the coil",
      "Magnetize the core",
      "Attract the armature"
    ],
    "parameters": [
      "Turns",
      "Current",
      "Core material",
      "Air gap"
    ],
    "limitations": "Core saturation and coil heating limit the field.",
    "variants": "Air-core coils and iron-core magnets respond differently to the same current.",
    "related": [
      "relay",
      "motor",
      "telegraph"
    ],
    "sources": [
      {
        "title": "Smithsonian Institution · Henry presents his first paper on electromagnetism",
        "url": "https://www.si.edu/object/joseph-henry-presents-his-first-paper-electromagnetism%3Asiris_sic_12449"
      },
      {
        "title": "American Physical Society · Joseph Henry at the Albany Academy",
        "url": "https://www.aps.org/funding-recognition/historic-sites/albany-academy"
      }
    ]
  },
  {
    "id": "motor",
    "name": "Electric motor",
    "aliases": [
      "DC motor",
      "commutated motor"
    ],
    "category": "Electricity and magnetism",
    "year": 1821,
    "period": "1821 · Faraday’s electromagnetic rotation",
    "contributors": [
      "Michael Faraday",
      "Early electromechanical instrument makers"
    ],
    "history": "Faraday demonstrated continuous motion from an electric current interacting with a magnet. His apparatus used a moving conductor. The lab represents a later rotating coil with a commutator.",
    "problem": "Convert electrical power into controlled shaft motion.",
    "principles": [
      "Magnetism",
      "Torque",
      "Energy transfer"
    ],
    "materials": [
      "Conducting winding",
      "Field magnet",
      "Low-friction shaft"
    ],
    "components": [
      "Stator poles",
      "Rotor winding",
      "Commutator",
      "Brushes",
      "Shaft"
    ],
    "flow": "Electrical energy supplies winding current, which produces torque in the stator field.",
    "sequence": [
      "Energize the winding",
      "Turn under magnetic torque",
      "Reverse current each half-turn"
    ],
    "parameters": [
      "Magnetic flux density",
      "Winding current",
      "Rotor angle",
      "Load"
    ],
    "limitations": "A uniform field and ideal contacts omit fringing, brush losses and winding heating.",
    "variants": "A homopolar motor, a brushed DC motor and an induction motor produce torque by different arrangements.",
    "related": [
      "generator",
      "electromagnet",
      "battery"
    ],
    "sources": [
      {
        "title": "Royal Institution · Faraday’s electric magnetic rotation apparatus",
        "url": "https://www.rigb.org/explore-science/explore/collection/michael-faradays-electric-magnetic-rotation-apparatus-motor"
      }
    ]
  },
  {
    "id": "generator",
    "name": "Electric generator",
    "aliases": [
      "Alternator",
      "dynamo"
    ],
    "category": "Electricity and magnetism",
    "year": 1831,
    "period": "1831 · Faraday’s induction experiments",
    "contributors": [
      "Michael Faraday",
      "Later dynamo and alternator designers"
    ],
    "history": "Faraday’s induction experiments included a rotating conducting disk. A rotating-coil alternator is another way to generate an electromotive force and is the arrangement examined here.",
    "problem": "Convert shaft work into an electrical potential difference.",
    "principles": [
      "Electromagnetic induction",
      "Magnetic flux",
      "Energy transfer"
    ],
    "materials": [
      "Magnetic field source",
      "Conducting coil",
      "Rotating shaft"
    ],
    "components": [
      "Field poles",
      "Coil",
      "Shaft",
      "Output terminals"
    ],
    "flow": "Driving the rotor varies the coil’s linked magnetic flux and induces voltage at its terminals.",
    "sequence": [
      "Turn the winding",
      "Change flux linkage",
      "Reverse voltage as the rotation continues"
    ],
    "parameters": [
      "Turns",
      "Coil area",
      "Magnetic field",
      "Angular speed"
    ],
    "limitations": "Open-circuit voltage does not specify power delivered to a load.",
    "variants": "Faraday’s disk gives direct voltage. A rotating coil naturally gives alternating voltage.",
    "related": [
      "motor",
      "transformer",
      "wind-turbine"
    ],
    "sources": [
      {
        "title": "Royal Institution · Faraday’s generator",
        "url": "https://www.rigb.org/explore-science/explore/collection/michael-faradays-generator"
      }
    ]
  },
  {
    "id": "transformer",
    "name": "Transformer",
    "aliases": [
      "Induction coil",
      "AC transformer"
    ],
    "category": "Electricity and magnetism",
    "year": 1882,
    "period": "1831 induction ring · 1880s power transformers",
    "contributors": [
      "Michael Faraday",
      "Lucien Gaulard",
      "John Dixon Gibbs"
    ],
    "history": "Faraday’s iron ring linked two windings in 1831. Gaulard, Gibbs and other engineers later developed devices for transferring AC power between circuits at different voltages.",
    "problem": "Exchange voltage for current in an alternating-current system.",
    "principles": [
      "Electromagnetic induction",
      "Magnetic flux",
      "Conservation of energy"
    ],
    "materials": [
      "Insulated windings",
      "Shared magnetic path"
    ],
    "components": [
      "Primary winding",
      "Core",
      "Secondary winding",
      "Load"
    ],
    "flow": "An alternating primary voltage establishes changing flux that induces a secondary voltage.",
    "sequence": [
      "Apply alternating voltage",
      "Link both windings with changing flux",
      "Drive the secondary load"
    ],
    "parameters": [
      "Primary turns",
      "Secondary turns",
      "Input voltage",
      "Load"
    ],
    "limitations": "Leakage flux, winding resistance and core loss disturb the ideal ratios.",
    "variants": "Iron-core power, air-core radio and autotransformer designs have different coupling or isolation properties.",
    "related": [
      "generator",
      "electromagnet"
    ],
    "sources": [
      {
        "title": "Royal Institution · Faraday’s ring-coil apparatus",
        "url": "https://www.rigb.org/index.php/explore-science/explore/collection/michael-faradays-ring-coil-apparatus"
      },
      {
        "title": "Science Museum Group · Gaulard and Gibbs transformer",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co36423/single-and-double-link-transformer"
      }
    ]
  },
  {
    "id": "relay",
    "name": "Relay",
    "aliases": [
      "Electromagnetic switch",
      "telegraph relay"
    ],
    "category": "Electricity and magnetism",
    "year": 1850,
    "period": "19th century · telegraph switching and repeating",
    "contributors": [
      "Telegraph engineers",
      "Relay manufacturers"
    ],
    "history": "A line current could actuate local contacts to switch a second circuit. The move from telegraph relays to networks of switches eventually made electromechanical logic practical.",
    "problem": "Use one circuit’s signal to control another circuit.",
    "principles": [
      "Electric circuits",
      "Magnetism",
      "Switching"
    ],
    "materials": [
      "Wound coil",
      "Conductive contacts",
      "Return spring"
    ],
    "components": [
      "Coil",
      "Armature",
      "Contacts",
      "Spring"
    ],
    "flow": "The control current moves contacts while the switched circuit supplies its own load energy.",
    "sequence": [
      "Energize control coil",
      "Move the armature",
      "Open or close the separate contacts"
    ],
    "parameters": [
      "Coil current",
      "Spring force",
      "Contact configuration"
    ],
    "limitations": "Mechanical contacts introduce bounce, wear and switching delay.",
    "variants": "A telegraph repeater restores a signal and a logic relay can combine multiple contact paths.",
    "related": [
      "electromagnet",
      "telegraph",
      "logic-gates"
    ],
    "sources": [
      {
        "title": "Science Museum Group · Double-current telegraph key and relay",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co33296/double-current-telegraph-key-1830-1900"
      },
      {
        "title": "Computer History Museum · Claude Shannon and relay logic",
        "url": "https://www.computerhistory.org/revolution/digital-logic/12/269"
      }
    ]
  },
  {
    "id": "diode",
    "name": "Semiconductor diode",
    "aliases": [
      "Rectifier",
      "point-contact diode"
    ],
    "category": "Electricity and magnetism",
    "year": 1874,
    "period": "1874 · Braun observes asymmetric conduction",
    "contributors": [
      "Ferdinand Braun",
      "Later crystal-detector researchers"
    ],
    "history": "Braun reported different conductance in the two directions of certain metal-crystal contacts. Point-contact detectors later helped recover information from radio signals.",
    "problem": "Favor current flow in one direction.",
    "principles": [
      "Semiconductor physics",
      "Rectification",
      "Electric circuits"
    ],
    "materials": [
      "Semiconductor",
      "Electrical contacts"
    ],
    "components": [
      "Anode",
      "Rectifying junction or contact",
      "Cathode"
    ],
    "flow": "A potential difference at the junction controls the current through an external circuit.",
    "sequence": [
      "Forward-bias the junction",
      "Increase carrier flow",
      "Reverse the bias to suppress current"
    ],
    "parameters": [
      "Applied voltage",
      "Temperature",
      "Junction material"
    ],
    "limitations": "Reverse leakage and breakdown qualify the one-way-valve analogy.",
    "variants": "Metal-semiconductor contacts and p–n junctions rectify through different structures.",
    "related": [
      "radio",
      "transistor"
    ],
    "sources": [
      {
        "title": "Computer History Museum · The point-contact rectifier effect",
        "url": "https://www.computerhistory.org/siliconengine/semiconductor-point-contact-rectifier-effect-is-discovered/"
      }
    ]
  },
  {
    "id": "transistor",
    "name": "Transistor",
    "aliases": [
      "Bipolar junction transistor",
      "BJT"
    ],
    "category": "Electricity and magnetism",
    "year": 1947,
    "period": "1947 · Bell Labs point-contact demonstration",
    "contributors": [
      "John Bardeen",
      "Walter Brattain",
      "William Shockley"
    ],
    "history": "Bardeen and Brattain demonstrated gain in a point-contact device at Bell Labs. Shockley subsequently developed junction-transistor theory. The lab represents the later bipolar device.",
    "problem": "Use a small electrical signal to control a larger current.",
    "principles": [
      "Semiconductor physics",
      "Switching",
      "Amplification"
    ],
    "materials": [
      "Doped semiconductor",
      "Electrical contacts",
      "Load circuit"
    ],
    "components": [
      "Emitter",
      "Base",
      "Collector",
      "Load resistor"
    ],
    "flow": "The supply powers the load while the base signal controls collector current.",
    "sequence": [
      "Apply base drive",
      "Vary collector current through the load",
      "Reach saturation when the load restricts current"
    ],
    "parameters": [
      "Base drive",
      "Current gain",
      "Load resistance",
      "Supply voltage"
    ],
    "limitations": "Real gain changes with current and temperature and switching takes finite time.",
    "variants": "The original point-contact transistor, bipolar junction transistor and field-effect transistor have different structures.",
    "related": [
      "diode",
      "logic-gates",
      "relay"
    ],
    "sources": [
      {
        "title": "Computer History Museum · Invention of the point-contact transistor",
        "url": "https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/"
      },
      {
        "title": "Nobel Foundation · John Bardeen’s 1956 lecture",
        "url": "https://www.nobelprize.org/uploads/2018/06/bardeen-lecture.pdf"
      }
    ]
  },
  {
    "id": "camera-obscura",
    "name": "Camera obscura",
    "aliases": [
      "Dark chamber",
      "pinhole camera"
    ],
    "category": "Optics and measurement",
    "year": 1020,
    "period": "11th century · Ibn al-Haytham’s dark-room studies",
    "contributors": [
      "Ibn al-Haytham",
      "Earlier observers of pinhole projection"
    ],
    "history": "Ibn al-Haytham used dark-room experiments to study light. Later portable camera obscuras used lenses, mirrors and screens so an observer could inspect or trace a projected scene.",
    "problem": "Project a scene onto a surface for viewing or drawing.",
    "principles": [
      "Ray optics",
      "Image formation",
      "Rectilinear propagation"
    ],
    "materials": [
      "Light-excluding enclosure",
      "Small aperture",
      "Screen"
    ],
    "components": [
      "Object",
      "Aperture",
      "Dark chamber",
      "Projection screen"
    ],
    "flow": "Rays from opposite ends of an object cross at the opening and reach opposite ends of the screen.",
    "sequence": [
      "Admit a narrow bundle of rays",
      "Cross the bundles at the opening",
      "Observe an inverted image"
    ],
    "parameters": [
      "Opening diameter",
      "Screen distance",
      "Object distance"
    ],
    "limitations": "A very small opening dims the image and diffraction eventually limits sharpness.",
    "variants": "A lens camera obscura gathers more light than a simple pinhole.",
    "related": [
      "camera",
      "telescope"
    ],
    "sources": [
      {
        "title": "Islam Museum · Ibn al-Haytham’s dark-room experiments",
        "url": "https://www.islam.museum/en/invention/camera-obscura/"
      },
      {
        "title": "Science Museum Group · Camera obscura with a focusing screen",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co2035/camera-obscura"
      }
    ]
  },
  {
    "id": "telescope",
    "name": "Telescope",
    "aliases": [
      "Refracting telescope",
      "astronomical telescope"
    ],
    "category": "Optics and measurement",
    "year": 1608,
    "period": "1608–09 · Dutch instruments and Galileo’s observations",
    "contributors": [
      "Hans Lipperhey",
      "Other Dutch spectacle makers",
      "Galileo Galilei",
      "Johannes Kepler"
    ],
    "history": "Dutch spectacle makers sought to make distant objects appear nearer. Galileo improved an instrument in 1609. The lab uses the two converging lenses of a Keplerian telescope rather than Galileo’s diverging eyepiece.",
    "problem": "Resolve and magnify a distant angular scene.",
    "principles": [
      "Ray optics",
      "Refraction",
      "Angular magnification"
    ],
    "materials": [
      "Polished lenses",
      "Aligned optical tube"
    ],
    "components": [
      "Objective",
      "Intermediate image",
      "Eyepiece",
      "Optical axis"
    ],
    "flow": "The objective forms an image and the eyepiece redirects its rays toward the eye.",
    "sequence": [
      "Collect incoming rays",
      "Form an intermediate image",
      "Set outgoing rays with the eyepiece"
    ],
    "parameters": [
      "Objective focal length",
      "Eyepiece focal length",
      "Lens separation",
      "Object distance"
    ],
    "limitations": "Thin paraxial lenses omit diffraction, chromatic error and off-axis aberrations.",
    "variants": "Galilean refractors have a diverging eyepiece. Reflecting telescopes use a curved mirror as the objective.",
    "related": [
      "microscope",
      "camera",
      "prism"
    ],
    "sources": [
      {
        "title": "Museo Galileo · The telescope",
        "url": "https://catalogue.museogalileo.it/multimedia/TelescopeBis.html"
      },
      {
        "title": "Museo Galileo · Galileo’s telescope, 1609–10",
        "url": "https://catalogue.museogalileo.it/object/GalileosTelescope_n01.html"
      },
      {
        "title": "OpenStax · Microscopes and telescopes",
        "url": "https://openstax.org/books/university-physics-volume-3/pages/2-8-microscopes-and-telescopes"
      }
    ]
  },
  {
    "id": "microscope",
    "name": "Microscope",
    "aliases": [
      "Compound microscope",
      "optical microscope"
    ],
    "category": "Optics and measurement",
    "year": 1600,
    "period": "Around 1600 · early European instruments",
    "contributors": [
      "Early Dutch lens makers (priority uncertain)",
      "Robert Hooke",
      "Antoni van Leeuwenhoek"
    ],
    "history": "Early optical microscopes have a contested attribution. Hooke explored a compound instrument and Leeuwenhoek obtained striking results from tiny, carefully made single lenses.",
    "problem": "Make detail in a small nearby specimen visible.",
    "principles": [
      "Ray optics",
      "Refraction",
      "Angular magnification"
    ],
    "materials": [
      "Short-focal-length objective",
      "Specimen support",
      "Illumination"
    ],
    "components": [
      "Objective",
      "Intermediate image",
      "Eyepiece",
      "Stage"
    ],
    "flow": "Light from the sample forms an enlarged intermediate image which the eyepiece magnifies.",
    "sequence": [
      "Illuminate and position a specimen",
      "Form the real intermediate image",
      "Inspect it through the eyepiece"
    ],
    "parameters": [
      "Objective focal length",
      "Numerical aperture",
      "Tube length",
      "Illumination"
    ],
    "limitations": "Magnification alone cannot restore detail lost to diffraction or aberration.",
    "variants": "Single-lens microscopes dispense with the eyepiece and compound systems use multiple optical stages.",
    "related": [
      "telescope",
      "camera"
    ],
    "sources": [
      {
        "title": "Whipple Museum · A brief history of the microscope",
        "url": "https://www.whipplemuseum.cam.ac.uk/explore-whipple-collections/microscopes/brief-history-microscope"
      },
      {
        "title": "OpenStax · Microscopes and telescopes",
        "url": "https://openstax.org/books/university-physics-volume-3/pages/2-8-microscopes-and-telescopes"
      }
    ]
  },
  {
    "id": "camera",
    "name": "Camera",
    "aliases": [
      "Photographic camera",
      "still camera"
    ],
    "category": "Optics and measurement",
    "year": 1827,
    "period": "1826 or 1827 · Niépce’s surviving camera image",
    "contributors": [
      "Joseph Nicéphore Niépce",
      "Louis Daguerre",
      "William Henry Fox Talbot"
    ],
    "history": "Niépce fixed a view from a window on a light-sensitive plate. Other early processes addressed different goals, including shorter exposures and making multiple prints.",
    "problem": "Record a focused distribution of light over a chosen exposure time.",
    "principles": [
      "Ray optics",
      "Image formation",
      "Exposure"
    ],
    "materials": [
      "Light-sensitive surface",
      "Imaging lens",
      "Controlled aperture"
    ],
    "components": [
      "Lens",
      "Aperture stop",
      "Shutter",
      "Focal plane"
    ],
    "flow": "The lens collects light and the shutter sets how long it exposes the image plane.",
    "sequence": [
      "Aim and focus",
      "Set the aperture",
      "Integrate light during the exposure"
    ],
    "parameters": [
      "Focal length",
      "Aperture f-number",
      "Focus distance",
      "Shutter time"
    ],
    "limitations": "Diffraction, aberrations, sensor response and motion affect actual sharpness and brightness.",
    "variants": "Pinhole, lens, film and digital cameras share projection but record it differently.",
    "related": [
      "camera-obscura",
      "telescope",
      "microscope"
    ],
    "sources": [
      {
        "title": "Harry Ransom Center · The Niépce heliograph",
        "url": "https://www.hrc.utexas.edu/niepce-heliograph/"
      },
      {
        "title": "Science Museum Group · Camera obscura with a focusing screen",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co2035/camera-obscura"
      }
    ]
  },
  {
    "id": "prism",
    "name": "Prism spectroscope",
    "aliases": [
      "Optical spectroscope",
      "prism spectrometer"
    ],
    "category": "Optics and measurement",
    "year": 1859,
    "period": "1859–60 · chemical spectrum analysis",
    "contributors": [
      "Robert Bunsen",
      "Gustav Kirchhoff",
      "Earlier optical instrument makers"
    ],
    "history": "Bunsen and Kirchhoff compared characteristic emission lines and used them to distinguish elements. A narrow slit makes each line visible as a displaced image of the opening.",
    "problem": "Separate light by wavelength to examine the composition of a source.",
    "principles": [
      "Ray optics",
      "Dispersion",
      "Spectral analysis"
    ],
    "materials": [
      "Transparent prism",
      "Slit",
      "Collimating optics"
    ],
    "components": [
      "Entrance slit",
      "Collimator",
      "Prism",
      "Viewing telescope"
    ],
    "flow": "Light passes through the slit and prism, which refracts wavelengths through different angles.",
    "sequence": [
      "Collimate light from the slit",
      "Disperse it through the prism",
      "Resolve the separated line images"
    ],
    "parameters": [
      "Prism material",
      "Slit width",
      "Viewing angle"
    ],
    "limitations": "A wide slit brightens the view while blending close lines.",
    "variants": "Grating instruments separate light by diffraction instead of relying on material dispersion.",
    "related": [
      "telescope",
      "camera"
    ],
    "sources": [
      {
        "title": "Science History Institute · Bunsen and Kirchhoff",
        "url": "https://www.sciencehistory.org/education/scientific-biographies/robert-bunsen-and-gustav-kirchhoff/"
      }
    ]
  },
  {
    "id": "compass",
    "name": "Compass",
    "aliases": [
      "Magnetic compass",
      "mariner’s compass"
    ],
    "category": "Optics and measurement",
    "year": 1150,
    "period": "Medieval navigation · in use by the 12th century",
    "contributors": [
      "Chinese instrument makers",
      "Medieval navigators"
    ],
    "history": "Early Chinese magnetic instruments and medieval navigational compasses belong to a long history of direction finding. Their needles align to a local magnetic field that varies by place and time.",
    "problem": "Recover a directional reference without seeing the sun or stars.",
    "principles": [
      "Magnetism",
      "Torque",
      "Measurement"
    ],
    "materials": [
      "Magnetized needle",
      "Low-friction pivot"
    ],
    "components": [
      "Magnetic needle",
      "Pivot",
      "Direction scale"
    ],
    "flow": "Earth’s local horizontal magnetic field exerts a torque that turns the needle.",
    "sequence": [
      "Free the needle",
      "Let the magnetic torque align it",
      "Read the direction against the scale"
    ],
    "parameters": [
      "Field direction",
      "Magnetic declination",
      "Pivot friction"
    ],
    "limitations": "Nearby currents and magnetic materials can deflect the reading.",
    "variants": "Floating needles, dry pivots and liquid-damped cards reduce different practical difficulties.",
    "related": [
      "electromagnet",
      "gyroscope"
    ],
    "sources": [
      {
        "title": "Museo Galileo · Magnetic compass",
        "url": "https://exhibits.museogalileo.it/waldseemuller/ewal.php?c%5B%5D=56234"
      },
      {
        "title": "National Museum of American History · Chinese magnetic compass",
        "url": "https://americanhistory.si.edu/collections/object/nmah_1762426"
      }
    ]
  },
  {
    "id": "barometer",
    "name": "Barometer",
    "aliases": [
      "Mercury barometer",
      "atmospheric pressure gauge"
    ],
    "category": "Optics and measurement",
    "year": 1644,
    "period": "1644 · Torricelli’s Florence experiment",
    "contributors": [
      "Evangelista Torricelli"
    ],
    "history": "Torricelli related the supported height of a mercury column to the atmosphere pressing on its reservoir. This made changes of air pressure observable as changes of height.",
    "problem": "Measure local atmospheric pressure.",
    "principles": [
      "Pressure",
      "Hydrostatic equilibrium",
      "Measurement"
    ],
    "materials": [
      "Sealed tube",
      "Dense working liquid",
      "Reservoir"
    ],
    "components": [
      "Liquid column",
      "Headspace",
      "Reservoir",
      "Scale"
    ],
    "flow": "External air pressure balances the weight per unit area of the column.",
    "sequence": [
      "Expose the reservoir to the atmosphere",
      "Let the column settle",
      "Read the height difference"
    ],
    "parameters": [
      "External pressure",
      "Liquid density",
      "Local gravity"
    ],
    "limitations": "Temperature, gravity and vapor pressure influence the reading.",
    "variants": "Aneroid barometers monitor a sealed flexible capsule instead of using a liquid column.",
    "related": [
      "hydraulic",
      "pump"
    ],
    "sources": [
      {
        "title": "Museo Galileo · The barometer",
        "url": "https://catalogue.museogalileo.it/indepth/Barometer.html"
      },
      {
        "title": "OpenStax · Pascal’s principle and hydraulics",
        "url": "https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics"
      }
    ]
  },
  {
    "id": "gyroscope",
    "name": "Gyroscope",
    "aliases": [
      "Gyro",
      "spinning rotor"
    ],
    "category": "Optics and measurement",
    "year": 1852,
    "period": "1852 · Foucault’s gyroscope",
    "contributors": [
      "Léon Foucault",
      "Georges Étienne Sire",
      "Johann Bohnenberger (earlier apparatus)"
    ],
    "history": "Foucault introduced his gyroscope in 1852 while investigating Earth’s rotation. Sire’s later polytrope let observers compare the motion of spinning bodies.",
    "problem": "Maintain or measure a reference orientation.",
    "principles": [
      "Angular momentum",
      "Torque",
      "Precession"
    ],
    "materials": [
      "Balanced rotor",
      "Low-friction bearings"
    ],
    "components": [
      "Rotor",
      "Spin axis",
      "Gimbals",
      "Frame"
    ],
    "flow": "A torque changes the angular momentum vector and can turn the spin axis sideways.",
    "sequence": [
      "Spin up the rotor",
      "Apply a torque away from its spin axis",
      "Observe the changing axis orientation"
    ],
    "parameters": [
      "Spin rate",
      "Moment of inertia",
      "Applied torque"
    ],
    "limitations": "Bearing drag and imbalance cause drift.",
    "variants": "Mechanical gyroscopes carry rotor momentum. Optical gyros infer rotation by interference.",
    "related": [
      "compass",
      "pendulum"
    ],
    "sources": [
      {
        "title": "National Museum of American History · Sire’s polytrope and Foucault’s gyroscope",
        "url": "https://americanhistory.si.edu/collections/object/nmah_1184030"
      },
      {
        "title": "American Physical Society · On the Late Invention of the Gyroscope",
        "url": "https://meetings-archive.aps.org/apr/2012/j15/1"
      }
    ]
  },
  {
    "id": "printing",
    "name": "Printing press",
    "aliases": [
      "Movable-type press",
      "letterpress"
    ],
    "category": "Communication and information",
    "year": 1455,
    "period": "Around 1450–55 · Gutenberg’s Mainz workshop",
    "contributors": [
      "Johannes Gutenberg",
      "East Asian type makers",
      "Mainz printers and compositors"
    ],
    "history": "Gutenberg’s workshop combined movable metal type, ink and a press in Mainz. Movable type had a much earlier history in East Asia, including metal type in Korea.",
    "problem": "Reproduce many impressions from one arranged page.",
    "principles": [
      "Information encoding",
      "Mechanical advantage",
      "Replication"
    ],
    "materials": [
      "Reusable type",
      "Ink",
      "Paper",
      "Pressure mechanism"
    ],
    "components": [
      "Type forme",
      "Ink surface",
      "Paper",
      "Platen"
    ],
    "flow": "A composed arrangement of raised letters transfers ink to each sheet under pressure.",
    "sequence": [
      "Compose a page of type",
      "Ink the type and place the sheet",
      "Press, release and repeat"
    ],
    "parameters": [
      "Type spacing",
      "Ink coverage",
      "Impression pressure"
    ],
    "limitations": "Composition and corrections take time and damaged type marks every following impression.",
    "variants": "Woodblock printing uses a whole cut block. Movable type allows individual characters to be rearranged.",
    "related": [
      "screw",
      "telegraph",
      "loom"
    ],
    "sources": [
      {
        "title": "Library of Congress · The Gutenberg Bible and movable type in Korea",
        "url": "https://www.loc.gov/exhibits/bibles/interactives/gutenberg/index.html"
      },
      {
        "title": "Library of Congress · The history of printing in Asia",
        "url": "https://blogs.loc.gov/international-collections/2021/06/the-history-of-printing-in-asia-according-to-library-of-congress-asian-collections-part-1/"
      }
    ]
  },
  {
    "id": "telegraph",
    "name": "Telegraph",
    "aliases": [
      "Electric telegraph",
      "Morse telegraph"
    ],
    "category": "Communication and information",
    "year": 1837,
    "period": "1837–44 · early electric telegraph systems",
    "contributors": [
      "William Fothergill Cooke",
      "Charles Wheatstone",
      "Samuel Morse",
      "Alfred Vail"
    ],
    "history": "Cooke and Wheatstone’s five-needle telegraph and Morse and Vail’s signaling equipment offered different ways to represent letters. The lab uses the later International Morse timing convention.",
    "problem": "Send text over distance as a timed electrical signal.",
    "principles": [
      "Information encoding",
      "Signal propagation",
      "Switching"
    ],
    "materials": [
      "Conductive line",
      "Source of current",
      "Receiver"
    ],
    "components": [
      "Key",
      "Line",
      "Receiving sounder",
      "Code alphabet"
    ],
    "flow": "A sender converts letters to switch timings and a receiving observer interprets the recovered pattern.",
    "sequence": [
      "Encode the text",
      "Key timed pulses onto the line",
      "Separate received marks, letters and words"
    ],
    "parameters": [
      "Symbol duration",
      "Message",
      "Transmission delay"
    ],
    "limitations": "Real lines attenuate and distort pulses. American and International Morse assign some letters differently.",
    "variants": "Needle instruments displayed letters through deflections rather than dot-and-dash rhythms.",
    "related": [
      "relay",
      "telephone",
      "radio"
    ],
    "sources": [
      {
        "title": "Science Museum Group · Cooke and Wheatstone five-needle telegraph",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co32899/cooke-and-wheatstone-five-needle-telegraph"
      },
      {
        "title": "Library of Congress · Invention of the telegraph, Morse papers",
        "url": "https://www.loc.gov/collections/samuel-morse-papers/articles-and-essays/collection-highlights/invention-of-the-telegraph/"
      },
      {
        "title": "International Telecommunication Union · International Morse code",
        "url": "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en"
      }
    ]
  },
  {
    "id": "telephone",
    "name": "Telephone",
    "aliases": [
      "Speaking telephone",
      "analog telephone"
    ],
    "category": "Communication and information",
    "year": 1876,
    "period": "1876 · Bell patent and Bell–Watson speech test",
    "contributors": [
      "Alexander Graham Bell",
      "Thomas Watson",
      "Johann Philipp Reis",
      "Elisha Gray"
    ],
    "history": "Bell and Watson demonstrated transmitted speech in 1876. Reis’s earlier instruments and disputed claims involving Gray show why a single name cannot represent every step.",
    "problem": "Transmit the continuously changing sound of speech.",
    "principles": [
      "Signal propagation",
      "Transduction",
      "Oscillation"
    ],
    "materials": [
      "Diaphragm material",
      "Transducers",
      "Conducting line"
    ],
    "components": [
      "Microphone",
      "Line",
      "Receiver diaphragm"
    ],
    "flow": "Air pressure becomes an electrical variation at the sender and becomes sound again at the receiver.",
    "sequence": [
      "Vibrate a diaphragm with sound",
      "Transmit a corresponding electrical signal",
      "Drive the distant receiver"
    ],
    "parameters": [
      "Signal amplitude",
      "Frequency response",
      "Line attenuation"
    ],
    "limitations": "Limited bandwidth obscures some speech detail and long lines attenuate signals.",
    "variants": "Carbon microphones, magnetic receivers and later digital telephone systems use different conversion chains.",
    "related": [
      "telegraph",
      "radio",
      "optical-fiber"
    ],
    "sources": [
      {
        "title": "Library of Congress · Who is credited with inventing the telephone?",
        "url": "https://www.loc.gov/everyday-mysteries/categories/technology/item/who-is-credited-with-inventing-the-telephone"
      },
      {
        "title": "Alexander Graham Bell · US Patent 174465, 1876",
        "url": "https://patents.google.com/patent/US174465A/en"
      }
    ]
  },
  {
    "id": "radio",
    "name": "Radio communication",
    "aliases": [
      "Wireless telegraphy",
      "radio link"
    ],
    "category": "Communication and information",
    "year": 1895,
    "period": "1890s · experiments in practical wireless signaling",
    "contributors": [
      "Heinrich Hertz",
      "Guglielmo Marconi",
      "Ferdinand Braun",
      "Other wireless experimenters"
    ],
    "history": "Hertz’s demonstrations of electromagnetic waves preceded communication systems developed by Marconi, Braun and others. Early wireless telegraphy encoded messages with keyed signals.",
    "problem": "Carry information between separated stations without a connecting wire.",
    "principles": [
      "Signal propagation",
      "Information encoding",
      "Electromagnetism"
    ],
    "materials": [
      "Oscillating current source",
      "Antennae",
      "Detector"
    ],
    "components": [
      "Transmitter",
      "Sending antenna",
      "Propagation path",
      "Receiving antenna",
      "Detector"
    ],
    "flow": "Electrical variation launches an electromagnetic wave and a receiver extracts its information.",
    "sequence": [
      "Encode the signal",
      "Radiate it",
      "Select and detect the received signal"
    ],
    "parameters": [
      "Carrier frequency",
      "Bandwidth",
      "Received signal level"
    ],
    "limitations": "Interference, attenuation and limited bandwidth constrain the link.",
    "variants": "Early keyed telegraphy and later analog or digital modulation encode information differently.",
    "related": [
      "telegraph",
      "diode",
      "transistor",
      "optical-fiber"
    ],
    "sources": [
      {
        "title": "Nobel Foundation · Guglielmo Marconi on wireless telegraphy",
        "url": "https://www.nobelprize.org/uploads/2018/06/marconi-lecture.pdf"
      },
      {
        "title": "Nobel Foundation · Ferdinand Braun on wireless systems",
        "url": "https://www.nobelprize.org/uploads/2018/06/braun-lecture.pdf"
      }
    ]
  },
  {
    "id": "optical-fiber",
    "name": "Optical fiber",
    "aliases": [
      "Fibre-optic communication",
      "light guide"
    ],
    "category": "Communication and information",
    "year": 1966,
    "period": "1966 · Kao and Hockham’s communications proposal",
    "contributors": [
      "Charles Kao",
      "George Hockham",
      "Low-loss glass research teams"
    ],
    "history": "Kao and Hockham analyzed how low-loss dielectric fibers could carry signals over distance. Progress depended as much on purifying glass as on understanding how the guide confines light.",
    "problem": "Transport encoded light along a flexible, low-loss path.",
    "principles": [
      "Signal propagation",
      "Refraction",
      "Information encoding"
    ],
    "materials": [
      "Transparent core",
      "Lower-index cladding",
      "Optical source"
    ],
    "components": [
      "Transmitter",
      "Core",
      "Cladding",
      "Photodetector"
    ],
    "flow": "Light modulation carries information through guided modes to the detector.",
    "sequence": [
      "Modulate the source",
      "Couple light into the fiber",
      "Detect arriving light"
    ],
    "parameters": [
      "Index contrast",
      "Wavelength",
      "Length",
      "Attenuation"
    ],
    "limitations": "Attenuation and dispersion limit how far distinct pulses remain detectable.",
    "variants": "A ray picture illustrates multimode guidance. Single-mode behavior requires a wave model.",
    "related": [
      "telephone",
      "radio"
    ],
    "sources": [
      {
        "title": "Nobel Foundation · Charles Kao’s lecture slides on optical communication",
        "url": "https://www.nobelprize.org/uploads/2018/06/kao-lecture-slides.pdf"
      }
    ]
  },
  {
    "id": "logic-gates",
    "name": "Logic gates",
    "aliases": [
      "Boolean gates",
      "switching logic"
    ],
    "category": "Communication and information",
    "year": 1937,
    "period": "1937 · Shannon’s switching-circuit analysis",
    "contributors": [
      "George Boole",
      "Claude Shannon",
      "Relay and semiconductor engineers"
    ],
    "history": "Shannon related Boolean algebra to relay networks in his 1937 thesis. A set of conducting paths could then be designed and checked from a statement of logical conditions.",
    "problem": "Combine binary conditions into a predictable logical output.",
    "principles": [
      "Boolean logic",
      "Switching",
      "Information encoding"
    ],
    "materials": [
      "Switches",
      "State representation",
      "Power source"
    ],
    "components": [
      "Input terminals",
      "Switching network",
      "Output terminal"
    ],
    "flow": "Physical switch states encode truth values that determine the resulting output level.",
    "sequence": [
      "Encode the input states",
      "Combine them through the gate topology",
      "Read the output"
    ],
    "parameters": [
      "Input values",
      "Gate type",
      "Propagation delay"
    ],
    "limitations": "Real logic has finite noise margins and a propagation delay.",
    "variants": "Relay contacts, vacuum tubes and transistor networks can implement the same truth table.",
    "related": [
      "relay",
      "transistor",
      "calculator"
    ],
    "sources": [
      {
        "title": "Computer History Museum · Claude Shannon and relay logic",
        "url": "https://www.computerhistory.org/revolution/digital-logic/12/269"
      }
    ]
  },
  {
    "id": "calculator",
    "name": "Mechanical calculator",
    "aliases": [
      "Adding machine",
      "Pascaline",
      "calculating clock"
    ],
    "category": "Communication and information",
    "year": 1623,
    "period": "1620s–40s · Schickard and Pascal",
    "contributors": [
      "Wilhelm Schickard",
      "Blaise Pascal",
      "Instrument makers"
    ],
    "history": "Schickard described a calculating clock in the 1620s. In the 1640s Pascal built a series of adding machines for arithmetic work, using mechanical state to store each digit.",
    "problem": "Perform arithmetic repeatedly while keeping track of carries.",
    "principles": [
      "Information encoding",
      "Mechanical transmission",
      "Place value"
    ],
    "materials": [
      "Digit wheels",
      "Carry mechanism",
      "Precise bearings"
    ],
    "components": [
      "Input dial",
      "Digit register",
      "Carry linkage",
      "Readout"
    ],
    "flow": "Turning one register updates its stored digit and can advance the next place.",
    "sequence": [
      "Enter a number",
      "Turn a digit through rollover",
      "Carry one place and read the answer"
    ],
    "parameters": [
      "Number of digit positions",
      "Base",
      "Input rotation"
    ],
    "limitations": "Long carry chains require sufficient mechanical energy and the number of digits is finite.",
    "variants": "Different machines use stepped drums, pinwheels or geared dial wheels.",
    "related": [
      "gears",
      "clock",
      "logic-gates"
    ],
    "sources": [
      {
        "title": "Computer History Museum · Schickard’s calculator and the Pascaline",
        "url": "https://www.computerhistory.org/revolution/calculators/1/47"
      }
    ]
  },
  {
    "id": "arch",
    "name": "Arch",
    "aliases": [
      "Masonry arch",
      "voussoir arch"
    ],
    "category": "Infrastructure and manufacturing",
    "year": 50,
    "period": "Mid-1st century CE · Pont du Gard example",
    "contributors": [
      "Ancient builders",
      "Roman aqueduct engineers"
    ],
    "history": "The Pont du Gard’s stacked arcades carried water across a valley. This surviving Roman work is a dated example of arch construction, a technique with much older roots.",
    "problem": "Carry a load across an opening using material that resists compression.",
    "principles": [
      "Compression",
      "Static equilibrium",
      "Load paths"
    ],
    "materials": [
      "Compression-resistant blocks",
      "Abutments",
      "Temporary centering"
    ],
    "components": [
      "Voussoirs",
      "Crown",
      "Springings",
      "Abutments"
    ],
    "flow": "Gravity loads push along the curved masonry into the abutments and the ground.",
    "sequence": [
      "Load the arch",
      "Transmit compression between blocks",
      "Resist the outward thrust at each end"
    ],
    "parameters": [
      "Span",
      "Rise",
      "Thickness",
      "Load position"
    ],
    "limitations": "Loss of support or thrust outside the masonry can form hinges and cause collapse.",
    "variants": "Masonry, reinforced-concrete and steel arches have different capacities for bending and tension.",
    "related": [
      "suspension-bridge"
    ],
    "sources": [
      {
        "title": "UNESCO World Heritage Centre · Pont du Gard",
        "url": "https://whc.unesco.org/en/list/344"
      },
      {
        "title": "Pont du Gard · The monument and its construction",
        "url": "https://pontdugard.fr/en/discover/monument"
      }
    ]
  },
  {
    "id": "suspension-bridge",
    "name": "Suspension bridge",
    "aliases": [
      "Cable suspension bridge",
      "rope bridge"
    ],
    "category": "Infrastructure and manufacturing",
    "year": 1826,
    "period": "1826 · Menai chain bridge, following earlier rope spans",
    "contributors": [
      "Andean bridge-building communities",
      "Thomas Telford",
      "Bridge builders and ironworkers"
    ],
    "history": "Andean communities maintain a cordage tradition at Q’eswachaka. Telford’s Menai bridge offers a separately documented industrial example of spanning water with suspended chains.",
    "problem": "Carry a deck across a wide opening with load-bearing elements in tension.",
    "principles": [
      "Tension",
      "Static equilibrium",
      "Load paths"
    ],
    "materials": [
      "Flexible cables or chains",
      "Anchorages",
      "Deck"
    ],
    "components": [
      "Main cable",
      "Hangers",
      "Deck",
      "Tower",
      "Anchorage"
    ],
    "flow": "The deck loads the hangers and cables. Towers carry vertical forces while anchorages resist cable pull.",
    "sequence": [
      "Load the deck",
      "Transfer force to the suspended cable",
      "Carry reactions to towers and anchorage"
    ],
    "parameters": [
      "Span",
      "Sag",
      "Deck mass",
      "Load distribution"
    ],
    "limitations": "Wind, oscillation and moving loads require more than a static cable model.",
    "variants": "Rope, iron-chain and wire-cable traditions use different materials and assembly methods.",
    "related": [
      "arch"
    ],
    "sources": [
      {
        "title": "ASCE · Menai Suspension Bridge",
        "url": "https://www.asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/menai-suspension-bridge"
      },
      {
        "title": "UNESCO · Community renewal of Q’eswachaka",
        "url": "https://ich.unesco.org/en/RL/knowledge-skills-and-rituals-related-to-the-annual-renewal-of-the-q-eswachaka-bridge-00594"
      }
    ]
  },
  {
    "id": "pump",
    "name": "Water pump",
    "aliases": [
      "Force pump",
      "positive-displacement pump"
    ],
    "category": "Infrastructure and manufacturing",
    "year": -25,
    "period": "1st century BCE · Vitruvius describes Ctesibius’s pump",
    "contributors": [
      "Ctesibius of Alexandria",
      "Vitruvius (writer)",
      "Ancient metalworkers"
    ],
    "history": "Vitruvius recorded a force pump attributed to Ctesibius. Its piston chambers and one-way valves show how alternating motion can produce discharge in one direction.",
    "problem": "Move water against a pressure difference or gravitational head.",
    "principles": [
      "Pressure",
      "Fluid flow",
      "Mechanical advantage"
    ],
    "materials": [
      "Sealed cylinder",
      "Piston",
      "Check valves"
    ],
    "components": [
      "Inlet valve",
      "Piston chamber",
      "Outlet valve",
      "Delivery pipe"
    ],
    "flow": "The moving piston does work on water while valves determine the direction of transport.",
    "sequence": [
      "Enlarge the chamber to admit water",
      "Reduce its volume to raise pressure",
      "Discharge through the outlet"
    ],
    "parameters": [
      "Piston area",
      "Stroke length",
      "Stroke frequency",
      "Delivery head"
    ],
    "limitations": "Leakage, valve inertia and limited suction head reduce delivery.",
    "variants": "Centrifugal pumps use a rotating impeller in place of a trapped piston volume.",
    "related": [
      "hydraulic",
      "steam",
      "water-wheel"
    ],
    "sources": [
      {
        "title": "Vitruvius · On Architecture, Book X (LacusCurtius)",
        "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/10%2A.html"
      }
    ]
  },
  {
    "id": "elevator",
    "name": "Elevator",
    "aliases": [
      "Lift",
      "traction elevator"
    ],
    "category": "Infrastructure and manufacturing",
    "year": 1854,
    "period": "1850s · Otis safety brake for lifts",
    "contributors": [
      "Elisha Graves Otis",
      "Earlier hoist makers",
      "Lift engineers"
    ],
    "history": "Hoists moved freight before the passenger lift became widespread. Otis’s safety brake addressed the consequences of suspension failure and helped change attitudes toward riding in a car.",
    "problem": "Transport people or goods vertically with controlled motion.",
    "principles": [
      "Tension",
      "Gravity",
      "Energy transfer"
    ],
    "materials": [
      "Guide rails",
      "Hoisting equipment",
      "Braking system"
    ],
    "components": [
      "Car",
      "Suspension ropes",
      "Sheave",
      "Counterweight",
      "Brake"
    ],
    "flow": "A traction motor supplies work to move the car against the imbalance between load and counterweight.",
    "sequence": [
      "Develop traction at the sheave",
      "Guide car and counterweight in opposite directions",
      "Stop and hold the car"
    ],
    "parameters": [
      "Car load",
      "Counterweight mass",
      "Travel speed"
    ],
    "limitations": "Rated load, traction and braking capacity constrain real systems.",
    "variants": "Hydraulic lifts push a piston while traction elevators move a suspended car.",
    "related": [
      "pulley",
      "motor",
      "hydraulic"
    ],
    "sources": [
      {
        "title": "Smithsonian National Postal Museum · The elevator and the safety brake",
        "url": "https://postalmuseum.si.edu/object/npm_1989.0496.9975"
      },
      {
        "title": "Otis · Company archives and safety-elevator milestones",
        "url": "https://www.otis.com/en/company/about-us/history"
      }
    ]
  },
  {
    "id": "assembly-line",
    "name": "Assembly line",
    "aliases": [
      "Moving assembly line",
      "flow production"
    ],
    "category": "Infrastructure and manufacturing",
    "year": 1913,
    "period": "1913 · Ford’s Highland Park moving line",
    "contributors": [
      "Ford Motor Company production teams",
      "Highland Park assembly workers"
    ],
    "history": "At Highland Park, Ford teams combined interchangeable parts, divided tasks and moving work. Magneto assembly was one early trial before the method spread across the factory.",
    "problem": "Coordinate many operations to repeatedly assemble the same product.",
    "principles": [
      "Flow rate",
      "Bottlenecks",
      "Division of labor"
    ],
    "materials": [
      "Interchangeable parts",
      "Workstations",
      "Material transport"
    ],
    "components": [
      "Stations",
      "Work carrier",
      "Parts supply",
      "Buffers"
    ],
    "flow": "A workpiece moves between stations and each operation adds a part or changes its state.",
    "sequence": [
      "Position work at a station",
      "Perform a bounded task",
      "Transfer to the next station"
    ],
    "parameters": [
      "Station cycle times",
      "Buffer size",
      "Transfer rate"
    ],
    "limitations": "The slowest station limits steady throughput and failures can stop neighboring stations.",
    "variants": "Paced conveyors, unpaced lines and cellular production handle variation differently.",
    "related": [
      "milling",
      "motor"
    ],
    "sources": [
      {
        "title": "The Henry Ford · Moving assembly line research guide",
        "url": "https://askus.thehenryford.org/K12/faq/433848"
      }
    ]
  },
  {
    "id": "loom",
    "name": "Loom",
    "aliases": [
      "Weaving loom",
      "Jacquard loom"
    ],
    "category": "Infrastructure and manufacturing",
    "year": -1980,
    "period": "Around 2000 BCE · Egyptian workshop model",
    "contributors": [
      "Ancient weavers",
      "Jean-Baptiste Falcon",
      "Joseph Marie Jacquard"
    ],
    "history": "A Middle Kingdom model from Meketre’s tomb preserves a view of weaving work. Millennia later, Jacquard mechanisms used punched cards to select warp threads for repeating patterns.",
    "problem": "Interlace two sets of threads with a controlled structure or pattern.",
    "principles": [
      "Information encoding",
      "Mechanical transmission",
      "Pattern repetition"
    ],
    "materials": [
      "Warp threads",
      "Weft yarn",
      "Rigid frame"
    ],
    "components": [
      "Warp beam",
      "Heddles",
      "Weft carrier",
      "Beater",
      "Cloth beam"
    ],
    "flow": "The weaver’s selection of warp threads controls where a transverse weft passes.",
    "sequence": [
      "Open a shed in the warp",
      "Pass the weft through",
      "Beat it into place and select the next shed"
    ],
    "parameters": [
      "Warp tension",
      "Thread selection",
      "Pick density"
    ],
    "limitations": "Yarn breakage and tension variations constrain the weave.",
    "variants": "Hand, power and Jacquard looms use different means to drive the same interlacing sequence.",
    "related": [
      "calculator",
      "assembly-line"
    ],
    "sources": [
      {
        "title": "The Metropolitan Museum of Art · Life Along the Nile, Meketre workshop models",
        "url": "https://resources.metmuseum.org/resources/metpublications/pdf/Life_Along_the_Nile_Three_Egyptians_of_Ancient_Thebes_The_Metropolitan_Museum_of_Art_Bulletin_v_60_no_1_Summer_2002.pdf"
      },
      {
        "title": "Science Museum Group · Jacquard hand loom",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co8405056/jacquard-hand-loom"
      },
      {
        "title": "Computer History Museum · Punched cards control Jacquard looms",
        "url": "https://www.computerhistory.org/storageengine/punched-cards-control-jacquard-loom/"
      }
    ]
  },
  {
    "id": "milling",
    "name": "Mechanical milling systems",
    "aliases": [
      "Milling machine",
      "horizontal mill"
    ],
    "category": "Infrastructure and manufacturing",
    "year": 1854,
    "period": "1850s · documented American horizontal millers",
    "contributors": [
      "Frederick W. Howe",
      "Francis Pratt",
      "Machine-tool workshops"
    ],
    "history": "Surviving mid-19th-century horizontal mills preserve the work of several machine-tool designers. Controlled table feed and a rotating cutter helped shops reproduce machined surfaces.",
    "problem": "Remove material along a controlled path to form a repeatable surface.",
    "principles": [
      "Rotational dynamics",
      "Mechanical transmission",
      "Material removal"
    ],
    "materials": [
      "Rigid frame",
      "Multi-edge cutter",
      "Guided feed"
    ],
    "components": [
      "Spindle",
      "Cutter",
      "Worktable",
      "Feed screw",
      "Workholder"
    ],
    "flow": "A motor or line shaft drives the cutting teeth while the table feeds the work through their path.",
    "sequence": [
      "Clamp the work",
      "Rotate the cutter",
      "Feed the table along the chosen path"
    ],
    "parameters": [
      "Spindle speed",
      "Feed rate",
      "Depth of cut"
    ],
    "limitations": "Deflection, wear and vibration affect the dimensions and finish of the cut.",
    "variants": "Horizontal, vertical and numerically controlled machines arrange tool and work motion differently.",
    "related": [
      "gears",
      "screw",
      "assembly-line"
    ],
    "sources": [
      {
        "title": "American Precision Museum · Frederick Howe’s horizontal milling machine",
        "url": "https://americanprecision.org/learning-resources/machine-of-the-month-frederick-howes-horizontal-milling-machine/"
      }
    ]
  }
];
