// data/questions.js
export const questionData = {
  'Box 1': [
    {
      question: "Which of the following statements best describes the SN2 reaction mechanism?",
      a: "It involves a carbocation intermediate.",
      b: "It proceeds via a two-step process.",
      c: "It is favored by polar protic solvents.",
      d: "It involves a backside attack and occurs in one step.",
      answer: "D",
      explanation: "SN2 (bimolecular nucleophilic substitution) reactions occur in a single concerted step where the nucleophile attacks the electrophilic carbon from the opposite side (backside attack), causing the leaving group to depart simultaneously. This leads to inversion of configuration."
    },
    {
      question: "Which compound will undergo aldol condensation under basic conditions?",
      a: "Benzene",
      b: "Acetone",
      c: "Methanol",
      d: "Acetic acid",
      answer: "B",
      explanation: "Aldol condensation occurs in carbonyl compounds with α-hydrogens, like acetone. The enolate ion formed under base catalysis attacks another carbonyl group, forming a β-hydroxy ketone that may dehydrate to give an α,β-unsaturated carbonyl compound."
    },
    {
      question: "Which of the following correctly describes the relationship between the Gibbs free energy and equilibrium constant at standard conditions?",
      a: "ΔG° = 0",
      b: "ΔG° = -RTlnK",
      c: "ΔG° = RTlnK",
      d: "ΔG° = -KRT",
      answer: "B",
      explanation: "At standard conditions, the relationship is ΔG° = -RTlnK, where R is the gas constant, T is temperature in Kelvin, and K is the equilibrium constant. A negative ΔG° implies a spontaneous process and K > 1."
    },
    {
      question: "In the context of quantum mechanics, what does the Heisenberg Uncertainty Principle state?",
      a: "Electrons cannot exist in the nucleus.",
      b: "The velocity of a particle is always constant.",
      c: "It is impossible to simultaneously know the exact position and momentum of a particle.",
      d: "The wave function has no physical meaning.",
      answer: "C",
      explanation: "The Heisenberg Uncertainty Principle states that the product of the uncertainties in position and momentum of a particle cannot be smaller than ħ/2. This reflects the fundamental limit of precision in quantum systems."
    },
    {
      question: "Which of the following techniques is most suitable for determining the concentration of metal ions in solution?",
      a: "UV-Vis spectroscopy",
      b: "Atomic absorption spectroscopy (AAS)",
      c: "IR spectroscopy",
      d: "NMR spectroscopy",
      answer: "B",
      explanation: "AAS is commonly used for detecting and quantifying metal ions in solution. It measures the absorption of light by free metallic ions in the gas phase."
    },
    {
      question: "What is the main advantage of using internal standards in chromatographic analysis?",
      a: "To reduce the analysis time",
      b: "To increase detector sensitivity",
      c: "To correct for variability in sample injection and instrument performance",
      d: "To decrease the resolution",
      answer: "C",
      explanation: "Internal standards are compounds added in a constant amount to all samples, standards, and blanks. They help correct for variability in injection volume, instrument response, or sample loss."
    },
    {
      question: "Which of the following statements about crystal field theory is correct?",
      a: "It explains bonding in covalent organic molecules.",
      b: "It only applies to s-orbital electrons.",
      c: "It describes the splitting of d-orbitals in a metal complex.",
      d: "It is irrelevant to coordination chemistry.",
      answer: "C",
      explanation: "Crystal Field Theory (CFT) describes how the degeneracy of d-orbitals in a metal ion is broken when ligands approach, resulting in splitting that affects color, magnetism, and reactivity."
    },
    {
      question: "Which type of ligand donates two electron pairs to a metal center?",
      a: "Monodentate",
      b: "Bidentate",
      c: "Ambidentate",
      d: "Polydentate",
      answer: "B",
      explanation: "Bidentate ligands have two donor atoms that can simultaneously coordinate to a metal ion, forming a chelate ring. A common example is ethylenediamine."
    },
    {
      question: "Which of the following amino acids contains a sulfur atom?",
      a: "Alanine",
      b: "Valine",
      c: "Methionine",
      d: "Phenylalanine",
      answer: "C",
      explanation: "Methionine and cysteine are the two sulfur-containing amino acids; methionine has a thioether (-S-CH3), while cysteine has a thiol (-SH). Methionine contains a thioether group (-S-CH3), making it one of two sulfur-containing amino acids (the other being cysteine). It often acts as the start codon (AUG) in protein synthesis."
    },
    {
      question: "Which phase of the cell cycle is characterized by DNA replication?",
      a: "G1 phase",
      b: "S phase",
      c: "G2 phase",
      d: "M phase",
      answer: "B",
      explanation: "The S (synthesis) phase of the cell cycle is when DNA replication occurs, doubling the genetic material in preparation for mitosis or meiosis."
    }
  ],
  'Box 2': [
    {
      question: "Which of the following best represents the First Law of Thermodynamics for a closed system?",
      a: "ΔU = Q - W",
      b: "ΔU = Q + W",
      c: "ΔH = Q - W",
      d: "ΔS = Q/T",
      answer: "A",
      explanation: "The First Law of Thermodynamics for a closed system states that the change in internal energy (ΔU) equals the heat added to the system (Q) minus the work done by the system (W)."
    },
    {
      question: "Which of the following functions is an eigenfunction of the differential operator d²/dx²?",
      a: "x²",
      b: "e²ˣ",
      c: "sin x",
      d: "x",
      answer: "C",
      explanation: "Applying the operator d²/dx² to sin x gives −sin x, which is a constant multiple of the original function. Thus, it is an eigenfunction with eigenvalue -1."
    },
    {
      question: "Which stress component is responsible for torsional deformation in a circular shaft?",
      a: "Normal stress",
      b: "Axial stress",
      c: "Shear stress",
      d: "Bending stress",
      answer: "C",
      explanation: "Torsional deformation is caused by shear stress that acts tangentially to the cross-section of the shaft."
    },
    {
      question: "Which type of bond is strongest among the following?",
      a: "Ionic bond",
      b: "Hydrogen bond",
      c: "Covalent bond",
      d: "van der Waals force",
      answer: "C",
      explanation: "Covalent bonds, involving shared electrons, typically have higher bond energies (e.g., ~348 kJ/mol for C-C) than ionic (~250 kJ/mol), hydrogen (~20 kJ/mol), or van der Waals forces (~1-10 kJ/mol)."
    },
    {
      question: "What is the velocity profile of fully developed laminar flow in a circular pipe (Hagen–Poiseuille flow)?",
      a: "Parabolic",
      b: "Linear",
      c: "Uniform",
      d: "Exponential",
      answer: "A",
      explanation: "In fully developed laminar flow through a circular pipe, the velocity profile is parabolic due to viscous shear. Maximum velocity is at the centerline and zero at the wall."
    },
    {
      question: "Which dimensionless number characterizes the ratio of momentum diffusivity to thermal diffusivity?",
      a: "Reynolds number",
      b: "Prandtl number",
      c: "Nusselt number",
      d: "Grashof number",
      answer: "B",
      explanation: "The Prandtl number (Pr = ν/α) compares the rate of momentum diffusion (kinematic viscosity ν) to thermal diffusion (thermal diffusivity α). It is crucial in analyzing convective heat transfer."
    },
    {
      question: "Which of the following best describes a stoichiometric mixture in combustion?",
      a: "More fuel than required",
      b: "More oxidizer than required",
      c: "Exact amount of oxidizer required for complete combustion",
      d: "No oxidizer present",
      answer: "C",
      explanation: "A stoichiometric mixture contains the exact amount of oxidizer needed to completely burn the fuel, leaving no excess reactants."
    },
    {
      question: "Which numerical method is commonly used in solving the Navier–Stokes equations in CFD?",
      a: "Finite Element Method",
      b: "Finite Volume Method",
      c: "Spectral Method",
      d: "Monte Carlo Method",
      answer: "B",
      explanation: "The Finite Volume Method (FVM) conserves fluxes across control volumes and is widely used in CFD to solve fluid flow equations."
    },
    {
      question: "Which of the following surfaces emits radiation most efficiently?",
      a: "White polished surface",
      b: "Silver mirror",
      c: "Blackbody",
      d: "Transparent glass",
      answer: "C",
      explanation: "A blackbody is an ideal emitter and absorber of radiation, with emissivity of 1. Real surfaces have lower emissivity values."
    },
    {
      question: "Which thermodynamic potential is minimized at constant temperature and pressure?",
      a: "Internal energy (U)",
      b: "Enthalpy (H)",
      c: "Helmholtz free energy (A)",
      d: "Gibbs free energy (G)",
      answer: "D",
      explanation: "At constant temperature and pressure, systems spontaneously evolve to minimize the Gibbs free energy (G = H - TS), reaching equilibrium when ΔG = 0."
    }
  ],
  'Box 3': [
    {
      question: "Which of the following quantities is conserved if the Lagrangian of a system does not explicitly depend on time?",
      a: "Angular momentum",
      b: "Linear momentum",
      c: "Energy",
      d: "Force",
      answer: "C",
      explanation: "If the Lagrangian is independent of time, the Hamiltonian, which equals the total energy in systems with time-independent potentials, is conserved per Noether's theorem."
    },
    {
      question: "Which of the following spectral classes represents the hottest stars?",
      a: "G",
      b: "M",
      c: "O",
      d: "K",
      answer: "C",
      explanation: "Spectral class O stars are the hottest, with surface temperatures exceeding 30,000 K. The sequence is O > B > A > F > G > K > M."
    },
    {
      question: "What phenomenon is responsible for the colorful patterns seen in thin soap films?",
      a: "Diffraction",
      b: "Refraction",
      c: "Dispersion",
      d: "Interference",
      answer: "D",
      explanation: "The colors in soap films result from thin-film interference caused by the varying thickness of the film and phase differences in reflected light."
    },
    {
      question: "Which of the following particles is a lepton?",
      a: "Proton",
      b: "Neutron",
      c: "Muon",
      d: "Pion",
      answer: "C",
      explanation: "Leptons include electrons, muons, taus, and their neutrinos. They do not experience strong interactions, unlike hadrons (protons, neutrons, etc.)."
    },
    {
      question: "According to Special Relativity, what happens to the mass of a particle as its velocity approaches the speed of light?",
      a: "It decreases",
      b: "It remains constant",
      c: "It becomes infinite",
      d: "It becomes zero",
      answer: "C",
      explanation: "As velocity approaches the speed of light, relativistic mass increases and theoretically tends to infinity, which is why massive particles cannot reach light speed. (The concept of 'relativistic mass' is outdated; modern treatments emphasize invariant rest mass and relativistic energy/momentum.)"
    },
    {
      question: "Which nuclear process powers the Sun's core?",
      a: "Fission of uranium",
      b: "CNO cycle",
      c: "Proton-proton chain",
      d: "Alpha decay",
      answer: "C",
      explanation: "The proton-proton chain dominates in the Sun's core, converting hydrogen to helium. The CNO cycle is secondary for stars like the Sun but dominant in more massive stars."
    },
    {
      question: "What does the cosmological redshift primarily indicate?",
      a: "Motion of stars within galaxies",
      b: "Expansion of the universe",
      c: "Doppler effect from stellar rotation",
      d: "Absorption of light by interstellar dust",
      answer: "B",
      explanation: "Cosmological redshift arises due to the expansion of space itself, stretching the wavelengths of light from distant galaxies."
    },
    {
      question: "Which component is primarily used to amplify electrical signals?",
      a: "Resistor",
      b: "Diode",
      c: "Transistor",
      d: "Capacitor",
      answer: "C",
      explanation: "Transistors are fundamental electronic components that amplify and switch electronic signals in circuits."
    },
    {
      question: "Which coordinate system uses right ascension and declination?",
      a: "Altitude-Azimuth",
      b: "Horizon",
      c: "Ecliptic",
      d: "Equatorial",
      answer: "D",
      explanation: "The equatorial coordinate system, similar to Earth's latitude and longitude, uses right ascension (RA) and declination (Dec) to locate celestial objects."
    },
    {
      question: "Which of the following stages comes after the red giant phase for a low-mass star like the Sun?",
      a: "Neutron star",
      b: "Supernova",
      c: "Black hole",
      d: "White dwarf",
      answer: "D",
      explanation: "Low-mass stars eventually shed their outer layers, forming planetary nebulae and leaving behind a white dwarf core."
    }
  ],
  'Box 4': [
    {
      question: "Which of the following best describes the Gibbs free energy condition for a phase transformation to occur spontaneously at constant temperature and pressure?",
      a: "ΔG > 0",
      b: "ΔG = 0",
      c: "ΔG < 0",
      d: "ΔG ≥ 0",
      answer: "C",
      explanation: "A phase transformation is thermodynamically favorable only if the change in Gibbs free energy ΔG is negative under constant temperature and pressure."
    },
    {
      question: "Which type of defect involves the displacement of an atom from its lattice site to an interstitial position?",
      a: "Vacancy",
      b: "Interstitial",
      c: "Substitutional",
      d: "Frenkel defect",
      answer: "D",
      explanation: "A Frenkel defect is a point defect where an atom is displaced from its lattice site to an interstitial position, forming a vacancy-interstitial pair, distinct from a pure interstitial (an extra atom) or vacancy (an empty site)."
    },
    {
      question: "In Fick's first law of diffusion, what does the diffusion flux J depend on?",
      a: "Time",
      b: "Concentration gradient",
      c: "Temperature only",
      d: "Activation energy",
      answer: "B",
      explanation: "Fick's first law states that the diffusion flux J = -D · dC/dx, meaning it depends on the concentration gradient."
    },
    {
      question: "Which mechanical property measures a material's resistance to plastic deformation?",
      a: "Elastic modulus",
      b: "Toughness",
      c: "Hardness",
      d: "Fracture toughness",
      answer: "C",
      explanation: "Hardness quantifies a material's resistance to localized plastic deformation (e.g., indentation or scratching)."
    },
    {
      question: "Which of the following materials is most likely to exhibit high thermal conductivity due to free electrons?",
      a: "Glass",
      b: "Aluminum",
      c: "Polyethylene",
      d: "Silicon dioxide",
      answer: "B",
      explanation: "Metals like aluminum have high thermal conductivity primarily due to free electron movement, unlike insulators like glass or polymers."
    },
    {
      question: "Which of the following is a primary reason for alloying metals?",
      a: "Reduce weight",
      b: "Improve magnetic properties",
      c: "Enhance mechanical strength",
      d: "Increase optical transparency",
      answer: "C",
      explanation: "Alloying metals primarily enhances mechanical strength, hardness, or corrosion resistance (e.g., adding carbon to iron forms stronger steel), though it may also improve other properties like magnetic behavior in specific cases."
    },
    {
      question: "What condition must be satisfied for constructive interference in Bragg's Law?",
      a: "nλ = 2d sin θ",
      b: "nλ = d sin θ",
      c: "λ = d cos θ",
      d: "nλ = d²/sin θ",
      answer: "A",
      explanation: "Bragg's Law nλ = 2d sin θ determines the angle at which constructive interference from X-rays diffracting off crystal planes occurs."
    },
    {
      question: "Which electron microscopy technique is primarily used to determine the crystal structure at atomic resolution?",
      a: "SEM",
      b: "AFM",
      c: "TEM",
      d: "STM",
      answer: "C",
      explanation: "Transmission Electron Microscopy (TEM) can reveal atomic-scale structure due to its high resolution and diffraction contrast."
    },
    {
      question: "Which of the following best describes the driving force for a solid-state diffusion process?",
      a: "Temperature",
      b: "Concentration gradient",
      c: "Pressure",
      d: "Crystal size",
      answer: "B",
      explanation: "The concentration gradient, which induces a chemical potential gradient, is the primary thermodynamic driving force for solid-state diffusion, though temperature influences the diffusion rate via the diffusion coefficient."
    },
    {
      question: "What is the primary factor determining the nucleation rate in a phase transformation?",
      a: "Grain size",
      b: "Activation energy barrier",
      c: "External pressure",
      d: "Density",
      answer: "B",
      explanation: "The nucleation rate depends strongly on the activation energy required to form a stable nucleus, as described by classical nucleation theory."
    }
  ]
};