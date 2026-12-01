// Each experiment is a complete investigation. Phrasing of observations leaves
// room for learners to compare the actual readout with their own prediction.
const source = (title, url) => ({ title, url });
const experiment = (question, prediction, action, observe, why) => ({
  question,
  prediction,
  action,
  observe,
  why,
});

const pendulums = source(
  "OpenStax · Pendulums",
  "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums",
);
const induction = source(
  "OpenStax · Electric generators and back emf",
  "https://openstax.org/books/university-physics-volume-2/pages/13-6-electric-generators-and-back-emf",
);
const lenses = source(
  "OpenStax · Thin lenses",
  "https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses",
);
const beamEngine = source(
  "Science Museum Group · Cabinet steam engine",
  "https://collection.sciencemuseumgroup.org.uk/objects/co50983/model-of-beam-engine-cabinet-steam-engine",
);

export const education = {
  gears: {
    intro:
      "Follow one tooth through a mesh. The contact sets both wheels’ speeds, even when their diameters differ.",
    equation: "ω₂ / ω₁ = −N₁ / N₂     |τ₂ / τ₁| = N₂ / N₁",
    science:
      "Each tooth on one wheel advances the other by one tooth. A 40-tooth wheel therefore turns half a revolution when a 20-tooth driver turns once. An external mesh reverses direction. In a lossless train the slower shaft can deliver more torque at the same mechanical power.",
    experiments: [
      experiment(
        "What does a larger output gear buy you?",
        "Predict the change in speed and torque if you double the driven wheel’s teeth.",
        "Use a simple pair. Keep the driver and its speed fixed. Double the output tooth count within the available range.",
        "Read the output speed and torque. Check the direction of rotation against the driver.",
        "Twice as many output teeth take twice as long to pass the contact. Ideal output speed halves and the torque magnitude doubles.",
      ),
      experiment(
        "Can an extra wheel reverse the output without changing its speed?",
        "Predict which output measurement an idler will change.",
        "Compare a simple pair with the same end gears and one intermediate idler.",
        "Trace the direction at each mesh. Compare the output speed magnitudes.",
        "The idler reverses the direction a second time. Its tooth count cancels from the overall speed ratio. A compound shaft can change that ratio because two different wheels share its speed.",
      ),
    ],
    sources: [
      source("Bartosz Ciechanowski · Gears", "https://ciechanow.ski/gears/"),
    ],
  },
  steam: {
    intro:
      "A valve admits steam to alternating sides of a piston. Follow the connecting rod as the straight stroke turns the crank.",
    equation:
      "F = Δp A     W = ∫ F dx     P = W per revolution × revolutions per second",
    science:
      "Steam pressure acts over piston area. Piston force can do shaft work while its point of application moves. A double-acting cylinder uses both strokes. Cutoff ends admission partway through a stroke. This classroom calculation prescribes shaft speed, so available power and load can be compared at the same speed.",
    experiments: [
      experiment(
        "What happens to work when modeled pressure rises?",
        "At fixed geometry and timing, predict whether more pressure changes the travel of the piston or the work it can do.",
        "Keep the speed, load and cutoff fixed. Raise the pressure setting.",
        "Compare the work or power reading, then follow the piston to both ends of its stroke.",
        "Increasing pressure difference increases piston force. The crank geometry fixes stroke length, so the piston can do more work over the same travel.",
      ),
      experiment(
        "Does later cutoff change the available work?",
        "Predict whether keeping admission open for more of a stroke increases or decreases the work.",
        "Keep pressure and speed fixed. Compare an early cutoff with a late one.",
        "Check how long admission lasts and compare the available work or power per cycle.",
        "Later cutoff extends the part of the stroke supplied at admission pressure. A full steam consumption or efficiency estimate would also need a thermodynamic model of expansion and exhaust.",
      ),
    ],
    sources: [
      beamEngine,
      source(
        "OpenStax · Work by gas in a cylinder",
        "https://openstax.org/books/university-physics-volume-2/pages/3-2-work-heat-and-internal-energy",
      ),
      source(
        "Science Museum Group · Buss governor and variable cutoff",
        "https://collection.sciencemuseumgroup.org.uk/objects/co51300/buss-governor",
      ),
    ],
  },
  clock: {
    intro:
      "A descending weight powers the wheels. Each swing lets the escapement release a measured step towards the next minute.",
    equation: "T ≈ 2π√(L/g)     time between beats ≈ T/2     E = mgh",
    science:
      "The gear train transfers energy from a falling weight. The escapement meters its release in time with the pendulum. One full pendulum period spans two beats. The hands count released beats, so a change in beat duration changes the clock’s rate.",
    experiments: [
      experiment(
        "Will a longer pendulum make the clock gain or lose time?",
        "Predict which way the indicated time will drift when you lengthen the pendulum.",
        "Keep the other settings fixed and increase the pendulum length.",
        "Compare the beat intervals and how quickly the hands advance over equal elapsed times.",
        "A longer pendulum takes more time to complete a swing. With the same gearing, fewer beats advance the hands in each real minute.",
      ),
      experiment(
        "Can winding the weight higher speed up the clock?",
        "Predict which changes when you raise the weight: its energy reserve, beat interval, or both.",
        "Keep the pendulum length fixed and compare two starting weight heights.",
        "Compare the available energy and the interval between ticks.",
        "The available gravitational energy rises with height. The escapement still times each release from the same pendulum, separating the energy source from the regulator.",
      ),
    ],
    sources: [
      pendulums,
      source(
        "Science Museum Group · Coster’s early pendulum clock",
        "https://collection.sciencemuseumgroup.org.uk/objects/co1031/early-pendulum-clock-by-salomon-coster-c-1657",
      ),
    ],
  },
  motor: {
    intro:
      "A current-carrying rotor turns in a magnetic field. The commutator reverses the winding connection each half-turn to sustain rotation.",
    equation: "V = IR + kₑω     τ = kₜI",
    science:
      "Rotation generates a back emf that opposes the supply. The remaining voltage drives current through the winding resistance. The average torque is proportional to current for a fixed field. At a slower speed the back emf is smaller, so more current is available to supply torque.",
    experiments: [
      experiment(
        "What does more supply voltage do to shaft speed?",
        "Predict the steady speed reached at a higher voltage with the same load.",
        "Hold load and motor properties fixed. Compare two supply voltages and allow each run to settle.",
        "Compare steady shaft speed and any change in current.",
        "A higher supply can balance a larger back emf at the same required torque. More back emf corresponds to a faster rotor.",
      ),
      experiment(
        "How does the motor respond to a heavier load?",
        "Predict changes in speed and current before increasing the load.",
        "Start at a moderate voltage. Increase the opposing load in small steps.",
        "Read speed and current together after the initial change and once the speed settles.",
        "A heavier load needs more torque. A slower rotor produces less back emf, allowing more winding current and thus more torque.",
      ),
    ],
    sources: [
      source(
        "MIT OpenCourseWare · DC motor equations",
        "https://ocw.mit.edu/courses/2-04a-systems-and-controls-spring-2013/4ffff321ba1041bd4f76233f5adaf614_MIT2_04AS13_Lecture9.pdf",
      ),
      induction,
    ],
  },
  generator: {
    intro:
      "Turn a coil between magnetic poles and watch the induced voltage reverse every half-turn.",
    equation: "Φ = BA cos θ     ε = −N dΦ/dt = NBAω sin θ",
    science:
      "Flux measures how much of a magnetic field crosses the coil. Voltage depends on how quickly the flux changes. Flux is greatest when the coil’s normal points along the field, yet the voltage is zero at that instant. A quarter-turn later the flux crosses zero at its fastest rate.",
    experiments: [
      experiment(
        "What changes when the coil turns twice as fast?",
        "Predict the peak voltage and the time between peaks.",
        "Keep coil and field settings fixed. Double the rotation speed.",
        "Compare peak voltage and the time needed to complete one electrical cycle.",
        "The same flux change now takes half the time. Peak voltage and frequency double, while the period halves.",
      ),
      experiment(
        "Can you increase the induced voltage without adding cycles?",
        "Predict what happens to waveform height and frequency if the coil has more turns.",
        "Hold rotation speed fixed and increase the number of turns.",
        "Compare peak voltage and count cycles over equal intervals.",
        "Series-connected turns add their induced voltages. All the turns rotate together, so the cycle frequency stays the same.",
      ),
    ],
    sources: [
      induction,
      source(
        "OpenStax · Faraday’s law",
        "https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law",
      ),
    ],
  },
  transformer: {
    intro:
      "Two windings share a changing magnetic flux. Alter their turn counts to set the voltage delivered to a load.",
    equation: "Vₛ / Vₚ = Nₛ / Nₚ     VₚIₚ = VₛIₛ",
    science:
      "In an ideal transformer every turn links the same changing flux. Each turn develops the same induced voltage, so the winding with more turns develops a larger voltage. For a resistive load, input and output real powers match in this lossless model. Real windings and cores dissipate energy.",
    experiments: [
      experiment(
        "How many turns give twice the voltage?",
        "Choose a secondary turn count that should double the primary voltage.",
        "Keep primary voltage fixed. Set the secondary to twice the primary turns, or use two allowed counts with the same ratio.",
        "Compare the secondary-to-primary voltage ratio with the turn ratio.",
        "Two secondary turns link twice the changing flux of one primary turn. With a 2:1 turn ratio the secondary voltage doubles.",
      ),
      experiment(
        "Does winding the same ratio twice change the voltage?",
        "Predict whether doubling both winding counts affects the output voltage.",
        "Start with small counts. Double both while keeping their ratio and primary voltage fixed.",
        "Compare secondary voltage at both settings.",
        "The ideal ratio depends on relative turns. Core flux, magnetizing current and winding losses would matter in a real device.",
      ),
    ],
    sources: [
      source(
        "OpenStax · Transformers",
        "https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers",
      ),
    ],
  },
  hydraulic: {
    intro:
      "One piston presses on a trapped liquid. Compare the force and travel at the other end of the press.",
    equation: "Δp = F₁/A₁     F₂ = Δp A₂     A₁x₁ = A₂x₂",
    science:
      "An applied pressure change reaches both pistons when height differences and losses are negligible. The larger piston converts that same pressure into a greater force. Both pistons displace the same volume of liquid, connecting the gain in force to a shorter distance moved.",
    experiments: [
      experiment(
        "Can one piston double the force without extra work?",
        "Predict the output force and travel if the output piston area doubles.",
        "Keep the input area, force and stroke fixed. Double the output area.",
        "Compare output force and distance. Multiply them to compare work.",
        "Twice the output area gives twice the force. The same displaced volume then moves that piston half as far.",
      ),
      experiment(
        "Does a longer input stroke create more pressure?",
        "Predict which output changes when the input stroke increases at constant force.",
        "Keep the areas and applied force fixed. Increase the input stroke.",
        "Compare pressure, output force and output travel.",
        "A longer stroke displaces more fluid at the same pressure. The output moves farther while its force stays constant.",
      ),
    ],
    sources: [
      source(
        "OpenStax · Pascal’s principle and hydraulics",
        "https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics",
      ),
    ],
  },
  bicycle: {
    intro:
      "Follow a tooth on the chainring. Count how many turns the rear wheel makes for each turn of the pedals.",
    equation:
      "wheel rpm = cadence × Nfront / Nrear     v = πD × wheel rpm / 60",
    science:
      "Each crank revolution advances the chain by one front chainring circumference. The rear sprocket turns once for every rear sprocket’s worth of chain travel. With the rear wheel engaged and rolling without slip, its circumference converts revolutions into distance.",
    experiments: [
      experiment(
        "Which rear sprocket makes climbing easier?",
        "Predict how a larger rear sprocket changes wheel speed and wheel torque at the same cadence and crank torque.",
        "Hold cadence, wheel size and front tooth count fixed. Increase the rear tooth count.",
        "Compare wheel turns for each pedal turn and the speed readout.",
        "The larger rear sprocket needs more chain travel per revolution. The wheel turns more slowly and receives more torque from the same crank torque.",
      ),
      experiment(
        "Can cadence double road speed in the same gear?",
        "Predict the new speed if your feet turn twice as fast.",
        "Hold both sprockets and the wheel size fixed. Double a low starting cadence.",
        "Compare the ratio and the predicted road speed.",
        "Gearing fixes distance per crank revolution. Doubling the number of crank revolutions per minute doubles the no-slip road speed.",
      ),
    ],
    sources: [
      source(
        "Exploratorium · History of drives and gears",
        "https://annex.exploratorium.edu/cycling/gears1.html",
      ),
      source(
        "West Virginia University · Bicycle drivetrain",
        "https://sciencebehindthesport.wvu.edu/cycling/drivetrain",
      ),
    ],
  },
  pendulum: {
    intro:
      "Release a suspended bob. Compare its computed swing with the short-swing prediction as you vary gravity, length and amplitude.",
    equation: "θ̈ + bθ̇ + (g/L) sin θ = 0     Tsmall = 2π√(L/g)",
    science:
      "Gravity pulls the bob towards the lowest point of its arc. At small angles in radians, sin θ is almost equal to θ. At larger angles gravity provides less restoring acceleration than that linear approximation predicts. Here b is damping per unit rotational inertia, in inverse seconds.",
    experiments: [
      experiment(
        "How far can you trust the small-angle period?",
        "Predict which release angle will show the larger gap between the model and the small-angle prediction.",
        "Set damping to zero. Compare a release near zero with a large release angle at the same length and gravity.",
        "Compare the measured or computed period with the small-angle period for both runs.",
        "At a large angle, sin θ falls further below θ. The pendulum takes longer to complete a cycle than the linear estimate predicts.",
      ),
      experiment(
        "What length gives twice the period?",
        "Predict the length multiplier needed to make one full swing take twice as long.",
        "Use a small angle and zero damping. Try two allowed lengths with a ratio of four to one.",
        "Compare the periods at both lengths and divide the longer period by the shorter.",
        "The small-angle period scales with the square root of length. Four times the length gives twice the period.",
      ),
    ],
    sources: [pendulums],
  },
  telescope: {
    intro:
      "Trace light through an objective lens and an eyepiece. Find the spacing that sends the emerging rays out parallel.",
    equation: "1/f = 1/u + 1/v     M∞ = −fobjective / feyepiece",
    science:
      "The objective forms an intermediate image. If that image lies in the front focal plane of the eyepiece, light from each image point leaves as a parallel bundle. For a distant object this occurs when lens spacing equals the sum of focal lengths. The minus sign in angular magnification records image inversion.",
    experiments: [
      experiment(
        "What happens when the eyepiece focal length gets shorter?",
        "Predict how eyepiece focal length changes the magnitude of angular magnification at distant focus.",
        "Use a distant object. Shorten the eyepiece focal length and readjust spacing to bring the outgoing bundle back to parallel.",
        "Compare the magnification magnitude before and after refocusing.",
        "A shorter eyepiece focal length subtends a larger angle at the eye for the same intermediate image height.",
      ),
      experiment(
        "Does a nearer object need the same lens spacing?",
        "Predict how the objective’s image will move as the object approaches from a distance.",
        "Hold focal lengths fixed. Bring the object closer while keeping it beyond the objective focal point. Follow the objective rays.",
        "Find where the intermediate image now lies and which way the eyepiece must move to collimate the beam again.",
        "The thin-lens equation puts the real intermediate image farther behind the objective as the object approaches. The eyepiece must follow that image to keep it at its front focal plane.",
      ),
    ],
    sources: [
      lenses,
      source(
        "OpenStax · Microscopes and telescopes",
        "https://openstax.org/books/university-physics-volume-3/pages/2-8-microscopes-and-telescopes",
      ),
    ],
  },
  camera: {
    intro:
      "Set a lens, an opening and an exposure time. Watch where the rays meet and how much light reaches the sensor.",
    equation: "1/f = 1/u + 1/v     N = f/D     relative exposure ∝ t/N²",
    science:
      "A thin lens sends light from a point on the subject towards a corresponding point in its image. If the sensor cuts across that bundle before or after focus, the point spreads into a disk. A smaller aperture narrows that disk. At the same scene brightness and focus, exposure also scales with shutter time and opening area.",
    experiments: [
      experiment(
        "Can a smaller aperture hide a focus error?",
        "Predict how a larger f-number affects both a defocused point and the amount of light recorded.",
        "Set focus distance slightly away from the subject distance. Increase the f-number while holding shutter time fixed.",
        "Compare the blur and relative exposure readings.",
        "A larger f-number narrows the opening. The defocused cone makes a smaller disk at the sensor, and less light enters during the exposure.",
      ),
      experiment(
        "How much extra shutter time cancels a smaller opening?",
        "Predict the shutter-time change needed to keep exposure when the f-number doubles.",
        "Hold subject and focus fixed. Double the f-number, then try four times the original exposure duration where the ranges allow.",
        "Compare relative exposure with the starting value.",
        "Doubling the f-number cuts opening area by four. Four times the shutter duration restores the original exposure for a steady scene.",
      ),
    ],
    sources: [
      lenses,
      source(
        "Bartosz Ciechanowski · Cameras and lenses",
        "https://ciechanow.ski/cameras-and-lenses/",
      ),
    ],
  },
  telegraph: {
    intro:
      "Send a message by opening and closing a circuit. Watch the receiver recover letters from timed marks and gaps.",
    equation:
      "dot = 1 unit     dash = 3     gaps within letter / between letters / between words = 1 / 3 / 7",
    science:
      "International Morse encodes letters using both pulse lengths and the gaps between them. The receiver needs silence to distinguish a character boundary from another mark in the same character. A fixed line delay shifts the entire sequence without changing the intervals used to decode it.",
    experiments: [
      experiment(
        "Can the same two marks spell different messages?",
        "Predict what the receiver needs to distinguish I from two E letters.",
        "Send I, then send EE at the same speed. Compare the two pulse sequences.",
        "Count the marks and compare the silence between them. Check the decoded letters.",
        "I uses two dots separated by one unit. Two E letters use the same two dots with a three-unit letter gap.",
      ),
      experiment(
        "Does a faster sender change the letter pattern?",
        "Predict what doubles and what halves if the word-rate doubles.",
        "Transmit the same short message at two speeds, with the second set to twice the first if possible. Keep line delay fixed.",
        "Compare the mark durations, message duration at the sender and decoded text.",
        "All Morse units shrink together as sending speed rises. Their ratios still identify the same letters. The fixed propagation delay is added separately.",
      ),
    ],
    sources: [
      source(
        "International Telecommunication Union · International Morse code",
        "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/",
      ),
      source(
        "Library of Congress · Invention of the telegraph",
        "https://www.loc.gov/collections/samuel-morse-papers/articles-and-essays/invention-of-the-telegraph/",
      ),
    ],
  },
  transistor: {
    intro:
      "Move a transistor’s operating point from cutoff through amplification to saturation, where the collector circuit limits current.",
    equation: "Ic ≈ β × Ib in the active region     Vce = Vcc − Ic × Rc",
    science:
      "A small base current controls a larger collector current while the transistor is active. The supply and collector resistance restrict the allowed current and voltage combinations along a load line. When the base requests more current than the load permits, the operating point reaches saturation.",
    experiments: [
      experiment(
        "How can you measure current gain?",
        "Predict how much the collector current changes for a small increase in base current while the device is active.",
        "Start with low base drive and increase it in small steps, staying in the active region.",
        "Compare the change in collector current with the change in base current, using matching units.",
        "Their ratio is the model’s current gain β. Saturation places an upper bound on this proportional relationship.",
      ),
      experiment(
        "What limits the on-state current?",
        "Predict whether a larger base drive keeps increasing collector current after saturation.",
        "Raise the base drive until the operating point saturates. Raise it one more step.",
        "Compare collector current and collector-emitter voltage before and after the last step.",
        "The collector resistor and supply set the current ceiling. Extra base drive has little effect after the switch reaches the model’s saturation voltage.",
      ),
    ],
    sources: [
      source(
        "University of Colorado Boulder · Transistor lab and load lines",
        "https://physicslabs.colorado.edu/courses/phys-3330/lab-guides/lab7/",
      ),
    ],
  },
  refrigerator: {
    intro:
      "Follow energy around a refrigeration cycle. Read the same machine as a refrigerator at its cold side or a heat pump at its warm side.",
    equation: "COPcool,ideal = Tcold / (Thot − Tcold)     Q̇hot = Q̇cold + Ẇin",
    science:
      "The evaporator absorbs heat at the cold side. Compression requires work, the condenser rejects heat at the warm side, and expansion lowers refrigerant pressure before evaporation. The reversible limit uses absolute temperatures in kelvins. This exhibit scales the cooling limit to represent losses and balances energy between the two reservoirs.",
    experiments: [
      experiment(
        "Which is easier: cooling across a small or a large temperature gap?",
        "Predict how raising the hot-side temperature affects cooling per unit of work.",
        "Keep cold-side temperature and the performance setting fixed. Raise the hot-side temperature.",
        "Compare the cooling coefficient of performance at the two temperature differences.",
        "A larger temperature lift lowers the reversible cooling obtainable per unit of work. The modeled cooling coefficient falls as well.",
      ),
      experiment(
        "Can the warm side receive more heat than the machine takes from the cold side?",
        "Predict the difference between heat rejected and heat removed for a known work input.",
        "Hold both temperatures fixed. Compare cold-side heat, warm-side heat and work input at one setting, then change the work input.",
        "Subtract cooling power from heating power at each setting.",
        "The difference equals the work supplied. Each watt of input work joins the heat carried from the cold side when energy reaches the warm reservoir.",
      ),
    ],
    sources: [
      source(
        "OpenStax · Refrigerators and heat pumps",
        "https://openstax.org/books/university-physics-volume-2/pages/4-3-refrigerators-and-heat-pumps",
      ),
      source(
        "OpenStax · The Carnot cycle",
        "https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle",
      ),
    ],
  },
  governor: {
    intro:
      "Give a running engine a disturbance. Follow the governor’s response as changing speed feeds back to the throttle.",
    equation: "J dω/dt = drive torque − load torque − drag",
    science:
      "As a governor spins faster, its flyweights move outward and a linkage reduces the drive. A decrease in speed calls for more drive. Gain controls how strongly a speed error moves the regulator. Inertia and delay allow a correction to arrive after the shaft has already passed its target.",
    experiments: [
      experiment(
        "What happens immediately after the engine takes on more load?",
        "Predict which responds first, shaft speed or the drive correction.",
        "Let the governor settle. Increase the load while the simulation runs.",
        "Follow the initial speed change, the control response and the eventual running speed.",
        "An increased load initially leaves a torque deficit. Falling speed then produces a correction through negative feedback. A proportional regulator can settle with some speed error.",
      ),
      experiment(
        "Does more aggressive feedback always recover smoothly?",
        "Predict whether stronger gain makes the speed approach its new steady value directly or overshoot it.",
        "Compare two gains using the same change in load and the same damping. Repeat from the same starting settings.",
        "Compare the size of the first swing and the number of crossings as the response settles.",
        "A stronger correction can reduce steady error. With a lagging regulator it can also carry the speed past its new equilibrium. Damping dissipates energy and changes how strongly the response rings.",
      ),
    ],
    sources: [
      source(
        "James Clerk Maxwell · On Governors (1868)",
        "https://www.damtp.cam.ac.uk/user/gold/pdfs/teaching/old_literature/Maxwell1868.pdf",
      ),
      beamEngine,
    ],
  },
};
