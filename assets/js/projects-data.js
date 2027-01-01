window.PROJECTS = [
  {
    order: 1,
    id: "PRJ-01",
    slug: "engram",
    title: "ENGRAM",
    subtitle: "Electromagnetic Associative Memory",
    category: "Electromagnetic Intelligence",
    group: "rf",
    period: "April–July 2026",
    status: "Computational research",
    visual: "aperture",
    github: "https://github.com/csondurr/ENGRAM",
    summary: "A programmable dual-polarized aperture that senses an electromagnetic scene, stores the corresponding surface state, recalls it under disturbance, and readapts after the propagation environment changes.",
    metrics: [
      { value: "5.800 GHz", label: "Operating frequency" },
      { value: "16 × 16", label: "Dual-polarized aperture" },
      { value: "25.67 dB", label: "Minimum focus gain" },
      { value: "91.7%", label: "Identification accuracy" }
    ],
    mission: "ENGRAM investigates whether a reconfigurable electromagnetic surface can behave like an associative memory. Instead of treating the propagation channel as a passive obstacle, the project encodes scene-dependent channel information into a persistent 2-bit aperture state and evaluates whether that state can later reconstruct a desired field condition.",
    challenge: "The central engineering difficulty is that a useful memory state must remain recognizable when cells fail, phase commands are quantized, the observed scene is incomplete, or the environment changes. The project therefore separates raw focusing performance from recall, discrimination, fault tolerance, and readaptation.",
    formula: "E(r) = Σ hₙ(r) aₙ,     aₙ ∈ {1, j, −1, −j}",
    architecture: [
      { title: "Scene and channel model", text: "A multipath electromagnetic scene generates a complex response for every aperture cell, polarization channel, and observation point." },
      { title: "State encoding", text: "The continuous phase solution is mapped to four available phase states. The resulting 256-cell configuration becomes the stored electromagnetic engram." },
      { title: "Recall engine", text: "Stored states are reapplied under dropout, damage, quantization, and scene perturbations; field reconstruction and focus recovery are then measured." },
      { title: "Recognition layer", text: "Stored and previously unseen scenes are separated using field-response features, allowing the surface state to act as both memory and scene identifier." }
    ],
    methods: [
      { title: "Near-field synthesis", text: "Complex cell contributions are coherently combined at the selected observation region. The optimization objective balances focal power, sidelobe behavior, and robustness rather than maximizing a single point in isolation." },
      { title: "Discrete-state implementation", text: "Every cell is constrained to a 2-bit phase alphabet. Quantization loss is evaluated explicitly so the result remains connected to a realizable programmable surface rather than an ideal continuous-phase aperture." },
      { title: "Fault and tolerance campaign", text: "Cell dropout, random phase disturbance, component tolerance, off-grid target positions, and changing scenes are applied to test whether recall survives realistic model degradation." },
      { title: "Evidence mapping", text: "A structured validation sequence covers aperture geometry, channel magnitude, learning convergence, near/far-field response, capacity, crosstalk, damage response, Monte Carlo behavior, and localization statistics." }
    ],
    results: [
      "Four distinct electromagnetic memory states were stored and evaluated.",
      "Recall reached 100% at the defined 10 dB threshold with 20% cell dropout.",
      "The minimum reported focusing gain was 25.67 dB and the −3 dB focal area was 0.03369 m².",
      "The 2-bit phase constraint introduced a reported −0.89 dB quantization penalty.",
      "Previously unseen scenes produced a median gain of 18.06 dB; the archived identification accuracy is 91.7%."
    ],
    limitations: [
      "The current evidence is numerical and simulation-based; a fabricated aperture and calibrated RF measurements are still required.",
      "Reported recall and classification values apply to the archived scene distribution, fault model, and operating frequency.",
      "Mutual coupling, bias-network errors, synchronization, thermal drift, and full system calibration require hardware-level investigation."
    ],
    tools: ["MATLAB", "CST Studio Suite", "Computational Electromagnetics", "Array Processing", "Monte Carlo Analysis", "2-bit Phase Control"],
    related: ["morpheus", "cem-computable-electromagnetic-medium", "lpda-antenna"]
  },
  {
    order: 2,
    id: "PRJ-02",
    slug: "genesis-dsp",
    title: "GENESIS-DSP",
    subtitle: "Impairment-Aware DSP Research Platform",
    category: "Digital Signal Processing",
    group: "dsp",
    period: "May–July 2026",
    status: "Research prototype",
    visual: "dsp",
    github: "https://github.com/csondurr/GENESIS-DSP",
    summary: "An end-to-end platform for generating raw IQ data, injecting channel impairments, discovering and verifying receiver pipelines, converting them to fixed point, and executing them through a web/API interface.",
    metrics: [
      { value: "24", label: "Engineering stages" },
      { value: "15", label: "Topologies evaluated" },
      { value: "0.474 Hz", label: "CFO residual" },
      { value: "Q3.13", label: "Selected fixed point" }
    ],
    mission: "GENESIS-DSP covers the complete lifecycle of a communication-receiver algorithm: reproducible waveform generation, controlled impairment injection, block-level abstraction, graph construction, parameter and topology search, falsification, deployment checks, fixed-point conversion, code export, and browser-based execution.",
    challenge: "A pipeline that performs well on one nominal waveform may still be non-causal, numerically fragile, unstable, or unsuitable for embedded deployment. The project treats receiver quality and deployability as separate engineering requirements and verifies both.",
    formula: "r[n] = C{ μu[n] + νu*[n] + d } + w[n]",
    architecture: [
      { title: "Signal laboratory", text: "A unit-power QPSK source is pulse-shaped and passed through AWGN, CFO, phase offset, timing displacement, multipath, IQ imbalance, DC offset, and optional clipping." },
      { title: "DSP graph", text: "Typed blocks are assembled as a directed acyclic graph with parameter validation, cycle rejection, deterministic execution, serialization, and operation-cost accounting." },
      { title: "Discovery and falsification", text: "Continuous optimization, topology enumeration, evolutionary search, and Pareto selection produce candidates that are then stressed against counterexamples." },
      { title: "Deployment path", text: "The accepted graph is checked for prefix causality, BIBO behavior, determinism, and finite outputs before fixed-point conversion and Python/C++17 export." }
    ],
    methods: [
      { title: "Impairment-aware receiver modeling", text: "The complex-baseband model combines carrier offset, phase rotation, convolutional multipath, timing displacement, widely-linear IQ imbalance, DC offset, noise, and nonlinear clipping. BER, EVM, NMSE, and SNR-derived diagnostics are evaluated on separated data regions." },
      { title: "Pipeline search", text: "Candidate blocks are instantiated from a registry, connected into valid graphs, optimized, and scored jointly for signal error and implementation cost. The search is therefore sensitive to both accuracy and computational complexity." },
      { title: "Causality correction", text: "A full-frame mean-removal stage was identified as non-causal for streaming use and replaced by a first-order causal DC blocker with pole radius 0.995. The certified runtime chain is complex gain → causal DC blocker → frequency shift." },
      { title: "Fixed-point and interface layer", text: "Word-length search, saturation emulation, and NCO phase quantization lead to a signed 16-bit Q3.13 format. The resulting pipeline is exposed through FastAPI and a browser interface for CSV IQ processing and visual comparison." }
    ],
    results: [
      "The hidden correction chain was rediscovered from 15 evaluated topologies.",
      "For a true 18,750 Hz CFO, the discovered correction was −18,749.525760 Hz, leaving a +0.474240 Hz residual.",
      "The rediscovered pipeline achieved NMSE 1.5853×10⁻⁴ and EVM 1.2591% in the reference experiment.",
      "The combined receiver produced zero test bit errors in 4,568 evaluated bits under the nominal test condition.",
      "Twelve of twelve causality and stability checks passed, and deterministic replay error was zero.",
      "Stress testing deliberately exposed 42 acceptance failures in 43 severe scenarios, defining the present robustness boundary instead of hiding it."
    ],
    limitations: [
      "This is a research and prototyping framework, not a production modem.",
      "The lightweight browser runtime executes a certified front-end correction chain; it does not reproduce every stage of the full receiver experiment.",
      "Coefficients from the reference experiment are not automatically re-estimated for every arbitrary uploaded capture."
    ],
    tools: ["Python", "NumPy", "FastAPI", "C++17", "QPSK", "Fixed-Point DSP", "HTML/CSS/JavaScript", "OpenAPI"],
    related: ["cem-computable-electromagnetic-medium", "vanta", "gps-receiver-rtl-sdr"]
  },
  {
    order: 3,
    id: "PRJ-03",
    slug: "microwave-signal-loss-prediction",
    title: "Microwave Signal Loss Prediction",
    subtitle: "Atmospheric Link-Loss Forecasting",
    category: "RF Propagation & Data Analytics",
    group: "data",
    period: "May 2026",
    status: "Statistical modeling study",
    visual: "propagation",
    github: "https://github.com/csondurr/Microwave-Signal-Loss-Prediction",
    summary: "A one-step-ahead forecasting study that links microwave attenuation to rainfall, temperature, wind, and lagged channel behavior through multiple linear regression and residual diagnostics.",
    metrics: [
      { value: "8,758", label: "Usable hourly samples" },
      { value: "72.83%", label: "Test R²" },
      { value: "0.2947 dB", label: "MAE" },
      { value: "1.41%", label: "MAPE" }
    ],
    mission: "The project examines how atmospheric variables influence the short-term behavior of a microwave link and whether a transparent linear model can forecast the next hourly loss value while remaining easy to interpret from an RF-engineering perspective.",
    challenge: "Weather variables are correlated, time dependent, and not always linearly related to attenuation. A model can therefore predict well while producing coefficients that are physically counterintuitive. The study uses this tension to separate predictive performance from causal interpretation.",
    formula: "L̂[t+1] = β₀ + β₁R[t] + β₂T[t] + β₃W[t] + β₄L[t] + ε",
    architecture: [
      { title: "Synthetic environment", text: "A one-year hourly series represents rainfall intensity, temperature, wind speed, and microwave loss with physically motivated temporal behavior." },
      { title: "Feature engineering", text: "Current meteorological variables are combined with lagged loss and lagged-weather terms to construct a one-step-ahead supervised dataset." },
      { title: "Chronological regression", text: "The first approximately 80% of the timeline is used for training and the final 20% for testing, preserving time order and preventing future-to-past leakage." },
      { title: "Diagnostic layer", text: "Accuracy metrics are accompanied by residual distributions, Q–Q plots, time-ordered residuals, and coefficient inspection." }
    ],
    methods: [
      { title: "Atmospheric variables", text: "Rainfall is treated as the dominant attenuation driver, while temperature and wind represent slower environmental variation. Lagged predictors capture persistence that a purely instantaneous model would miss." },
      { title: "Multiple linear regression", text: "The fitted model retains direct coefficient interpretability. Each coefficient expresses the conditional change in predicted loss for a unit change in its predictor while the others are held fixed." },
      { title: "Time-aware validation", text: "A chronological split avoids randomly mixing adjacent hourly observations. MAE, RMSE, MAPE, and R² quantify complementary aspects of test behavior." },
      { title: "Engineering interpretation", text: "The counterintuitive sign of a lagged-rain coefficient is analyzed as a multicollinearity warning rather than accepted as a physical law. This demonstrates why regression coefficients require domain-level scrutiny." }
    ],
    results: [
      "The test set contained 1,752 observations following 7,006 chronological training observations.",
      "R² reached 72.83%, indicating that the linear feature set explained most, but not all, of the held-out variance.",
      "MAE was 0.2947 dB and RMSE was 0.3695 dB on the synthetic test interval.",
      "MAPE was 1.41% within the simulated operating range.",
      "Residual and coefficient analysis identified the interpretability limits imposed by correlated lagged weather variables."
    ],
    limitations: [
      "The dataset is synthetic and does not replace a measured microwave-link campaign.",
      "The linear model cannot represent all nonlinear rain-fade, wet-antenna, ducting, or site-specific propagation effects.",
      "Forecast performance must be revalidated before transfer to another frequency, path length, climate, or antenna system."
    ],
    tools: ["R", "Multiple Linear Regression", "Time-Series Features", "Residual Analysis", "RF Propagation", "Statistical Validation"],
    related: ["entropy-vna", "rf-filter-ai-synthesizer", "vanta"]
  },
  {
    order: 4,
    id: "PRJ-04",
    slug: "csrr-microwave-dielectric-sensor",
    title: "CSRR-Based Microwave Dielectric Sensor",
    subtitle: "Contactless Permittivity Estimation",
    category: "Microwave Sensors",
    group: "rf",
    period: "March–April 2026",
    status: "Simulation proof of concept",
    visual: "resonator",
    github: "https://github.com/csondurr/Dielectric-resonator-sensor-with-CSRR",
    summary: "A CST–MATLAB sensing workflow that maps dielectric loading at a complementary split-ring resonator to measurable changes in the S21 resonance and estimates effective relative permittivity from extracted curve features.",
    metrics: [
      { value: "1.0–10.0", label: "Simulated εr range" },
      { value: "0.1", label: "Permittivity step" },
      { value: "≈ −40 dB", label: "Observed notch depth" },
      { value: "11", label: "Curve features" }
    ],
    mission: "The sensor is intended to characterize dielectric loading without conventional chemical tests by observing how a material under test changes the resonant response of a CSRR coupled to a continuous microstrip line.",
    challenge: "High-permittivity three-dimensional liquid volumes shorten wavelength inside the material and force dense electromagnetic meshes. The project reduces that computational burden by first representing gap loading as an equivalent capacitance and then reconnecting the compact model to full-wave sweeps.",
    formula: "fᵣ ≈ 1 / (2π√(Lᵣ(Cᵣ + Csample)))",
    architecture: [
      { title: "CSRR sensing element", text: "A complementary split-ring resonator is electromagnetically coupled to a through microstrip line; its localized electric field makes the gap region sensitive to dielectric loading." },
      { title: "Parametric CST sweep", text: "The effective relative permittivity parameter is swept from 1.0 to 10.0 in 0.1 increments and every S21 trace is exported with a traceable filename." },
      { title: "Feature extraction", text: "Resonant frequency, frequency shift, notch depth, 3 dB bandwidth, loaded-Q estimate, curve area, distribution statistics, and local slopes form the regression feature vector." },
      { title: "Inference interface", text: "A bagged regression-tree ensemble estimates effective permittivity and a bilingual MATLAB interface presents the result." }
    ],
    methods: [
      { title: "Equivalent-circuit reduction", text: "Dielectric loading is mapped to an incremental gap capacitance. The compact LC interpretation explains why increasing permittivity lowers the resonant frequency and provides a fast sensitivity study before full-wave evaluation." },
      { title: "Band-stop interpretation", text: "At resonance, energy is concentrated around the CSRR, through transmission is minimized, and the untransmitted energy is reflected. The continuous feed therefore produces a pronounced S21 notch rather than a pass-band peak." },
      { title: "Data contract", text: "Every exported trace contains frequency plus S21 data and is normalized to GHz. Real/imaginary three-column exports are also accepted, keeping the MATLAB pipeline compatible with alternative CST export formats." },
      { title: "Cross-validation", text: "Leave-one-out validation is used for fewer than 30 usable traces; otherwise the workflow uses up to five folds. RMSE, MAE, R², and maximum absolute error characterize the simulated calibration set." }
    ],
    results: [
      "Parametric lumped-element studies confirmed a strong and monotonic resonance shift with capacitive loading.",
      "Full-wave S-parameters exhibited pronounced transmission notches around −40 dB in the evaluated configurations.",
      "The combined CST–MATLAB workflow supports trace generation, feature extraction, regression, validation, and interactive inference.",
      "The physical interpretation remains explicit: the learned model estimates effective permittivity from resonance behavior; it does not claim unique chemical identification."
    ],
    limitations: [
      "Validation is based on simulated calibration data; no VNA-calibrated fabricated-sensor dataset is included.",
      "Different materials can share similar effective permittivity and cannot be uniquely identified from this response alone.",
      "Connector, fixture, temperature, moisture, manufacturing tolerance, and sample-placement uncertainty remain to be measured."
    ],
    tools: ["CST Studio Suite", "MATLAB", "CSRR", "S-Parameters", "Bagged Regression Trees", "Equivalent Circuits", "Microwave Sensing"],
    related: ["rf-filter-ai-synthesizer", "rfshield-lpf", "microwave-signal-loss-prediction"]
  },
  {
    order: 5,
    id: "PRJ-05",
    slug: "gps-receiver-rtl-sdr",
    title: "GPS Receiver with RTL-SDR",
    subtitle: "Software-Defined GPS L1 C/A Processing",
    category: "SDR & Navigation",
    group: "dsp",
    period: "October 2025–January 2026",
    status: "Offline SDR validation",
    visual: "satellite",
    github: "https://github.com/csondurr/GPS-REPEARTER",
    summary: "An offline software-defined receiver chain for GPS L1 C/A signals, covering acquisition, carrier/code tracking, frame synchronization, ephemeris extraction, and iterative least-squares positioning.",
    metrics: [
      { value: "2.048 MSps", label: "Sample rate" },
      { value: "8-bit I/Q", label: "Sample format" },
      { value: "4.8 m", label: "Position error" },
      { value: "2.1", label: "PDOP" }
    ],
    mission: "The project demonstrates that a complete GPS L1 C/A receive chain can be studied independently of a dedicated navigation receiver by processing recorded or legally generated IQ data in software.",
    challenge: "Acquisition can indicate a visible satellite while navigation decoding still fails. The critical issue was temporal alignment: an incorrect sample-start offset displaced the navigation preamble and produced repeated Wrong Subframe ID errors despite otherwise plausible tracking behavior.",
    formula: "R(τ, fᴅ) = Σ r[n] c[n−τ] e^(−j2πfᴅn/Fs)",
    architecture: [
      { title: "IQ source", text: "GPS L1 C/A intermediate-frequency or complex samples are ingested at 2.048 MSps with an 8-bit sample representation." },
      { title: "Parallel acquisition", text: "FFT-based Parallel Code Phase Search tests PRN code phase and Doppler bins efficiently to identify candidate satellites." },
      { title: "Tracking loops", text: "A second-order Costas loop tracks carrier error while a first-order DLL with Early-Minus-Late discrimination aligns the spreading code." },
      { title: "Navigation solution", text: "After bit and frame synchronization, ephemerides and pseudoranges feed an iterative least-squares position estimator." }
    ],
    methods: [
      { title: "Acquisition", text: "The received spectrum is multiplied by the conjugated FFT of each local C/A code replica. An inverse FFT returns the code-phase correlation surface for each Doppler hypothesis." },
      { title: "Carrier and code tracking", text: "Prompt correlator outputs drive the Costas discriminator; early and late correlators drive code alignment. Loop order and bandwidth are chosen to balance noise rejection and dynamic response." },
      { title: "Frame-synchronization repair", text: "Sampling-start offsets were swept and the recovered bit stream was checked against GPS preamble and subframe structure. Correct temporal alignment restored valid navigation words." },
      { title: "Positioning", text: "Decoded ephemeris parameters determine satellite positions. Receiver clock bias and ECEF position are solved iteratively from pseudorange residuals, then converted to geographic coordinates." }
    ],
    results: [
      "The acquisition, tracking, BPSK demodulation, navigation-message, and positioning stages were exercised as one receiver chain.",
      "The root cause of the frame anomaly was isolated to sampling-start alignment rather than weak correlation alone.",
      "The final coordinate solution reached a reported 4.8 m error with PDOP 2.1 in the controlled validation case.",
      "The repository preserves an offline research workflow and third-party provenance for SoftGNSS-derived components."
    ],
    limitations: [
      "The public archive does not include a single standard capture with a certified reference output.",
      "Performance on one simulated or recorded dataset does not establish robustness against oscillator error, interference, dynamics, or multipath in other environments.",
      "The work is restricted to lawful offline, recorded, simulated, or shielded testing; it does not authorize GNSS rebroadcast or spoofing."
    ],
    tools: ["MATLAB", "RTL-SDR", "GPS L1 C/A", "FFT-PCPS", "Costas Loop", "Delay-Lock Loop", "Least-Squares Positioning"],
    related: ["genesis-dsp", "vanta", "spectra-stm32"]
  },
  {
    order: 6,
    id: "PRJ-06",
    slug: "luxmeter",
    title: "Luxmeter",
    subtitle: "Arduino Illuminance Measurement Instrument",
    category: "Embedded Measurement",
    group: "embedded",
    period: "December 2022–January 2023",
    status: "Built prototype",
    visual: "lux",
    github: null,
    summary: "A first-year embedded measurement project that converts the response of a light-sensitive element into a calibrated digital estimate of ambient illuminance.",
    metrics: [
      { value: "ADC", label: "Acquisition method" },
      { value: "Lux", label: "Output quantity" },
      { value: "Arduino", label: "Controller" },
      { value: "Prototype", label: "Project stage" }
    ],
    mission: "The goal was to turn a physical environmental variable into a repeatable engineering measurement. The project established the complete chain from sensor response and voltage scaling to ADC sampling, calibration, conversion, and user-readable output.",
    challenge: "A light sensor does not inherently output lux. Its electrical response depends on sensitivity, supply, divider or conditioning network, ADC reference, geometry, and calibration conditions. The design therefore required both circuit-level and numerical treatment.",
    formula: "E[lx] = K · g(ADCcount, Vref)",
    architecture: [
      { title: "Optical sensing", text: "Ambient illumination changes the electrical response of the light-sensitive element." },
      { title: "Signal conditioning", text: "The sensor response is converted into a voltage that remains inside the microcontroller ADC range." },
      { title: "Digital conversion", text: "Arduino firmware samples and filters the ADC code before applying the calibration relationship." },
      { title: "Measurement output", text: "The calculated illuminance value is presented as the instrument output and can be compared with known lighting conditions." }
    ],
    methods: [
      { title: "Input-range design", text: "The analog stage is dimensioned so low and high illumination remain distinguishable without forcing the ADC into saturation." },
      { title: "Sampling stability", text: "Multiple samples are combined to reduce single-conversion noise and visible flicker-related variation." },
      { title: "Calibration", text: "ADC response is mapped to lux using controlled reference points. Calibration is treated as part of the instrument, not an optional afterthought." },
      { title: "Error awareness", text: "Sensor nonlinearity, spectral sensitivity, angle of incidence, ADC reference tolerance, and enclosure shadowing are identified as dominant uncertainty sources." }
    ],
    results: [
      "A functional Arduino-based instrument was designed and built as a first-year final project.",
      "The prototype demonstrated the full sensor-to-digital measurement path for ambient light.",
      "The work established practical experience in analog interfacing, ADC use, calibration, and embedded readout."
    ],
    limitations: [
      "No laboratory-grade uncertainty budget or traceable photometric calibration is claimed.",
      "The response depends on the spectral content and angle of the light source.",
      "A production instrument would require temperature characterization, calibrated references, and enclosure-level optical control."
    ],
    tools: ["Arduino", "ADC", "Sensor Interfacing", "Calibration", "Embedded C/C++", "Measurement Systems"],
    related: ["spectra-stm32", "solar-power-generation", "rf-filter-ai-synthesizer"]
  },
  {
    order: 7,
    id: "PRJ-07",
    slug: "100wpa",
    title: "100WPA",
    subtitle: "0.1–10 GHz Modular 100 W-Class RF Platform",
    category: "RF Power Electronics",
    group: "rf",
    period: "2026",
    status: "Fabrication release",
    visual: "pa",
    github: "https://github.com/csondurr/100W-PA-SYSTEM",
    summary: "A band-segmented RF power-amplifier architecture that divides 0.1–10 GHz into five dedicated GaN PA modules plus a common bias, enable, monitoring, and protection board.",
    metrics: [
      { value: "0.1–10 GHz", label: "Total coverage" },
      { value: "100 W-class", label: "Selected-band target" },
      { value: "5 + 1", label: "RF modules + control" },
      { value: "0 / 0", label: "DRC errors / warnings" }
    ],
    mission: "The project avoids forcing a single transistor and matching network across a 100:1 frequency ratio. Each band receives a device family, matching strategy, combining topology, bias network, layout, and thermal solution appropriate to its RF and power density.",
    challenge: "Optimum load impedance, package parasitics, gain, stability, physical line length, coherent combining, and heat density change dramatically from 100 MHz to 10 GHz. The architecture must preserve a 50 Ω system interface while allowing every internal power stage to operate near its own large-signal optimum.",
    formula: "Pout,total ≈ ηcomb · N · Pout,branch",
    architecture: [
      { title: "B1–B3 low/mid bands", text: "0.1–3.0 GHz is divided into three boards based on T1G4020036-FL, moving from lumped/transformer-style matching toward increasingly distributed networks." },
      { title: "B4 upper-mid band", text: "The 3.0–6.0 GHz module uses eight QPD1035 devices with a coherent corporate split/combine tree." },
      { title: "B5 microwave band", text: "The 6.0–10.0 GHz module uses twelve TGF2979-SM devices and a hierarchical microwave combining structure where layout and package parasitics dominate." },
      { title: "CTRL subsystem", text: "A separate board manages enable logic, negative-gate/drain sequencing, monitoring, and protection interfaces for the selected PA module." }
    ],
    methods: [
      { title: "Band-segmented design", text: "B1 covers 0.1–0.5 GHz, B2 0.5–1.5 GHz, B3 1.5–3.0 GHz, B4 3.0–6.0 GHz, and B5 6.0–10.0 GHz. This reduces the bandwidth demanded from each matching and combining network." },
      { title: "Power combining", text: "Amplitude and phase imbalance are treated as first-order design variables. The B4/B5 trees were evaluated statistically for line-length, dielectric, device, and layout variation." },
      { title: "Bias and protection", text: "The hardware concept enforces GaN-safe sequencing, current monitoring, reflected-power awareness, thermal sensing, and controlled enable behavior." },
      { title: "Thermal and mechanical integration", text: "An aluminium baseplate, controlled thermal interface, forced airflow, temperature sensing, and optional cold-plate compatibility are included in the system concept, with special attention to the high-density B5 module." }
    ],
    results: [
      "All five RF boards and the control board have recorded KiCad DRC status of zero errors and zero warnings.",
      "The B4 power tree reached approximately 0.418 dB P95 amplitude imbalance, 4.234° P95 phase imbalance, and 0.510 dB P95 insertion loss in the analytical tolerance campaign.",
      "The B5 tree reached approximately 0.452 dB, 4.457°, and 0.500 dB for the same P95 measures.",
      "Separate Gerber, drill, placement, board-source, documentation, and SHA-256 manifest packages were prepared for independent fabrication review."
    ],
    limitations: [
      "The 100 W-class value is a system target until calibrated large-signal measurements demonstrate output power, gain, PAE, stability, and harmonic behavior across every band.",
      "DRC completion establishes geometric consistency, not RF qualification.",
      "High-power testing requires rated loads, attenuators, couplers, cooling, safe bias sequencing, and RF exposure controls."
    ],
    tools: ["KiCad", "ADS", "GaN RF", "Impedance Matching", "Power Combining", "Bias Networks", "Thermal Design", "Gerber/DRC"],
    related: ["rfshield-lpf", "lpda-antenna", "vivaldi-antenna-balun"]
  },
  {
    order: 8,
    id: "PRJ-08",
    slug: "cem-computable-electromagnetic-medium",
    title: "CEM",
    subtitle: "Computable Electromagnetic Medium",
    category: "Physical Computing & RF",
    group: "dsp",
    period: "2026",
    status: "GNU Radio research",
    visual: "reservoir",
    github: null,
    summary: "A physical reservoir-computing study that treats multipath propagation as a high-dimensional dynamical medium with memory rather than only as a channel impairment.",
    metrics: [
      { value: "18.03", label: "Linear memory capacity" },
      { value: "12.40", label: "Effective state rank" },
      { value: "99.38%", label: "Temporal parity accuracy" },
      { value: "0.4313", label: "NARMA10 NRMSE" }
    ],
    mission: "CEM asks whether delay, phase, amplitude, and multipath diversity can perform useful computation before a conventional digital processor sees the data. Multiple receiver observations form a state vector; a nonlinear observation stage expands that state; and a trained linear readout solves memory and nonlinear benchmark tasks.",
    challenge: "The medium must provide memory without becoming redundant. Too little multipath gives insufficient temporal richness, while highly correlated observations reduce effective dimensionality. The design therefore measures rank, repeatability, recall, drift, and task performance together.",
    formula: "x[n] = φ([y₁[n], …, yM[n]]),     ŷ[n] = Wout x[n]",
    architecture: [
      { title: "Electromagnetic state formation", text: "A common input reaches several observation channels through different delays, phases, and amplitudes, producing a distributed physical state." },
      { title: "Nonlinear observation", text: "Measured or simulated channel outputs pass through a controlled nonlinear mapping to expose interactions that a purely linear readout can exploit." },
      { title: "Linear readout", text: "Only the output weights are trained. The propagation medium and observation layer supply memory and feature expansion." },
      { title: "Recalibration", text: "When the environment changes, the medium is not rebuilt; new readout weights are learned from the altered state basis." }
    ],
    methods: [
      { title: "State quality", text: "Effective rank and correlation analysis quantify whether receiver channels contribute independent information rather than duplicated measurements." },
      { title: "Memory benchmark", text: "Delayed-input reconstruction measures how much of the recent input history remains linearly accessible in the electromagnetic state." },
      { title: "Nonlinear benchmark", text: "NARMA10 and temporal parity tasks test whether the state contains useful nonlinear combinations of previous inputs, not only delay memory." },
      { title: "Environmental drift", text: "Propagation changes are applied and performance is recovered through readout retraining, demonstrating the distinction between a changing physical substrate and a reusable learning procedure." }
    ],
    results: [
      "The measured linear memory capacity was 18.03 with an effective state rank of 12.40.",
      "Temporal parity accuracy reached 99.38% in the validated configuration.",
      "NARMA10 performance reached an NRMSE of 0.4313.",
      "Recalibration recovered useful performance after environmental change, supporting the concept of a re-trainable electromagnetic computing substrate."
    ],
    limitations: [
      "Benchmark performance depends on the selected channel geometry, observation nonlinearity, training sequence, and drift model.",
      "The study demonstrates computational behavior; it does not imply that every multipath environment is automatically a useful reservoir.",
      "A deployable version requires synchronized multi-channel hardware, calibration, latency analysis, and measured energy/throughput comparison with digital alternatives."
    ],
    tools: ["GNU Radio", "Python", "Reservoir Computing", "Multipath Channels", "Linear Readout", "NARMA10", "Temporal Memory"],
    related: ["engram", "genesis-dsp", "entropy-vna"]
  },
  {
    order: 9,
    id: "PRJ-09",
    slug: "entropy-vna",
    title: "ENTROPY-VNA",
    subtitle: "Covariance-Based RF System Identification",
    category: "RF Measurement Science",
    group: "rf",
    period: "2026",
    status: "Research thesis",
    visual: "vna",
    github: null,
    summary: "A measurement concept that reconstructs delay, complex transfer behavior, and a general two-port S-matrix from the covariance transformation of programmed stochastic excitation.",
    metrics: [
      { value: "2-port", label: "General S-matrix" },
      { value: "Complex", label: "Transfer recovery" },
      { value: "Joint", label: "CFO estimation" },
      { value: "Stress-tested", label: "Model boundary" }
    ],
    mission: "ENTROPY-VNA questions the assumption that an RF system must always be excited by a deterministic waveform with known instantaneous phase. It instead programs the second-order structure of a random excitation and infers the device from how that covariance geometry changes.",
    challenge: "Covariance discards individual waveform realization, so phase and delay information must be encoded indirectly through cross-channel structure, cyclic shifts, controlled statistics, and calibration. Identifiability—not only numerical fitting—is the core problem.",
    formula: "Ry = H Rx Hᴴ + Rn",
    architecture: [
      { title: "Programmed randomness", text: "The excitation is stochastic at the sample level but has a deliberately designed covariance and cross-covariance structure." },
      { title: "RF device under test", text: "The unknown network transforms the excitation through its complex transfer function or two-port scattering operator." },
      { title: "Covariance acquisition", text: "Repeated observations estimate output and cross-channel covariance matrices rather than relying on one deterministic trace." },
      { title: "Inverse estimator", text: "Delay, transfer response, calibration terms, CFO, and S-parameters are jointly recovered under physical constraints." }
    ],
    methods: [
      { title: "Delay and phase encoding", text: "Cyclic and cross-channel covariance patterns make time displacement and complex rotation observable in matrix structure." },
      { title: "Two-port reconstruction", text: "Multiple stochastic excitation states are applied so the four complex S-parameters are not collapsed into an underdetermined single-output problem." },
      { title: "CFO as a state variable", text: "Carrier-frequency offset first appears as covariance corruption. Once placed inside the observation model, its structured phase progression becomes a jointly estimable calibration variable." },
      { title: "Robustness campaign", text: "The estimator is challenged with additive noise, calibration error, drift, nonlinearity, and frequency offset to separate structural identifiability from ideal-case curve fitting." }
    ],
    results: [
      "The study recovered propagation delay and a complex transfer function from programmed stochastic covariance.",
      "The formulation was extended from a scalar channel to a general two-port S-matrix.",
      "CFO was transformed from an uncontrolled error into a self-calibrating variable through joint estimation.",
      "Noise, calibration mismatch, drift, and nonlinearity experiments defined where covariance-based identification remains reliable."
    ],
    limitations: [
      "Covariance estimates require a sufficient observation length; short records increase matrix uncertainty.",
      "The excitation set must satisfy rank and identifiability conditions for the selected network model.",
      "Traceability against a calibrated commercial VNA and physical standards remains an essential experimental milestone."
    ],
    tools: ["MATLAB", "RF System Identification", "Covariance Estimation", "S-Parameters", "Stochastic Processes", "Calibration", "Two-Port Networks"],
    related: ["microwave-signal-loss-prediction", "cem-computable-electromagnetic-medium", "vanta"]
  },
  {
    order: 10,
    id: "PRJ-10",
    slug: "lpda-antenna",
    title: "LPDA Antenna",
    subtitle: "2.4–5.8 GHz Directional Twin-Boom Array",
    category: "Antenna Engineering",
    group: "antenna",
    period: "2026",
    status: "CST-validated design",
    visual: "lpda",
    github: "https://github.com/csondurr/wideband-lpda-antenna",
    summary: "A 20-element, air-dielectric, twin-boom log-periodic dipole array developed for wideband directional RF operation and pan-tilt integration.",
    metrics: [
      { value: "20", label: "Dipole elements" },
      { value: "2.4–5.8 GHz", label: "Target band" },
      { value: "9.40 dBi", label: "Gain at 5.8 GHz" },
      { value: "≈1.35–1.40", label: "VSWR at 5.8 GHz" }
    ],
    mission: "The LPDA provides a mechanically robust directional antenna whose active region migrates along the boom with frequency, enabling broad coverage without a separate narrowband radiator for each channel.",
    challenge: "Scaling element lengths alone is insufficient. Element spacing, boom impedance, feed reversal, conductor loss, support geometry, and the active-region transition must remain consistent across more than an octave while preserving a stable end-fire pattern.",
    formula: "Lₙ₊₁ = τLₙ,     Rₙ₊₁ = τRₙ,     σ = sₙ / (2Lₙ)",
    architecture: [
      { title: "Log-periodic geometry", text: "Twenty dipoles follow a constant geometric scale factor so a similar electrical structure repeats as frequency changes." },
      { title: "Twin-boom feed", text: "The two conductive booms provide balanced excitation and alternate phase connection between adjacent elements." },
      { title: "Air dielectric", text: "The structure minimizes dielectric loss and improves power handling compared with a fully printed long-feed arrangement." },
      { title: "Directional platform", text: "Mechanical integration anticipates field mounting and pan-tilt steering for controlled directional transmission or reception." }
    ],
    methods: [
      { title: "Frequency-domain simulation", text: "A tetrahedral adaptive HF solver evaluates S11, VSWR, realized gain, directivity, efficiency, current distribution, and far-field behavior over 2.0–6.5 GHz." },
      { title: "Realistic conductors", text: "Finite-conductivity aluminium and a physical-shadow model for the 50 Ω feed are included so matching is not credited to an ideal PEC-only structure." },
      { title: "Active-region verification", text: "Surface-current distributions at multiple frequencies confirm that the radiating region shifts from longer to shorter elements as expected." },
      { title: "Field-use constraints", text: "Boom rigidity, feed choke behavior, mounting effects, connector transition, and high-power clearances are treated as part of the antenna system." }
    ],
    results: [
      "At 2.4 GHz the model produced approximately −22 dB S11, 1.16 VSWR, and 8.661 dBi realized gain.",
      "At 5.8 GHz the model produced approximately −15.5 to −16 dB S11, 1.35–1.40 VSWR, and 9.398 dBi realized gain.",
      "The directional radiation pattern remained stable across the target band.",
      "Far-field monitors were evaluated at 2.4, 2.45, 5.2, 5.8, and 6.0 GHz."
    ],
    limitations: [
      "The reported performance is simulation-based and requires VNA, gain, pattern, and front-to-back measurements on fabricated hardware.",
      "Cable routing, boom support, pan-tilt structure, nearby equipment, and feed-current suppression can alter the measured pattern.",
      "High-power qualification requires connector, corona, heating, and duty-cycle testing."
    ],
    tools: ["CST Studio Suite", "LPDA", "HF Frequency Domain", "Adaptive Meshing", "Far-Field Analysis", "Antenna Mechanics"],
    related: ["vivaldi-antenna-balun", "100wpa", "engram"]
  },
  {
    order: 11,
    id: "PRJ-11",
    slug: "morpheus",
    title: "MORPHEUS",
    subtitle: "Programmable Electromagnetic Identity Rewriting",
    category: "Radar & Computational Electromagnetics",
    group: "rf",
    period: "2026",
    status: "Computational research",
    visual: "shell",
    github: "https://github.com/csondurr/MORPHEUS",
    summary: "A 64-cell active Huygens-shell research platform that computes amplitude-and-phase commands intended to transform the complex radar scattering response of a physical object into that of a selected virtual target.",
    metrics: [
      { value: "64", label: "Active controls" },
      { value: "48", label: "Complex channels" },
      { value: "32 + OFF", label: "Cell states" },
      { value: "95.67%", label: "Monte Carlo pass rate" }
    ],
    mission: "MORPHEUS extends electromagnetic memory into operator synthesis. Rather than only reducing radar cross section, the shell is commanded to reproduce the complex scattering signature of a smaller enclosure, a dielectric body, a dual-scatterer target, or another defined virtual identity.",
    challenge: "The desired response must match amplitude and phase across frequency, incidence angle, observation angle, and polarization while commands remain quantized, power-limited, mutually coupled, fault-tolerant, and physically placed on a closed surface.",
    formula: "G u ≈ (Sv − Sp) a",
    architecture: [
      { title: "Physical and virtual operators", text: "Sp represents the scattering of the physical target; Sv represents the selected virtual identity over the same channel basis." },
      { title: "Active Huygens shell", text: "A closed ellipsoidal surface carries 64 active cells distributed by a Fibonacci layout and oriented in local tangential frames." },
      { title: "MORPHEUS Compiler", text: "A constrained inverse solver converts the required field difference into amplitude-and-phase commands for the available cell-state alphabet." },
      { title: "Adaptive recompilation", text: "Calibration error, cell failure, frequency shift, geometry tolerance, and environmental drift trigger a new command solution rather than a fixed lookup response." }
    ],
    methods: [
      { title: "Operator formulation", text: "The physical target, virtual target, and shell are all represented in a common complex observation basis spanning HH, HV, VH, and VV polarization channels." },
      { title: "Controllability analysis", text: "Rank, effective rank, singular values, condition number, and controllable-energy fraction determine whether the chosen shell basis can synthesize the required response before command optimization begins." },
      { title: "Quantized command synthesis", text: "Continuous least-squares commands are regularized, constrained, mapped to 32 active states plus OFF, and re-evaluated after quantization." },
      { title: "Independent validation", text: "Holdout incidence, observation, frequency, polarization, material tolerance, geometry tolerance, temperature drift, panel deformation, cell faults, and Monte Carlo cases are evaluated separately from the command-fitting set." }
    ],
    results: [
      "The 48 × 64 control operator reached row rank 48 and effective rank 40, above the required 36.",
      "Quantized residuals were 0.1161 for the smaller enclosure, 0.0892 for the dielectric body, and 0.1556 for the dual-scatterer identity.",
      "Unseen-incidence and unseen-observation residuals were 0.1051 and 0.1001 respectively.",
      "A 600-run robustness campaign produced a 95.67% pass rate, with an approximate Wilson 95% interval of 93.7–97.0%.",
      "The worst reported full-polarization holdout residual was 0.5193, identifying polarization generalization as a demanding boundary."
    ],
    limitations: [
      "The current results are computational and do not constitute fabricated active-shell or radar-range validation.",
      "Power amplifier linearity, inter-cell coupling, timing coherence, thermal stability, calibration drift, and closed-loop sensing must be demonstrated on hardware.",
      "The transformation is defined only over the evaluated frequency-angle-polarization basis; behavior outside that basis is not guaranteed."
    ],
    tools: ["MATLAB R2025b", "CST Studio Suite", "Huygens Surfaces", "Inverse Problems", "SVD", "Radar Scattering", "Monte Carlo Analysis"],
    related: ["engram", "entropy-vna", "lpda-antenna"]
  },
  {
    order: 12,
    id: "PRJ-12",
    slug: "rf-filter-ai-synthesizer",
    title: "RF Filter AI Synthesizer",
    subtitle: "Magnitude-and-Phase CNN Regression",
    category: "RF + Artificial Intelligence",
    group: "data",
    period: "2026",
    status: "Simulation ML prototype",
    visual: "ai-filter",
    github: "https://github.com/csondurr/RF-AI-SYNTHESIZER",
    summary: "A dual-channel one-dimensional CNN that estimates an RF filter's center-frequency and bandwidth parameter directly from noisy magnitude and unwrapped-phase responses.",
    metrics: [
      { value: "2,500", label: "Synthetic responses" },
      { value: "1,001", label: "Frequency points" },
      { value: "2–11 GHz", label: "Observation window" },
      { value: "2", label: "Regression outputs" }
    ],
    mission: "The project replaces manual curve inspection with a learned inverse map from complete magnitude/phase behavior to two continuous filter parameters. It also provides an English/Turkish desktop interface for controlled testing and visualization.",
    challenge: "A model can appear accurate by exploiting the location of a magnitude peak while ignoring phase or learning simulation-specific artifacts. The dataset, architecture, normalization, and limitations are therefore documented explicitly.",
    formula: "Ω = (f − fc)/BW,     H(f) = 1/(1 + jΩ)⁵",
    architecture: [
      { title: "Synthetic RF generator", text: "Random center frequency and bandwidth parameters generate a complex fifth-order response over 1,001 points from 2 to 11 GHz." },
      { title: "Dual-channel tensor", text: "Magnitude in dB and unwrapped phase in radians are stored as two channels with independently applied Gaussian noise." },
      { title: "1D convolutional regressor", text: "Three convolution blocks learn local and progressively wider spectral features before a fully connected two-output regression head." },
      { title: "Bilingual application", text: "The user defines a test response, adjusts noise, runs inference, and compares true/predicted parameters with magnitude and phase plots." }
    ],
    methods: [
      { title: "Dataset design", text: "The center-frequency range is 4.5–8.5 GHz and the bandwidth scale is 0.1–2.0 GHz. Two thousand samples are used approximately for training and five hundred for holdout evaluation." },
      { title: "Noise injection", text: "Magnitude receives up to 0.3 dB Gaussian noise and phase up to 0.02 rad. This forces the network to use distributed curve structure rather than exact noiseless points." },
      { title: "Network topology", text: "The model uses 32, 64, and 128 convolution filters with frequency-axis kernels of 21, 11, and 5 samples, plus batch normalization, leaky ReLU, and max pooling." },
      { title: "Target normalization", text: "Both physical outputs are mapped to [0,1] for training and returned to GHz after inference, keeping gradient scales comparable." }
    ],
    results: [
      "The platform demonstrates end-to-end generation, training, model persistence, interactive inference, and bilingual visualization.",
      "The accompanying study cites expected normalized RMSE around 0.01–0.02, corresponding approximately to 40–80 MHz center-frequency error and 19–38 MHz bandwidth-parameter error.",
      "Those figures are presented as expectations rather than fixed-seed repository benchmarks; the page avoids treating them as certified measured performance.",
      "Both magnitude and phase are retained as model inputs, allowing future transfer toward measured S-parameter datasets."
    ],
    limitations: [
      "The training data uses one synthetic repeated-pole model and does not span arbitrary measured filter families.",
      "The learned BW output is the model scale parameter, not automatically the conventional full 3 dB bandwidth.",
      "Measured VNA transfer requires calibration, domain adaptation, fixed-seed benchmarking, and uncertainty reporting."
    ],
    tools: ["MATLAB", "Deep Learning Toolbox", "1D CNN", "RF Filters", "Magnitude/Phase", "Synthetic Data", "Regression"],
    related: ["csrr-microwave-dielectric-sensor", "rfshield-lpf", "microwave-signal-loss-prediction"]
  },
  {
    order: 13,
    id: "PRJ-13",
    slug: "rfshield-lpf",
    title: "RFShield LPF",
    subtitle: "108–500 MHz Seventh-Order Low-Pass Filter",
    category: "RF PCB Design",
    group: "rf",
    period: "2026",
    status: "Engineering prototype",
    visual: "lpf",
    github: "https://github.com/csondurr/RFShield-LPF",
    summary: "A 50 Ω, seventh-order Chebyshev-style low-pass network developed through component optimization, PCB-aware parasitic modeling, Monte Carlo tolerance analysis, controlled-impedance layout, and manufacturing-output preparation.",
    metrics: [
      { value: "108–500 MHz", label: "Intended passband" },
      { value: "0.408 dB", label: "Predicted worst IL" },
      { value: "30.837 dB", label: "Attenuation at 1 GHz" },
      { value: "0 / 0", label: "REV_C DRC / unrouted" }
    ],
    mission: "RFShield LPF preserves wanted VHF/UHF signals while suppressing higher-frequency content and harmonics. The design connects ideal filter synthesis to the non-ideal behavior of real parts, microstrip sections, connector launches, via fences, and ground return paths.",
    challenge: "At the upper passband, the inductors, capacitors, pads, vias, transmission lines, and SMA transitions are no longer ideal lumped elements. Small parasitics can move the response or degrade return loss, so the PCB must be part of the electrical model.",
    formula: "Lk = gkZ₀/ωc,     Ck = gk/(Z₀ωc)",
    architecture: [
      { title: "Symmetric ladder", text: "The signal path uses four series inductors and three shunt capacitors in a seventh-order L–C ladder between 50 Ω SMA interfaces." },
      { title: "PCB-aware model", text: "Component ESR/ESL, finite Q, microstrip delay/loss, pads, and interconnect sections are cascaded through ABCD matrices." },
      { title: "Controlled-impedance PCB", text: "A two-layer FR-4 stack with 1.60 mm finished thickness, 35 µm copper, 50 Ω launches, short shunt returns, and a ground via fence forms the layout baseline." },
      { title: "Tolerance verification", text: "Component variation is sampled and the passband/stopband gates are checked statistically before fabrication output is accepted." }
    ],
    methods: [
      { title: "Component selection", text: "The final network uses 8.2 nH outer inductors, 15 nH inner inductors, and three 4.3 pF C0G/NP0 shunt capacitors selected for high-Q RF behavior." },
      { title: "Design gates", text: "Analytical acceptance requires no more than 1 dB passband loss, at least 12 dB passband return loss, at least 25 dB attenuation at 1 GHz, and a Monte Carlo pass rate of at least 95%." },
      { title: "Ground integrity", text: "Shunt-capacitor returns are minimized, SMA launches reference the same continuous plane, and top/bottom ground structures are joined by a corrected via-fence geometry." },
      { title: "Manufacturing review", text: "KiCad source, stack-up assumptions, placement, DRC, traceability reports, and Gerber outputs are documented so a board house and RF reviewer can challenge the design assumptions." }
    ],
    results: [
      "PCB-aware analysis predicted 0.408 dB worst-case insertion loss and 23.370 dB worst-case return loss across 108–500 MHz.",
      "Predicted attenuation at 1 GHz was 30.837 dB and passband ripple was 0.242 dB.",
      "The corrected REV_C geometry reached zero DRC violations and zero unconnected items.",
      "The published values are analytical/model results; no measured VNA claim is presented as completed hardware evidence."
    ],
    limitations: [
      "A fabricated board must be measured for S11, S21, group delay, temperature drift, and unit-to-unit variation.",
      "FR-4 dielectric variation and connector-launch geometry can materially alter response near 500 MHz and above.",
      "Power handling, harmonic compliance, and EMC behavior require application-specific validation."
    ],
    tools: ["KiCad 9", "Python", "ABCD Matrices", "Monte Carlo Analysis", "Chebyshev Filters", "Microstrip", "Gerber/DRC"],
    related: ["100wpa", "rf-filter-ai-synthesizer", "csrr-microwave-dielectric-sensor"]
  },
  {
    order: 14,
    id: "PRJ-14",
    slug: "spectra-stm32",
    title: "SPECTRA-STM32",
    subtitle: "Adaptive Electromagnetic Environment Monitor",
    category: "Embedded RF Intelligence",
    group: "embedded",
    period: "2026",
    status: "Software-build verified",
    visual: "embedded",
    github: "https://github.com/csondurr/Spectra-STM32",
    summary: "An STM32H743 embedded platform that learns normal multiband RF behavior, detects narrowband, broadband, and temporal anomalies, and reports confidence plus explainable reason codes.",
    metrics: [
      { value: "STM32H743", label: "Target MCU" },
      { value: "400 MHz", label: "Clock baseline" },
      { value: "10,904 B", label: "Flash image" },
      { value: "29,728 B", label: "RAM image" }
    ],
    mission: "SPECTRA-STM32 is designed as a passive, explainable RF-environment monitor. Rather than applying one fixed threshold everywhere, it builds per-band statistical memory and distinguishes abnormal power, occupancy, noise-floor, and temporal behavior from the learned baseline.",
    challenge: "An anomaly detector must separate a true RF change from sensor saturation, insufficient learning, invalid channels, storage faults, clock faults, and ordinary environmental drift. Confidence and health state therefore accompany every decision.",
    formula: "A = clip(Σ wi·ei, 0, 100),     Ti = μi + kσi + margin",
    architecture: [
      { title: "Four-band acquisition", text: "External filter/detector channels feed protected ADC inputs. Firmware filters and calibrates each band before feature extraction." },
      { title: "Environment memory", text: "Mean, variance, noise floor, occupancy, and temporal behavior are learned in explicit Learning, Ready, and Frozen states." },
      { title: "Explainable anomaly engine", text: "Power excess, temporal step, occupancy, noise-floor rise, narrowband dominance, and broadband rise contribute evidence and reason masks." },
      { title: "Mission services", text: "TFT pages, RTC timestamps, microSD records, UART telemetry, watchdog, reset-cause tracking, CRC checks, and fault management support field operation." }
    ],
    methods: [
      { title: "Adaptive thresholds", text: "Each band uses a baseline-relative threshold with a sigma multiplier and minimum dB margin. Default engineering values include k=4, 6 dB minimum margin, 8 dB temporal-step threshold, and 0.70 occupancy threshold." },
      { title: "Classification", text: "Evidence patterns are mapped to None, Narrowband, Broadband, Temporal, Mixed, or Invalid classes. Classification is kept separate from the raw anomaly score." },
      { title: "Confidence model", text: "Confidence increases with valid channels, baseline maturity, agreeing evidence, and healthy storage/timing; it decreases during learning, saturation, reset, missed deadlines, or subsystem faults." },
      { title: "Embedded verification", text: "The source tree, build references, MCU target, application integration, compiler outputs, file manifests, fault-oriented tests, and ARM ELF header were audited as one package." }
    ],
    results: [
      "The application builds for STM32H743ZIT6 and generates valid ELF, HEX, and BIN artifacts.",
      "The compiled baseline uses 10,904 bytes of Flash and 29,728 bytes of RAM before final hardware drivers and production assets.",
      "Source/binary consistency and the software build passed the repository audit.",
      "Performance targets are at least 100 Hz measurement processing, at least 10 Hz display refresh, and less than 500 ms sustained-anomaly reporting latency."
    ],
    limitations: [
      "Physical RF calibration, detector dynamic range, filter selectivity, hardware timing, TFT, microSD, RTC, UART/USB, watchdog, EMC, and thermal behavior have not yet been demonstrated on the complete prototype.",
      "The system is a passive monitor; it does not transmit, jam, decode message content, guarantee emitter identity, or claim precise geolocation.",
      "Final thresholds and confidence calibration require recorded field data and controlled RF injection tests."
    ],
    tools: ["STM32H743", "STM32CubeIDE", "C/C++", "CMSIS", "ADC", "FATFS", "TFT", "Embedded Anomaly Detection"],
    related: ["gps-receiver-rtl-sdr", "vanta", "luxmeter"]
  },
  {
    order: 15,
    id: "PRJ-15",
    slug: "solar-power-generation",
    title: "Solar Power Generation",
    subtitle: "Photovoltaic Energy Conversion Study",
    category: "Energy Systems",
    group: "energy",
    period: "University project",
    status: "Engineering study",
    visual: "solar",
    github: null,
    summary: "An electrical-engineering study of the path from photovoltaic generation to a usable DC electrical output, including source behavior, conversion, regulation, protection, and PCB-level power-flow considerations.",
    metrics: [
      { value: "PV", label: "Primary source" },
      { value: "DC", label: "Conversion domain" },
      { value: "MPPT", label: "Operating principle" },
      { value: "PCB", label: "Implementation focus" }
    ],
    mission: "The project frames a solar panel as a nonlinear electrical source rather than an ideal battery. The engineering objective is to extract useful power across changing irradiance and temperature while protecting the source, converter, storage path, and load.",
    challenge: "A photovoltaic module has one maximum-power point that moves continuously. A fixed electrical load rarely keeps the panel at that point, and poorly designed conversion can waste energy or destabilize the operating point.",
    formula: "Ppv = Vpv·Ipv,     η = Pout/Pin",
    architecture: [
      { title: "PV source", text: "The panel I–V curve changes with irradiance and cell temperature, defining the available voltage, current, and maximum-power point." },
      { title: "Sensing", text: "Voltage and current measurements provide the information needed to estimate instantaneous input power and enforce safe operating limits." },
      { title: "DC conversion", text: "A controlled converter changes the electrical load reflected to the panel while regulating the downstream DC bus." },
      { title: "Protection and output", text: "Reverse-current, overvoltage, overcurrent, temperature, connector, grounding, and energy-storage interfaces complete the power path." }
    ],
    methods: [
      { title: "Operating-point analysis", text: "The panel is evaluated over irradiance and temperature changes to show why open-circuit voltage and short-circuit current alone do not define usable energy." },
      { title: "Maximum-power tracking", text: "The controller perturbs duty cycle or uses an equivalent search rule to move the operating point toward the peak of the P–V curve without destabilizing the converter." },
      { title: "Power-stage design", text: "Switch, diode or synchronous device, inductor, capacitor, current path, copper width, switching frequency, ripple, and thermal loss are treated as one converter problem." },
      { title: "PCB integrity", text: "High-current loops are kept short, sensing returns are separated from switching currents, and protection devices are placed at the interfaces they protect." }
    ],
    results: [
      "The study established the complete functional chain from photovoltaic source behavior to regulated electrical output.",
      "The design work emphasized power balance, conversion efficiency, measurement, and protection instead of treating the panel as a fixed-voltage source.",
      "PCB layout considerations were incorporated into the electrical architecture."
    ],
    limitations: [
      "No public repository or certified outdoor energy-yield dataset is attached to this project.",
      "Final efficiency, thermal rise, MPPT accuracy, and lifetime require a defined panel, converter, storage element, load profile, and measured environmental campaign.",
      "Grid-connected operation would require isolation, protection, anti-islanding, and regulatory compliance beyond this project scope."
    ],
    tools: ["Photovoltaics", "DC–DC Conversion", "MPPT", "PCB Design", "Power Measurement", "Protection", "Energy Systems"],
    related: ["luxmeter", "spectra-stm32", "100wpa"]
  },
  {
    order: 16,
    id: "PRJ-16",
    slug: "vanta",
    title: "VANTA",
    subtitle: "Virtual Aperture from Nonlinear Transfer Artifacts",
    category: "Experimental RF & SDR",
    group: "dsp",
    period: "2026",
    status: "Hardware-measured research",
    visual: "nonlinear",
    github: null,
    summary: "An RTL-SDR Blog V4 measurement study that treats receiver compression, intermodulation, and gain-dependent spectral redistribution as structured observations capable of carrying additional information.",
    metrics: [
      { value: "RTL-SDR V4", label: "Measured hardware" },
      { value: "2.048 MSps", label: "FM capture rate" },
      { value: "65,536", label: "Two-tone FFT record" },
      { value: "0–49.6 dB", label: "Gain-state sweep" }
    ],
    mission: "VANTA reverses the usual receiver-design question. Instead of asking only how to remove nonlinear artifacts, it asks whether those artifacts form repeatable transfer signatures that reveal input level, receiver state, or spectral context.",
    challenge: "Nonlinearity is useful only if it is repeatable and separable from drift, quantization, AGC behavior, DC offset, local-oscillator error, and ordinary noise. The project therefore begins with controlled hardware characterization before proposing an information model.",
    formula: "y = a₁x + a₃|x|²x + a₅|x|⁴x + …",
    architecture: [
      { title: "Controlled RF input", text: "Two-tone and broadcast-FM scenarios provide narrowband and wideband excitation with known acquisition settings." },
      { title: "Receiver state sweep", text: "Tuner gain, center frequency, and input condition are varied while sample rate, record length, and analysis windows remain controlled." },
      { title: "Artifact extraction", text: "Fundamentals, harmonics, IM products, compression behavior, noise floor, and redistributed spectral energy form the nonlinear feature vector." },
      { title: "Virtual-aperture interpretation", text: "Different gain/nonlinear states are treated as additional observation channels generated by one physical receiver front end." }
    ],
    methods: [
      { title: "Two-tone characterization", text: "At 1.024 MSps with 65,536 samples, tones at 125 kHz and 200 kHz relative offset expose third-order intermodulation products and compression onset." },
      { title: "Gain-dependent capture", text: "FM-band captures at 2.048 MSps and 32,768-sample frames are repeated across tuner-gain states from 0 to 49.6 dB to test repeatability." },
      { title: "LO-shift control", text: "Center frequencies around 100 MHz are shifted to separate true RF structure from receiver DC/zero-IF artifacts." },
      { title: "Feature consistency", text: "Amplitude error, spectral ratios, artifact location, and repeated-capture agreement determine whether a nonlinear signature is usable as an observation rather than random distortion." }
    ],
    results: [
      "Real RTL-SDR Blog V4 measurements exposed receiver compression and third-order intermodulation behavior.",
      "The controlled two-tone layer achieved approximately 8×10⁻⁵% relative amplitude error in the reference numerical check.",
      "Gain-dependent FM captures documented systematic changes in spectral structure across the available tuner states.",
      "The study established an experimental path for using receiver imperfections as additional measurement dimensions while retaining conventional linear data as the reference channel."
    ],
    limitations: [
      "Results currently apply to the tested RTL-SDR Blog V4 unit, gain table, sample rates, and input scenarios.",
      "Useful nonlinear information must not be confused with calibrated absolute power or frequency response.",
      "Future work requires multi-device repeatability, temperature drift, input-level calibration, anti-alias control, and independent blind-scene tests."
    ],
    tools: ["RTL-SDR Blog V4", "MATLAB", "Nonlinear RF", "Intermodulation", "Spectrum Analysis", "IQ Capture", "Experimental Measurement"],
    related: ["genesis-dsp", "entropy-vna", "gps-receiver-rtl-sdr"]
  },
  {
    order: 17,
    id: "PRJ-17",
    slug: "vivaldi-antenna-balun",
    title: "Vivaldi Antenna–Balun",
    subtitle: "2–6 GHz Balanced Tapered-Slot Front End",
    category: "Antenna Engineering",
    group: "antenna",
    period: "2026",
    status: "CST + fabrication data",
    visual: "vivaldi",
    github: "https://github.com/csondurr/wideband-vivaldi-antenna-balun",
    summary: "A balanced 2–6 GHz tapered-slot Vivaldi antenna, dedicated 50 Ω single-ended to 100 Ω differential balun, and two-antenna phase-interferometry configuration developed as one broadband RF front end.",
    metrics: [
      { value: "2–6 GHz", label: "Design band" },
      { value: "155 × 215 mm", label: "Antenna size" },
      { value: "8.79 dBi", label: "Directivity at 4 GHz" },
      { value: "220 mm", label: "Interferometer spacing" }
    ],
    mission: "The project couples the antenna and feed transition as one system. The antenna requires a balanced differential drive, so the balun is not treated as an accessory; it is part of the RF architecture that determines matching, common-mode behavior, and phase accuracy.",
    challenge: "Broadband end-fire radiation must be preserved while transforming a conventional 50 Ω single-ended chain into a nominal 100 Ω differential feed. For direction finding, the two complete channels must also maintain calibrated amplitude and phase symmetry.",
    formula: "Δφ = (2πd/λ) sinθ",
    architecture: [
      { title: "Tapered-slot radiator", text: "A balanced Vivaldi aperture expands from the feed region to a 122 mm opening on a 155 × 215 mm RO4350B-like substrate." },
      { title: "Wideband balun", text: "The transition accepts a 50 Ω single-ended input and produces a balanced pair for the antenna's nominal 100 Ω differential feed." },
      { title: "Material-realistic model", text: "Finite-conductivity copper, dielectric loss, open boundaries, feed-gap tolerance, and permittivity tolerance are included." },
      { title: "Interferometer pair", text: "Two identical antennas are separated by 220 mm and evaluated for matching and coupling before phase-based angle estimation." }
    ],
    methods: [
      { title: "Antenna optimization", text: "Taper profile, cavity radii, feed position, 0.50 mm gap, aperture width, and board size are tuned to keep S11 below −10 dB across 2–6 GHz." },
      { title: "Boundary and impedance studies", text: "Open-boundary distances of 0.35, 0.50, and 0.80 wavelength and port references of 50, 75, and 100 Ω test model sensitivity." },
      { title: "Tolerance campaign", text: "Feed-gap variation of ±0.10 mm and substrate-permittivity variation of ±0.05 are evaluated with lossy and PEC comparisons." },
      { title: "Phase-interferometry path", text: "Low mutual coupling, equal electrical paths, balun symmetry, and cable/receiver calibration form the prerequisite chain for angle-of-arrival estimation." }
    ],
    results: [
      "The lossy antenna model remained below the −10 dB S11 criterion across the complete 2–6 GHz band, with approximately −11.4 to −16.6 dB values.",
      "Simulated directivity was 7.167 dBi at 2 GHz, 8.790 dBi at 4 GHz, and 8.142 dBi at 6 GHz.",
      "Total efficiency was approximately −0.488 dB, −0.433 dB, and −0.471 dB at 2, 4, and 6 GHz respectively.",
      "The two-antenna model produced approximately −58 to −80 dB S21 coupling while both ports retained the target matching criterion.",
      "CST models and Gerber packages are available for both the antenna and the balun."
    ],
    limitations: [
      "The numerical model requires fabricated antenna/balun VNA measurement, gain/pattern testing, and common-mode characterization.",
      "Phase-based direction finding requires calibration of cables, baluns, connectors, receiver channels, and mounting structure as one end-to-end system.",
      "The very low simulated coupling must be confirmed in the actual mechanical environment."
    ],
    tools: ["CST Studio Suite", "Vivaldi Antenna", "Wideband Balun", "RO4350B", "S-Parameters", "Phase Interferometry", "Gerber"],
    related: ["lpda-antenna", "100wpa", "gps-receiver-rtl-sdr"]
  },
  {
    "order": 18,
    "id": "PRJ-18",
    "slug": "passbridge",
    "title": "PASSBRIDGE",
    "subtitle": "Passive Microwave Reflector for Non-Line-of-Sight Communication",
    "category": "Passive RF Links & Multiphysics",
    "group": "rf",
    "period": "October 2026",
    "status": "Numerical feasibility study",
    "visual": "aperture",
    "github": "https://github.com/csondurr/PASSBRIDGE",
    "summary": "A 5.5 GHz passive microwave reflector study coupling COMSOL wind deformation, CST scattering, bistatic RF link budgets and MATLAB QPSK-OFDM simulation for an obstructed radio path.",
    "metrics": [
      {
        "value": "5.5 GHz",
        "label": "Design frequency"
      },
      {
        "value": "75",
        "label": "CST wind/pointing cases"
      },
      {
        "value": "−75.90 dBm",
        "label": "Worst modeled Rx power"
      },
      {
        "value": "26 Mbit/s",
        "label": "Modeled OFDM rate"
      }
    ],
    "mission": "PASSBRIDGE evaluates a powerless approximately 2 × 2 m galvanized-steel microwave reflector for redirecting a 5.5 GHz link around an assumed obstruction. Two unobstructed 500 m reflector-facing segments form a nominal 90° change of path. The project links COMSOL structural displacements, CST SBR scattered fields, bistatic RCS and link budgets, and MATLAB baseband trials. It is a conditional numerical feasibility study, not a deployed communications system.",
    "challenge": "Reflecting sufficient energy into a distant receiver requires control over aperture orientation, polarization, conductivity and wind-induced shape. The analysis must use scattering at the actual receiving direction, not the strongest angular peak. Structural mesh sensitivity and simplified channel assumptions also prevent interpreting conditional results as certified real-world reliability.",
    "formula": "Pᵣ = EIRP · Gᵣ · λ₀² · σᵦ / [(4π)³ R₁² R₂² Lₑₓₜ]",
    "architecture": [
      {
        "title": "Two-segment path",
        "text": "A powered transmitter illuminates a passive metal sheet and a powered receiver captures the scattered microwave energy. The two segments are each assumed 500 m and direct LoS is assumed blocked."
      },
      {
        "title": "Metal reflector and support",
        "text": "Two 999 × 2000 mm DX51D+Z275 steel sheets, a 2 mm seam, nominal zinc skins and hollow-section support members form the 2 × 2 m reference aperture."
      },
      {
        "title": "Coupled mechanical/EM model",
        "text": "COMSOL models static wind cases at 15, 25 and 35 m/s; Python maps displacement exports to finite-thickness coated surfaces for CST 2025 SBR scattering."
      },
      {
        "title": "Link and communications postprocessing",
        "text": "Complex TE/TM native scattered fields at a fixed receiver direction yield bistatic RCS, predicted received power and SNR; MATLAB simulates uncoded QPSK-OFDM over flat AWGN."
      }
    ],
    "methods": [
      {
        "title": "Wind-driven surface model",
        "text": "Apply 248.0625, 689.0625 and 1350.5625 Pa simplified uniform pressures; preserve FEM displacement and mesh-quality evidence."
      },
      {
        "title": "Geometry reconstruction",
        "text": "Interpolate front-surface FEM displacements using eight inverse-distance weighted neighbors and reconstruct steel and zinc finite-thickness geometry."
      },
      {
        "title": "SBR pointing campaign",
        "text": "Test five angular offsets on each axis from −0.2° to +0.2° under three wind scenarios, recording 75 conditions and 150 polarization-resolved TE/TM fields."
      },
      {
        "title": "RF and packet models",
        "text": "Compute bistatic RCS at θ = 45°, φ = 0°, propagate a 500 m + 500 m budget and drive a 20 MHz uncoded 64-point QPSK-OFDM AWGN experiment."
      }
    ],
    "results": [
      "75 CST SBR geometry/pointing cases produced 150 traceable complex TE/TM field exports at 5.5 GHz.",
      "The worst modeled condition (35 m/s wind, TM, −0.2° X/−0.2° Y) predicted −75.9011 dBm received power and 18.0886 dB SNR.",
      "The modeled worst case exceeded the project’s −77 dBm screening threshold by approximately 1.10 dB under explicitly assumed link parameters.",
      "The 35 m/s COMSOL mesh-4 model reported a peak displacement of 0.8332 mm and von Mises stress of 52.92 MPa, but structural mesh convergence was not attained.",
      "Twelve reflected-path 200-packet AWGN OFDM trials recorded zero observed bit or packet errors; the 26 Mbit/s figure is a modeled uncoded configuration rate, not a field measurement."
    ],
    "limitations": [
      "Numerical results only: no manufactured reflector, outdoor measurements, calibrated RCS or certified communication-link deployment.",
      "FEM outcomes are mesh-sensitive and contain low-quality elements; wind-loading conclusions are not structurally certified.",
      "Steel/zinc material values, static pressure conditions, support stiffness, terminal geometry and obstruction are model assumptions.",
      "The CST SBR result lacks an independent full-wave benchmark; receiver-direction RCS is valid only for the documented geometry and normalization.",
      "Flat AWGN OFDM excludes realistic multipath, synchronization, coding, medium access and interference; finite zero-error observations cannot certify network reliability."
    ],
    "tools": [
      "CST Studio Suite 2025",
      "COMSOL Multiphysics 6.4",
      "MATLAB R2025b",
      "Python",
      "Bistatic RCS",
      "SBR",
      "FEM–RF Coupling",
      "QPSK-OFDM"
    ],
    "related": [
      "vivaldi-antenna-balun",
      "microwave-signal-loss-prediction",
      "lpda-antenna"
    ]
  },
  {
  "order": 19,
  "id": "PRJ-19",
  "slug": "half-wave-dipole-antenna",
  "title": "Half-Wave Dipole Antenna",
  "subtitle": "Broadband 900 MHz Tubular Dipole",
  "category": "Antenna Engineering",
  "group": "antenna",
  "period": "November 2026",
  "status": "Full-wave simulation study",
  "visual": "aperture",
  "github": "https://github.com/csondurr/Half-Wave-Dipol-Antenna",
  "report": "/assets/research/Half_Wave_Dipole_Report.pdf",
  "research": "/thesis-researches/half-wave-dipole-antenna/",
  "summary": "A center-fed, linearly polarized 900 MHz dipole with finite-conductivity copper radiators, coaxial feed and sleeve structure, achieving a simulated 218 MHz impedance bandwidth and 98.15% radiation efficiency at 900 MHz.",
  "metrics": [
    {
      "value": "817.2–1035.2 MHz",
      "label": "−10 dB simulated band"
    },
    {
      "value": "218 MHz",
      "label": "Impedance bandwidth"
    },
    {
      "value": "98.15%",
      "label": "Radiation efficiency at 900 MHz"
    },
    {
      "value": "1.894 dBi",
      "label": "Realized gain at 900 MHz"
    }
  ],
  "mission": "Develop and document a broadband half-wave dipole for RF laboratory research, antenna characterization, SDR reception and frequency-appropriate UHF communication experiments. The project combines full-wave electromagnetic modeling, mechanical CAD and a technical fabrication report.",
  "challenge": "Preserve the characteristic dipole radiation pattern and high efficiency while maintaining a continuous impedance match across the nominal 850–950 MHz evaluation band. Finite conductor dimensions, feed asymmetry and the cable environment distinguish the modeled assembly from an ideal thin-wire dipole.",
  "formula": "Γ = (Zᵢₙ − Z₀)/(Zᵢₙ + Z₀),  Z₀ = 50 Ω",
  "architecture": [
    {
      "title": "Radiating structure",
      "text": "Two collinear copper tubular radiators form the center-fed, linearly polarized dipole."
    },
    {
      "title": "Feed assembly",
      "text": "The electromagnetic model includes a 50 Ω coaxial line and a conductive sleeve structure."
    },
    {
      "title": "Full-wave analysis",
      "text": "Finite-conductivity metals and nominal dielectric properties are included in the electromagnetic model."
    },
    {
      "title": "Mechanical documentation",
      "text": "The repository contains the native mechanical CAD model, electromagnetic project and technical report."
    }
  ],
  "methods": [
    {
      "title": "Analytical reference",
      "text": "Use the ideal half-wave dipole as the reference for the radiation pattern, polarization and theoretical directivity."
    },
    {
      "title": "Electromagnetic characterization",
      "text": "Evaluate impedance matching across the documented frequency sweep and characterize radiation at the nominal design frequency."
    },
    {
      "title": "Mechanical representation",
      "text": "Document the modeled assembly and fabrication methodology in the project archive."
    },
    {
      "title": "Applications",
      "text": "Potential applications include RF laboratory education, VNA characterization, SDR reception and frequency-appropriate UHF communication research."
    }
  ],
  "results": [
    "The simulated −10 dB impedance interval is 817.2–1035.2 MHz, corresponding to 218 MHz and approximately 23.54% fractional bandwidth.",
    "The minimum S11 is −14.71 dB at 900.8 MHz; minimum VSWR is approximately 1.45.",
    "At 900 MHz, simulated directivity is 2.124 dBi, radiation efficiency is 98.15%, and total efficiency is 94.83%.",
    "The realized gain calculated from directivity and total efficiency is 1.894 dBi at 900 MHz."
  ],
  "limitations": [
    "Performance figures are numerical simulation results, not physical measurements.",
    "The cable construction, support and connector effects require verification on the assembled prototype; common-mode suppression has not been independently quantified.",
    "Radiation performance is documented at 900 MHz; impedance bandwidth alone does not establish radiation bandwidth."
  ],
  "tools": [
    "CST Studio Suite",
    "Siemens NX",
    "Computational Electromagnetics",
    "S-Parameters",
    "Antenna Theory",
    "Mechanical CAD"
  ],
    "related": [
      "lpda-antenna",
      "vivaldi-antenna-balun",
      "entropy-vna"
    ]
  },
  {
    "order": 20,
    "id": "PRJ-20",
    "slug": "vhf-uhf-15w-pa",
    "title": "VHF-UHF-15W-PA",
    "subtitle": "70–540 MHz Dual-Band 15 W-Class RF Power Amplifier",
    "category": "RF Power Electronics",
    "group": "rf",
    "period": "December 2026",
    "status": "Fabrication release",
    "visual": "pa",
    "github": "https://github.com/csondurr/VHF-UHF-15W-PA",
    "summary": "A cost-optimized, 3-stage, dual-band wideband RF power amplifier covering 70–540 MHz at 10–13 W CW directly from low-level SDR drives (0 to +5 dBm), combining a broadband 70–240 MHz stage and a 100% ferrite-free 240–540 MHz stage on a 2-layer 0.8 mm FR-4 PCB.",
    "metrics": [
      { "value": "70–540 MHz", "label": "Continuous coverage" },
      { "value": "10.2–13.0 W", "label": "ADS verified CW output" },
      { "value": "K ≥ 11.16", "label": "Unconditional stability" },
      { "value": "0 / 0", "label": "ERC & DRC errors / warnings" }
    ],
    "mission": "Deliver a practical, SDR-ready 10–15 W wideband VHF/UHF power amplifier on the lowest-cost 2-layer PCB stackup without sacrificing unconditional stability, thermal headroom, or harmonic discipline across nearly three octaves of operation.",
    "challenge": "Forcing a single low-voltage (12.5 V) RF MOSFET and binocular ferrite transformer across 70–540 MHz violates Bode-Fano matching limits, introduces severe leakage-inductance drain voltage spikes above 150 MHz, and degrades crossover performance under passive diplexer load-pull.",
    "formula": "PAE = (Pout − Pin) / PDC × 100%,   K > 1 and |Δ| < 1",
    "architecture": [
      { "title": "Integrated 2-stage SDR driver", "text": "Elevates 0 to +5 dBm low-level SDR or generator inputs through a +5 V wideband pre-driver, interstage stabilization pad, and +7.2 V 1 W driver stage with <= -23 dB input return loss." },
      { "title": "Band 1 (70–240 MHz)", "text": "Broadband transformer-coupled Class AB final stage incorporating resistive-inductive gain flattening and drain-to-gate negative feedback for flat gain and unconditional stability." },
      { "title": "Band 2 (240–540 MHz, Ferrite-Free)", "text": "100% ferrite-free multi-section air-core reactive output network eliminating core heating while achieving -37 to -94 dBc intrinsic 2nd and 3rd harmonic suppression." },
      { "title": "Cold-switching, protection & fail-safe bias", "text": "Cold-switched RF relays interlock band selection to PTT=OFF; cascaded DC regulation, reverse-polarity P-MOSFET, TVS surge suppression, EMI Pi-filtering, Gate-to-GND fail-safe pull-downs, and heatsink-mounted thermal tracking protect the hardware." }
    ],
    "methods": [
      { "title": "Dual-band architecture trade-off", "text": "Compared passive 5th-order Butterworth LC diplexer combining against cold-switched RF relays in nonlinear Harmonic Balance; relays eliminated 240 MHz crossover load-pull and peak drain voltage overshoot." },
      { "title": "Nonlinear ADS 2025 verification", "text": "Validated the complete 3-stage cascade using finite-Q passives, realistic transformer coupling, S-parameter sweeps (70–540 MHz), and 5th-order Harmonic Balance across six spot frequencies (70, 144, 240, 350, 433, 520 MHz)." },
      { "title": "Independent Red-Team PDR/CDR reviews", "text": "Adversarial reviews enforced drain voltage/current SOA margins, C0G/NP0 RF-path capacitors, cascaded LDO thermal derating, cold-switching interlocks, and fail-safe bias pull-downs prior to layout sign-off." },
      { "title": "2-layer 0.8 mm FR-4 RF layout", "text": "Engineered a 145 × 90 mm, 2-layer 0.8 mm FR-4 (2 oz Cu) board with 1.48 mm controlled 50 Ω microstrip lines, 45° mitered bends, strict RF/DC zoning, >99% unbroken bottom GND plane, and 291 λ/20 stitching vias." }
    ],
    "results": [
      "Full 3-stage cascade achieved 41.8–46.6 dB small-signal gain, S11 <= -23.0 dB, and unconditional stability (K >= 11.16) across 70–540 MHz in Keysight ADS 2025.",
      "5th-order Harmonic Balance delivered 10.21–13.02 W CW output with 45.8–66.5% total system PAE across 70, 144, 240, 350, 433, and 520 MHz while keeping all devices strictly within Vdss and Id limits.",
      "The ferrite-free Band 2 network achieved -37.1 to -64.5 dBc 2nd harmonic and -63.2 to -93.9 dBc 3rd harmonic suppression intrinsically.",
      "Final KiCad 9 schematic and 2-layer PCB passed strict ERC and DRC verification with 0 errors, 0 warnings, 0 unconnected pads, and a complete 7-step Acceptance Test Procedure (ATP)."
    ],
    "limitations": [
      "Reported RF power, PAE, and harmonic numbers are nonlinear ADS 2025 simulation results pending physical bench bring-up via the 7-step ATP.",
      "Over-the-air transmissions in Band 1 (70–240 MHz) require an external sub-band low-pass filter to satisfy regulatory harmonic masks.",
      "RF relay band transitions must strictly occur under cold-switching (PTT=OFF) to prevent contact arcing."
    ],
    "tools": ["Keysight ADS", "KiCad 9", "RF Power Amplifiers", "Harmonic Balance", "2-Layer RF PCB", "Impedance Matching", "Thermal & Fail-Safe Design", "PDR/CDR"],
    "related": ["100wpa", "rfshield-lpf", "vivaldi-antenna-balun"]
  },
  {
    "order": 21,
    "id": "PRJ-21",
    "slug": "cm-pass-6g-fr3-antenna",
    "title": "CM-PASS 6G FR3 Antenna",
    "subtitle": "10–12 GHz Chiral-Metasurface Dielectric Pinching Antenna",
    "category": "Antenna Engineering",
    "group": "antenna",
    "period": "December 2026",
    "status": "Prototype fabrication in progress",
    "visual": "aperture",
    "github": "https://github.com/csondurr/CM-PASS-6G-FR3-Antenna",
    "summary": "A fully passive, zero-DC-power 6G FR3 (10–12 GHz) dielectric pinching-antenna system using detachable chiral metasurface clips on an Al-6061-backed PTFE waveguide to achieve direct linear-to-circular polarization conversion, mechanical LHCP/RHCP reversal, and loss-compensated multi-clip radiation.",
    "metrics": [
      { "value": "10–12 GHz", "label": "6G FR3 operating band" },
      { "value": "0.81 dB", "label": "Broadside axial ratio (11 GHz)" },
      { "value": "+8.18 dBic", "label": "3-clip CP realized gain" },
      { "value": "0 W DC", "label": "Passive LHCP <-> RHCP flip" }
    ],
    "mission": "CM-PASS addresses four fundamental electromagnetic limitations of existing pinching-antenna systems (PASS): linear-only polarization, lack of passive polarization control, periodic open-stopband reflections with bidirectional radiation loss, and downstream power starvation in cascaded multi-clip deployments.",
    "challenge": "Conventional dielectric pinching clips leak only the waveguide's linear mode, causing severe polarization-mismatch nulls under 3D user or UAV rotation, while periodic broadside elements reflect in phase and degrade return loss. Achieving high-purity circular polarization, low reflection, and unidirectional broadside gain simultaneously using real lossy commercial materials requires tightly coupled waveguide, reflector, and chiral-resonator engineering.",
    "formula": "S11 <= -16.5 dB,  AR = 0.81–2.13 dB,  XPD = 18.3–26.7 dB",
    "architecture": [
      { "title": "Dielectric image guide (DIG) feeder", "text": "A low-loss commercial Virgin PTFE dielectric waveguide mounted on an Aluminum 6061-T6 backing reflector guides the fundamental mode while forcing unidirectional broadside radiation and eliminating back-hemisphere loss." },
      { "title": "Detachable chiral metasurface clips", "text": "Single-layer Rogers RO4350B chiral clips directly convert the linearly polarized guided wave into circularly polarized broadside radiation. Physically flipping the clip by 180 degrees reverses LHCP and RHCP with exact symmetry and zero active components." },
      { "title": "Open-stopband suppression & graded cascading", "text": "Asymmetric inter-clip spacing, graded coupling across three physically separate clips, and a passive reactive matching collar suppress broadside reflections while equalizing radiated power along the lossy waveguide." },
      { "title": "Real-world COTS loss modeling", "text": "Full-wave CST Studio Suite 2025 models incorporate commercial dielectric loss tangents, Hammerstad-Jensen rough-copper effective conductivity (Rq = 2.8 um), detached clean ports, -40 dB solver convergence, and full modal S-parameter extraction." }
    ],
    "methods": [
      { "title": "Analytical dispersion & loss-compensated tapering", "text": "Derived single-mode dielectric waveguide dispersion, evanescent decay lengths, Hammerstad-Jensen rough-copper conductivity, and loss-compensated multi-clip coupling laws verified against Chu-Harrington and aperture gain bounds." },
      { "title": "Full-wave CST Studio Suite 2025 verification", "text": "Simulated single-clip and 3-clip configurations with 13-cpw fine mesh, -40 dB steady-state accuracy, detached clean ports, 9 far-field monitors (10.50–11.50 GHz), and 3D E/H-field monitors." },
      { "title": "Independent Red-Team & IEEE/IPC standards audit", "text": "Audited against IEEE Std 145-2013, IEEE Std 149-2021, IEEE Std C95.1-2019 RF exposure limits, and IPC-6012 RF PCB guidelines (including 11 GHz surface-finish loss mitigation)." },
      { "title": "IP-protected technical disclosure", "text": "Published verified electromagnetic performance and figures while withholding exact CAD/CST models, resonator dimensions, and manufacturing BOM/DFM packages during ongoing physical prototyping." }
    ],
    "results": [
      "Single publication CST 2025 model (-40 dB, 13-cpw, detached ports) achieved S11 = -16.53 dB (VSWR = 1.35), 744 MHz continuous -10 dB bandwidth (10.817–11.561 GHz), broadside AR = 0.81 dB, XPD = 26.67 dB, and 62.12% radiation efficiency at 11.00 GHz.",
      "Matched 3-clip tapered array delivered S11 = -17.54 dB, +8.18 dBic global broadside CP realized gain, AR = 2.13 dB, and XPD = 18.27 dB at 11.25 GHz.",
      "Mechanical 180-degree clip reversal demonstrated 0.00 dB exact mirror symmetry between LHCP and RHCP across the full 3-clip array with 0 W DC power.",
      "System-level SWaP-C trade-off showed 6x–10x lower hardware cost than active 11 GHz phased arrays with >17 dB link margin for 256-QAM indoor 6G FR3 links at 5 m range."
    ],
    "limitations": [
      "All reported RF metrics are full-wave CST Studio Suite 2025 simulation results using real lossy COTS material models; physical prototype fabrication has been initiated, with VNA and anechoic-chamber validation planned next.",
      "Exact resonator geometries, matching-network dimensions, and CST project files are intentionally withheld from the public repository to protect hardware IP."
    ],
    "tools": ["CST Studio Suite 2025", "Python", "SymPy", "6G FR3", "Chiral Metasurfaces", "Pinching Antennas", "Dielectric Waveguides", "Circular Polarization"],
    "related": ["vivaldi-antenna-balun", "lpda-antenna", "engram"]
  },
  {
    "order": 22,
    "id": "PRJ-22",
    "slug": "minibda-rf-r2",
    "title": "MiniBDA RF R2",
    "subtitle": "6-Layer Wideband Bi-Directional Amplifier (BDA) Evaluation Board",
    "category": "RF Hardware",
    "group": "rf",
    "period": "December 2026",
    "status": "Design review & quotation",
    "visual": "rf",
    "github": "https://github.com/csondurr/MiniBDA_RF_R2",
    "summary": "A 6-layer, 142 × 192 mm KiCad 9.0.7 wideband RF evaluation platform with six independent DL/UL amplifier chains (PE43711B-Z, 3× ADL5611, TQP7M9104), Schottky power detection, and companion CST Studio Suite antenna models targeting planned LTE B28/B20, B8, and B3 paths.",
    "metrics": [
      { "value": "6 Layers", "label": "142 × 192 mm KiCad 9.0.7 PCB" },
      { "value": "6 Paths", "label": "3× DL/UL wideband RF chains" },
      { "value": "0 / 0", "label": "DRC violations / ERC errors" },
      { "value": "4 CST", "label": "Donor & indoor antenna models" }
    ],
    "mission": "MiniBDA RF R2 serves as a laboratory evaluation and design-review platform for multi-band cellular bi-directional amplification (BDA), integrating digital step attenuation, cascaded wideband gain, power amplification, and multiplexed RF power detection on a single controlled-impedance PCB.",
    "challenge": "Multi-band full-duplex RF repeaters demand high isolation between downlink and uplink paths, tight antenna-to-antenna isolation to prevent Barkhausen self-oscillation, low first-stage noise figure per the Friis formula, and substantial peak power headroom for high-PAPR OFDM/LTE waveforms (+20 dBm average with 3 dB output loss and 10 dB PAPR implies +33 dBm peak at the PA).",
    "formula": "L_iso > G_BDA + M_stability,  P_peak = P_avg + L_out + PAPR",
    "architecture": [
      { "title": "Six independent wideband RF chains", "text": "Each path (J104→J115) cascades one PE43711B-Z digital step attenuator, three ADL5611 wideband gain blocks (~22.2 dB nominal per stage), one TQP7M9104 RF power amplifier, and a resistive tap feeding a BAT15-03W Schottky detector." },
      { "title": "6-layer controlled-impedance stackup", "text": "L1 carries components and 50 Ω RF traces (0.35 mm width, 0.23 mm coplanar gap, 0.20 mm L1–L2 dielectric target); L2 and L5 are solid GND planes; L3 routes control and detector signals; L4 is a split power plane; L6 handles return and control routing." },
      { "title": "Multiplexed telemetry & power enable", "text": "A 74HC4052 dual 4:1 analog multiplexer (U50) routes the three DL and three UL detectors to MCU inputs PA0 and PA1 via PA3:PA2, while PB3 (RF_EN) governs RF supply rails through pass switching Q1–Q2 fed by four TSR 2-2450 5 V / 2 A modules." },
      { "title": "Companion CST antenna simulation suite", "text": "Includes four CST Studio Suite models: DualBand_Donor_700_1800_v6.cst, Indoor_B3_Dedicated_1800MHz.cst, Indoor_LB_700_800MHz.cst, and Indoor_LB_B28_v2.cst." }
    ],
    "methods": [
      { "title": "KiCad 9.0.7 DRC / ERC sign-off", "text": "Verified with kicad-cli using --severity-all --schematic-parity --all-track-errors, achieving 0 DRC violations, 0 unconnected pads, 0 footprint errors, and 0 ERC errors/warnings." },
      { "title": "CAM & assembly package preparation", "text": "Generated review Gerber set (12 copper/mask/silk/paste/edge layers), two Excellon drill files, Gerber job file, Assembly.pdf, BOM.csv, and Placement.csv with three fiducials." },
      { "title": "Theory & link-budget framing", "text": "Documented Friis cascaded noise figure, OFDM/LTE PAPR peak-power headroom, Barkhausen antenna-isolation stability criterion, and GCPW/via-in-pad grounding physics in the repository README." }
    ],
    "results": [
      "Completed 6-layer 142 × 192 mm PCB layout in KiCad 9.0.7 with 0 DRC violations, 0 unconnected pads, 0 footprint errors, and 0 ERC errors/warnings.",
      "Delivered complete public GitHub archive including schematic, PCB, local symbol library, BOM, pick-and-place coordinates, CAM review archive, and four CST antenna simulation files.",
      "Estimated full-board typical bias at ~4.30 A / 21.5 W on 5 V rails across all three DL/UL pairs (12 V / 4 A supply assumption)."
    ],
    "limitations": [
      "Design review and quotation stage only — not production-released and must not be connected directly to outdoor/indoor antennas.",
      "External band-selective duplexers/diplexers, RF shielding cans, per-band TQP7M9104 matching validation, BAT15-03W calibration, ALC firmware, and fabricator DFM/via-in-pad fill sign-off remain open engineering blockers."
    ],
    "tools": ["KiCad 9.0.7", "CST Studio Suite", "RF Power Amplifiers", "6-Layer RF PCB", "GCPW", "PE43711B-Z", "ADL5611", "TQP7M9104"],
    "related": ["vhf-uhf-15w-pa", "100wpa", "rfshield-lpf"]
  },
  {
    "order": 23,
    "id": "PRJ-23",
    "slug": "5g-wideslot-mimo-antenna-fr4",
    "title": "5G Wide-Slot MIMO Antenna on FR-4",
    "subtitle": "High-Efficiency Single-Radiator Diagonal-Septum MIMO Antenna (3.54–4.89 GHz)",
    "category": "5G MIMO Antennas",
    "group": "antenna",
    "period": "December 2026",
    "status": "Full-wave verified & Gerber ready",
    "visual": "antenna",
    "github": "https://github.com/csondurr/5G-WideSlot-MIMO-Antenna-FR4",
    "summary": "A compact (64.0 × 64.0 mm²), two-layer, zero-via single-radiator two-port MIMO wide-slot antenna engineered exclusively on standard lossy FR-4 (εr = 4.3, tan δ = 0.025, h = 1.60 mm) and realistic annealed copper (zero PEC). A solid 3.0 mm 45° diagonal grounded copper septum independently delivers up to +13.68 dB of isolation enhancement, achieving 81.79%–89.32% radiation efficiency, up to 86.15% total efficiency, and exact 3-D far-field ECC down to 0.00004.",
    "metrics": [
      { "value": "3.54–4.89 GHz", "label": "−10 dB band (32.0% FBW)" },
      { "value": "86.15%", "label": "Peak total efficiency on FR-4" },
      { "value": "+13.68 dB", "label": "Controlled septum isolation gain" },
      { "value": "0.00004", "label": "Minimum exact 3-D far-field ECC" }
    ],
    "mission": "This project overcomes two fundamental electromagnetic bottlenecks of low-cost 5G sub-6 GHz MIMO hardware on standard FR-4: severe dielectric heat dissipation in narrowband resonant patches (typically capping FR-4 patch efficiency at 45%–65%) and strong inter-port mutual coupling across a compact shared radiator—without using low-loss laminates, radiator vias, or external decoupling networks.",
    "challenge": "Standard FR-4 has a dielectric quality factor Qd = 1/tan δ = 40, causing high-Qr cavity resonators to lose substantial power as substrate heat. Simultaneously, exciting two orthogonal ports on a single shared circular wide-slot introduces strong cross-aperture coupling (|S21| degrading to −8.95 dB at 4.85 GHz). Achieving >81% radiation efficiency, >20 dB isolation, and ultra-low 3-D far-field correlation on a simple two-layer FR-4 PCB requires strict physical modeling with zero PEC shortcuts and controlled single-variable verification.",
    "formula": "η_rad = 1 / (1 + Q_r/Q_d + Q_r/Q_c),   |S21| < −20 dB (3.86–4.89 GHz),   ECC = 0.00004–0.00800",
    "architecture": [
      { "title": "Low-Qr circular wide-slot radiator (bottom layer)", "text": "A centrally etched circular aperture (R_slot = 20.0 mm) in the 64.0 × 64.0 mm² bottom annealed-copper ground plane (t_cu = 0.035 mm, σ = 5.8 × 10^7 S/m) radiates bidirectionally into free space with minimal reactive field confinement inside FR-4 (Q_r ≪ Q_d = 40), elevating radiation efficiency to 81.79%–89.32%." },
      { "title": "45° diagonal grounded copper septum (y = +x)", "text": "A solid 3.0 mm-wide grounded copper septum bisects the circular slot along the exact mirror-symmetry plane between Port 1 and Port 2, acting as a localized low-impedance boundary that suppresses tangential aperture electric fields and diverts cross-coupled ground currents without vias or external decoupling circuits." },
      { "title": "Orthogonal 50-Ω microstrip feeds & circular-disc stubs (top layer)", "text": "Two orthogonal 50-Ω microstrip lines (W_50 = 3.08 mm) enter from the −x and −y board edges and terminate in circular-disc tuning stubs (R_stub = 5.0 mm, centered at (−14.5, 0) mm and (0, −14.5) mm) to achieve wideband impedance matching across 3.54–4.89 GHz (32.0% FBW)." },
      { "title": "0-DRC KiCad 9.0 production hardware", "text": "Complete two-layer FR-4 (1.60 mm, 1 oz Cu, ENIG) KiCad 9.0 layout with edge-launch 1.6 mm SMA footprints, solder-mask openings, edge ground stitching vias, four corner M3 mounting holes, 1:1 scale PDFs, and factory-ready RS-274X + Excellon Gerber ZIP." }
    ],
    "methods": [
      { "title": "Strict single-variable controlled ablation (v2 vs. v2_ctrl)", "text": "Simulated the winning v2 design alongside an identical no-septum control model (exact same R_slot = 20.0 mm and d_stub = 14.5 mm, only the 3.0 mm septum removed) in CST Studio Suite 2025 with real lossy FR-4 and annealed copper, proving up to +13.68 dB of independent isolation gain from the septum alone." },
      { "title": "Eight discrete far-field evaluations (3.50–4.85 GHz)", "text": "Evaluated radiation efficiency, total efficiency, realized gain, and 2-D/3-D radiation patterns at 3.50, 3.70, 3.90, 4.10, 4.30, 4.50, 4.70, and 4.85 GHz—confirming smooth broadband performance across the entire operating window." },
      { "title": "Exact 2,701-point 3-D complex far-field ECC & DG", "text": "Because S-parameter ECC approximations are mathematically invalid on lossy FR-4, Envelope Correlation Coefficient (ECC) and Diversity Gain (DG) were computed directly via spherical integration of the 3-D complex vector far-field patterns." },
      { "title": "KiCad 9.0 automated DRC & IEEE / TÜBİTAK TJEECS manuscripts", "text": "Verified the production PCB with kicad-cli --severity-all (0 DRC violations, 0 warnings, 0 unconnected items) and documented the full study in both two-column IEEE (Word OMML + PDF) and TÜBİTAK TJEECS (LaTeX + BibTeX + PDF) manuscripts." }
    ],
    "results": [
      "Achieved a −10 dB impedance bandwidth of 3.54–4.89 GHz (1.35 GHz, 32.0% FBW), partially covering 5G NR n77 (3.30–4.20 GHz), n78 (3.30–3.80 GHz), and n79 (4.40–5.00 GHz), with min |S11| = −22.33 dB @ 4.27 GHz and min |S22| = −25.64 dB @ 4.26 GHz (Δ|Γ| = 0.024 from Cartesian PBA mesh discretization across the 45° septum).",
      "Single-variable controlled ablation proved that the 3.0 mm diagonal septum independently improves isolation by +4.12 dB (3.70 GHz), +8.50 dB (3.90 GHz), +10.59 dB (4.10 GHz), +11.43 dB (4.50 GHz), and +13.68 dB (4.85 GHz), maintaining |S21| < −20 dB across 3.86–4.89 GHz.",
      "Delivered 81.79%–89.32% radiation efficiency, 74.29%–86.15% total efficiency (peaking at 86.15% at 4.10 GHz), and 2.74–4.06 dBi realized gain on standard lossy FR-4 (tan δ = 0.025).",
      "Exact 2,701-point 3-D far-field integration across all seven in-band sampled frequencies (3.70–4.85 GHz) yielded ECC = 0.00004–0.00800 and DG = 9.9599–9.9998 dB.",
      "Delivered 0-DRC-error KiCad 9.0 Gerber production package, CST Studio Suite 2025 models, raw datasets, and IEEE / TÜBİTAK TJEECS manuscripts openly on GitHub."
    ],
    "limitations": [
      "All reported RF metrics are full-wave CST Studio Suite 2025 simulations using realistic lossy FR-4 and annealed copper models; physical PCB fabrication and VNA / anechoic-chamber measurements are the next experimental milestone.",
      "The −10 dB impedance band (3.54–4.89 GHz) partially covers 5G NR n77, n78, and n79; extending lower-edge matching down to 3.30 GHz would require a slightly larger aperture radius.",
      "At the lower band edge (3.54–3.85 GHz), |S21| transitions from −14 dB to −20 dB before remaining strictly below −20 dB across 3.86–4.89 GHz."
    ],
    "tools": ["CST Studio Suite 2025", "KiCad 9.0", "Python", "5G Sub-6 GHz", "MIMO Antennas", "Wide-Slot Radiator", "Lossy FR-4", "LaTeX / IEEE"],
    "related": ["cm-pass-6g-fr3-antenna", "vivaldi-antenna-balun", "lpda-antenna"]
  },
  {
    "order": 24,
    "id": "PRJ-24",
    "slug": "uwb-drgh-218",
    "title": "UWB-DRGH-218 (2–18 GHz Horn)",
    "subtitle": "9:1 Ultra-Wideband Double-Ridged Guide Horn Antenna — CST 3D EM & CNC CAD",
    "category": "UWB & Microwave Antennas",
    "group": "antenna",
    "period": "December 2026",
    "status": "Full-wave verified & CNC CAD ready",
    "visual": "antenna",
    "github": "https://github.com/csondurr/UWB-DRGH-218",
    "summary": "A production-grade 2–18 GHz (9:1 bandwidth) Double-Ridged Guide Horn (DRGH) antenna engineered from first principles with a Burns–Leuchtmann–Vahldieck cylindrical back-cavity launcher, exact 50.0 Ω SMA coaxial feed, and 100% real manufacturable lossy metals (Aluminum 6061-T6, Brass, Annealed Copper, PTFE — zero PEC). Full-wave verified in CST Studio Suite 2025 with 96.0% of the band ≤ −10 dB (2.65–18.00 GHz continuous), 4.78–17.97 dBi realized gain, 90.2%–100% radiation efficiency (6–18 GHz), and complete 3D STEP + 2D AutoCAD DWG + Wire-EDM CSV manufacturing deliverables.",
    "metrics": [
      { "value": "2.65–18.0 GHz", "label": "Continuous ≤ −10 dB (96.0% of 2–18 GHz)" },
      { "value": "4.78–17.97 dBi", "label": "CST 3D Realized Gain (2–18 GHz)" },
      { "value": "90.2%–100%", "label": "Radiation efficiency (6–18 GHz, lossy Al 6061)" },
      { "value": "−19.87 dB", "label": "18.0 GHz return loss (VSWR 1.23)" }
    ],
    "mission": "This project delivers an open, production-ready 2–18 GHz (9:1) Double-Ridged Guide Horn reference antenna for Electronic Warfare (EW), EMC/EMI compliance testing, and wideband microwave measurements—bridging rigorous first-principles transverse-resonance theory, realistic lossy-metal full-wave 3D EM optimization, and CNC-ready mechanical CAD.",
    "challenge": "Designing a closed pyramidal DRGH across a 9:1 frequency span (2–18 GHz) without idealized PEC or lossy cavity absorbers requires simultaneously suppressing rectangular back-cavity λg/2 short-circuit notches, preventing lateral slot excitation at the coaxial-to-ridge transition, and maintaining high radiation efficiency as skin depth shrinks to 0.63 µm in Aluminum 6061-T6 at 18 GHz.",
    "formula": "cot(k_c(a−s)/2) − (b/d)tan(k_c s/2) − B_c/Y_01 = 0,   y(z) = d/2 + a_1(e^{Rz} − 1) + a_2 z,   η_tot = η_rad(1 − |S11|^2)",
    "architecture": [
      { "title": "Cylindrical X-axis back-cavity (Burns–Leuchtmann–Vahldieck)", "text": "Replaces the conventional rectangular shorting box with an R_cav = 6.00 mm cylindrical cavity centered at z_cav = −3.00 mm with flush ridge termination (zero overhanging stub) and an ultra-short throat-to-flare distance (L_feed = 2.00 mm), eliminating mid-band short-circuit notches." },
      { "title": "Exact 50.0 Ω SMA launcher & side-slot suppression", "text": "Engineered a 50.01 Ω PTFE coaxial feed (d_in = 1.27 mm annealed copper, D_out = 4.25 mm virgin PTFE, f_c,TE11 = 23.85 GHz > 18 GHz) fully enclosed inside the s_ridge = 4.41 mm bottom ridge—eliminating lateral bore slots and jumping the ≤ −10 dB coverage from 46.2% to 96.0%." },
      { "title": "Exponential + linear impedance taper & compact pyramidal flare", "text": "Opposing Aluminum 6061-T6 ridges flare smoothly from d_gap = 0.75 mm to the 110.0 × 82.0 mm aperture over L_flare = 120.0 mm (R_exp = 0.040 mm⁻¹, a_2 = 0.025), matching 50 Ω to 377 Ω free space with controlled 18 GHz phase error (s_E = 0.42 λ, s_H = 0.76 λ)." },
      { "title": "Complete CNC manufacturing CAD package", "text": "Includes a 3D STEP solid (DRGH_2_18GHz_3D_CNC.stp) for 5-axis CNC CAM, a 4-view ISO A3 AutoCAD manufacturing drawing (DRGH_2_18GHz_Manufacturing.dwg) detailing the 4-hole 4× M2.5 SMA flange and Ra ≤ 0.8 µm finish, and a 101-point Wire-EDM ridge contour CSV." }
    ],
    "methods": [
      { "title": "First-principles transverse resonance & Cohn susceptance modeling", "text": "Computed TE10, TE20, and TE30 cutoffs, power-voltage characteristic impedance Z_∞, and coaxial TE11 cutoff analytically in Python before 3D EM modeling." },
      { "title": "100% real lossy-metal CST Studio Suite 2025 Time-Domain solver", "text": "Modeled Aluminum 6061-T6 (σ = 3.56 × 10^7 S/m), Brass (σ = 1.59 × 10^7 S/m), Annealed Copper (σ = 5.80 × 10^7 S/m), and virgin PTFE (ε_r = 2.1, tan δ = 0.0002) with YZ magnetic symmetry and zero PEC." },
      { "title": "5-variable Nelder–Mead full-wave optimization", "text": "Jointly optimized R_cav, z_cav, d_gap, s_ridge, and z_pin directly driving CST Studio to minimize L2 + max excursions above −10 dB across 2–18 GHz." },
      { "title": "Strict power-balance & 3D farfield verification", "text": "Verified η_tot = η_rad(1 − |S11|^2) to 0.01% across all five exact farfield monitor frequencies (2, 6, 10, 14, 18 GHz) alongside Directivity, IEEE Gain, Realized Gain, Z11 Smith Chart, and Group Delay." }
    ],
    "results": [
      "Achieved 96.0% of the 2–18 GHz band ≤ −10 dB (continuous 2.65–18.00 GHz), 75.0% ≤ −12 dB, median S11 = −13.90 dB, min S11 = −27.15 dB @ 4.50 GHz, and −19.87 dB (VSWR 1.23) @ 18.00 GHz.",
      "CST 3D farfield realized gain rises monotonically across the band: 4.78 dBi (2 GHz), 12.60 dBi (6 GHz), 14.01 dBi (10 GHz), 16.11 dBi (14 GHz), and 17.97 dBi (18 GHz), with Directivity reaching 18.47 dBi.",
      "Maintained 90.16%–100% radiation efficiency and 89.23%–95.41% total efficiency across 6–18 GHz using 100% real lossy metals and zero cavity absorbers.",
      "Delivered flat input impedance (mean Z11 = 49.0 − j0.4 Ω, tightly coiled inside the VSWR = 2.0 Smith Chart circle) and 0.225 ns median group delay.",
      "Published complete CST Studio Suite 2025 project, 3D STEP CNC solid, 4-view ISO AutoCAD DWG, and 101-point Wire-EDM CSV openly on GitHub."
    ],
    "limitations": [
      "All reported RF metrics are full-wave CST Studio Suite 2025 simulations with realistic finite-conductivity metals; CNC fabrication and VNA / anechoic-chamber measurements are the next experimental step.",
      "Between 2.00 and 2.64 GHz, S11 transitions smoothly from −4.44 dB to −10.0 dB before remaining continuously below −10 dB all the way to 18.00 GHz."
    ],
    "tools": ["CST Studio Suite 2025", "AutoCAD", "3D STEP / CNC", "Python", "UWB Antennas", "Double-Ridged Horn", "2–18 GHz", "50 Ω SMA"],
    "related": ["5g-wideslot-mimo-antenna-fr4", "vivaldi-antenna-balun", "lpda-antenna"]
  },
  {
    "order": 25,
    "id": "PRJ-25",
    "slug": "openvnf-18g",
    "title": "OpenVNF-18G (FREKDAL)",
    "subtitle": "10 MHz–18 GHz Open-Source Vector Near-Field EMC Probe & Calibration Kit on 4-Layer FR4",
    "category": "EMC & Microwave Instrumentation",
    "group": "antenna",
    "period": "December 2026",
    "status": "0-DRC KiCad 9.0, CST & ADS verified, IEEE paper",
    "visual": "antenna",
    "github": "https://github.com/csondurr/OPENVNF",
    "summary": "An open-source 10 MHz–18 GHz vector near-field EMC probe and 50 Ω calibration kit engineered from first principles on standard 0.80 mm 4-layer FR4 (JLC04081H-3313, OSP finish) at ~$112–$161 BOM—replacing $3,000–$8,000 commercial sets. Combines a 0.85 mm two-port differential shielded stripline H-loop (virtual-ground SRF ≈ 22.0 GHz) with a via-isolated Ez monopole achieving −60.98 dB worst-case E-to-H mutual coupling across 0.1–18 GHz, 0.019 dB mesh convergence at 18 GHz, 0.99064 passivity, 0.036 dB CST–ADS agreement, 0-DRC KiCad 9.0 Gerbers, 3D-printable handle, realistic VNA de-embedding, and an IEEE manuscript.",
    "metrics": [
      { "value": "−60.98 dB", "label": "Worst-case Ez–H isolation (0.1–18 GHz, CST 5-port)" },
      { "value": "0.019 dB", "label": "Mesh convergence delta @ 18 GHz (14 vs 18 cells/λ)" },
      { "value": "22.0 GHz", "label": "Differential virtual-ground SRF (zero in-band resonance)" },
      { "value": "0 DRC / 0.036 dB", "label": "KiCad 9.0 Gerbers & CST–ADS 18 GHz agreement" }
    ],
    "mission": "OpenVNF-18G (FREKDAL) democratizes wideband 18 GHz EMC near-field diagnostics by delivering a fully reproducible, open-hardware 4-layer FR4 vector probe and IEC TS 61967-3 / IEEE Std 1309 calibration kit with complete CST Studio 2025, Keysight ADS 2025, KiCad 9.0, OpenSCAD, and IEEE documentation.",
    "challenge": "Spanning 10 MHz–18 GHz (1800:1) on lossy FR4 (tan δ = 0.020) without narrowband planar baluns (λg/4 ≈ 3.7 m at 10 MHz), ENIG nickel skin-depth losses (δ_Cu = 0.49 µm @ 18 GHz), E-to-H crosstalk, or coarse glass-weave differential phase skew requires co-optimizing differential stripline physics, Hammerstad roughness, via-fence isolation, and 2x-Thru VNA de-embedding.",
    "formula": "f_SRF,diff ≈ c0 / (2π D √ε_eff) ≈ 22.0 GHz,   kr = 1 + (2/π)arctan(1.4(Rq/δ)^2) = 1.8333,   κ(C_2x2) = 1.0592",
    "architecture": [
      { "title": "Differential shielded stripline H-loop (D = 0.85 mm, virtual-ground SRF ≈ 22.0 GHz)", "text": "Two-port differential excitation enforces a midpoint virtual electric wall, doubling the self-resonant frequency compared to single-ended loops and achieving ±0.67 dB self-equalized flatness across 10–18 GHz on 40 mm JLC04081H-3313 FR4 (W50 = 0.139 mm)." },
      { "title": "Via-isolated Ez monopole (−60.98 dB E-to-H isolation)", "text": "Relocated the Ez monopole to x = 15.05 mm behind a 12-via ground isolation fence (x = 14.30 mm, 0.70 mm pitch) with open tip apertures and 0.35 mm outer-copper pullback, improving worst-case |S_Ez,Hd| from −8.43 dB to −60.98 dB across 0.1–18 GHz." },
      { "title": "L2-voided 50 mm L1→L3 calibration microstrip & 2x-Thru coupon", "text": "Voiding L2 beneath the calibration traces references L1 directly to L3 (h = 0.61 mm, W50 = 1.136 mm), achieving 6× better etch tolerance, |S11| ≤ −22.01 dB in CST (−30.29 dB in ADS), and 0.036 dB CST–ADS insertion-loss agreement at 18 GHz." },
      { "title": "Production KiCad 9.0 Gerbers, 0.80 mm SMAs & 3D-printed ferrite handle", "text": "Both standalone PCBs pass KiCad 9.0.7 DRC with 0 errors and 0 unconnected nets, strictly specifying OSP finish (zero ENIG nickel), datasheet-verified 0.80 mm 18 GHz SMAs (Amphenol 132432 / Cinch 142-0701-881), Fair-Rite 2643000801 cable chokes, and 50–75 µm UV-epoxy tip protection." }
    ],
    "methods": [
      { "title": "ZERO-PEC CST Studio Suite 2025 5-port full-wave verification", "text": "Modeled true Hammerstad rough copper (Rq = 0.80 µm, kr = 1.8333, σ_eff = 1.726 × 10^7 S/m), layer-specific FR4 (3313 PP εr = 4.05, Core εr = 4.40), Solid.Insert copper preservation, and fine meshing (14 vs 18 cells/λ convergence)." },
      { "title": "Keysight ADS 2025 (hpeesofsim) lossy transmission-line co-verification", "text": "Verified the full 40 mm 3313 stripline shaft (−3.83 dB @ 18 GHz; −2.87 dB incremental beyond the 10 mm CST tip) and 50 mm L1→L3 calibration microstrip across 10 MHz–25 GHz." },
      { "title": "Realistic VNA de-embedding, 5,000-trial Monte Carlo & 2×2 calibration matrix", "text": "Evaluated 2x-Thru cable/glass-weave de-embedding under uncorrelated −110 dB VNA noise and ±0.65° connector repeatability (45.4 dB median CMRR @ 18 GHz), κ(C) = 1.0592 conditioning, and JCGM 100:2008 GUM uncertainty." },
      { "title": "Native KiCad 9.0 CLI DRC & IEEE Transactions manuscript", "text": "Automated 0-error DRC verification, 10-layer JLCPCB Gerber ZIP + cropped vector PDF generation, and a complete 2-column IEEE manuscript (DOCX + PDF) with 14 native OMML/MathType equations." }
    ],
    "results": [
      "Achieved −60.98 dB worst-case Ez–H differential isolation across 0.1–18 GHz in 5-port CST Studio 2025 (improved by +52.5 dB via the 12-via ground isolation fence).",
      "Verified strict mesh convergence (0.362 dB @ 10 GHz, 0.019 dB @ 18 GHz between 14 and 18 cells/λ), passivity (max σ_max(S) = 0.99064 ≤ 1.0), and reciprocity (max |S − S^T| = 0.00380) on the exported 5×5 Touchstone .s5p matrix.",
      "Demonstrated 0.036 dB insertion-loss agreement at 18 GHz between CST 3D and Keysight ADS 2025 on the L1→L3 calibration line (|S11| ≤ −22.01 dB CST / −30.29 dB ADS).",
      "Confirmed GUM expanded calibration uncertainty U(k=2) = ±1.31 dB (≤ 6 GHz) and ±2.37 dB (6–18 GHz), with 45.4 dB median realistic post-de-embedding CMRR at 18 GHz.",
      "Released 0-DRC KiCad 9.0 PCBs, JLCPCB Gerber ZIPs, vector Gerber PDFs, 5×5 .s5p, OpenSCAD handle, Python scripts, and IEEE DOCX/PDF paper under CERN-OHL-S-2.0 & MIT licenses."
    ],
    "limitations": [
      "All reported S-parameters, ESR_H, and isolation metrics are full-wave CST 2025 and Keysight ADS 2025 simulations with realistic finite-conductivity metals and lossy FR4; physical VNA bench characterization after JLCPCB fabrication is the next experimental milestone.",
      "Type-A repeatability (n = 6) in the GUM uncertainty budget is a pre-measurement placeholder until hardware bench testing is completed."
    ],
    "tools": ["CST Studio Suite 2025", "Keysight ADS 2025", "KiCad 9.0", "OpenSCAD", "Python", "EMC Near-Field", "10 MHz–18 GHz", "4-Layer FR4"],
    "related": ["uwb-drgh-218", "5g-wideslot-mimo-antenna-fr4", "cm-pass-6g-fr3-antenna"]
  },
  {
    "order": 26,
    "id": "PRJ-26",
    "slug": "lband-antenna",
    "title": "FREKDAL L-Band AMC RHCP",
    "subtitle": "1.52–1.71 GHz Ultra-Low-Profile Air-Cavity AMC RHCP Satellite Antenna on Standard 2-Layer FR4",
    "category": "Satellite & Metasurface Antennas",
    "group": "antenna",
    "period": "December 2026",
    "status": "0-PEC CST 2025 verified, 4-PCB JLCPCB Gerbers",
    "visual": "antenna",
    "github": "https://github.com/csondurr/LBand-Antenna",
    "summary": "An open-source, ultra-low-profile (18.0 mm ≈ λ0/10.3) L-band RHCP satellite antenna covering Inmarsat (1525–1559 MHz), GPS L1 (1575.42 MHz), Iridium (1616–1626.5 MHz), and NOAA HRPT / Meteor-M (1698–1710 MHz) using four standard 2-layer FR-4 PCBs with zero PEC. Combines a 6×6 air-cavity AMC metasurface (32.4% ±90° phase bandwidth, −0.64 dB loss), a copper-lined shallow FR-4 cavity (168×168×18 mm), and a symmetric crossed bowtie dipole driven by a TTM/Anaren X3C14F1-03S 90° hybrid and two Johanson 1720BL15B0050 baluns—achieving 8.92–9.99 dBic core gain (7.59–8.66 dBic full-system co-sim), 90.6–94.2% radiation efficiency, >21 dB F/B ratio, and >99.92% closed power balance across all three FR-4 tolerance corners.",
    "metrics": [
      { "value": "9.99 / 8.66 dBic", "label": "Peak RHCP gain (CST 35 µm core / full-system co-sim)" },
      { "value": "90.6–94.2%", "label": "Radiation efficiency on lossy FR-4 (tan δ = 0.022, 0 PEC)" },
      { "value": "0.14–0.93 dB", "label": "Core Axial Ratio (0.92–1.30 dB worst-case full-system)" },
      { "value": ">21 dB / 99.92%", "label": "Front-to-back ratio & CST energy power balance closure" }
    ],
    "mission": "FREKDAL L-Band AMC RHCP replaces bulky QFH helices and parabolic dishes for amateur satellite and SDR operators with a backpack-ready, 18 mm thick open-source planar RHCP antenna that anyone can fabricate on low-cost 2-layer FR-4.",
    "challenge": "Solid 1.6 mm FR-4 AMC reflectors suffer from narrow 5.4% phase bandwidth and ~−6 dB reflection loss (~75% dielectric heating) at 1.6 GHz. Achieving >90% efficiency, >20 dB F/B, and <1.5 dB AR across 1.52–1.71 GHz (11.8% FBW) on lossy FR-4 requires air-cavity energy storage, shallow-cavity edge suppression, and a low-loss quadrature SMD feed network.",
    "formula": "FBW_±90° ≈ 2π h_amc / λ0 = 32.4%,   D_max = 4π A / λ0² = 10.13 dBi,   P_acc = P_rad + P_loss (±0.08%)",
    "architecture": [
      { "title": "6×6 air-cavity via-less AMC metasurface (164×164 mm, 0.8 mm FR-4)", "text": "Suspending 36 square copper patches (25.44 mm, p = 26.5 mm, g = 1.06 mm) 9.0 mm above the ground plane stores >90% of magnetic energy in air, expanding the ±90° reflection phase band to 1.385–1.912 GHz (32.4% FBW) with only −0.64 dB loss." },
      { "title": "Shallow copper-lined FR-4 perimeter cavity (168×168×18.0 mm)", "text": "Four standard 0.8 mm FR-4 wall strips lined with 1 oz copper and 8 mm (<λ0/20) stitching vias suppress edge diffraction, pushing F/B ratio to 20.8–23.4 dB and aperture efficiency near the theoretical uniform limit." },
      { "title": "Symmetric orthogonal crossed bowtie radiator (88.4×88.4 mm, 0.8 mm FR-4)", "text": "Identical X-axis (F.Cu) and Y-axis (B.Cu) bowtie dipoles (L = 34.2 mm, W_out = 26.0 mm) suspended 6.8 mm above the AMC on M3 Nylon PA66 standoffs deliver wideband impedance match (S11 = −11.5 to −23.4 dB) and pure IEEE Std 145 RHCP." },
      { "title": "Single-SMA SMD quadrature feed (01_Bottom_Feed_PCB, 1.0 mm FR-4)", "text": "Integrates a datasheet-verified TTM/Anaren X3C14F1-03S 90° hybrid (5.08×3.18 mm, <0.25 dB IL), 0805 50 Ω termination, and two 0°/180° rotated Johanson 1720BL15B0050 1:1 baluns with 0.00 mm phase-length matching and 4 isolated differential feed vias." }
    ],
    "methods": [
      { "title": "ZERO-PEC CST Studio Suite 2025 full-wave verification", "text": "Modeled exclusively with lossy Annealed Copper (σ = 5.8×10^7 S/m, 0.035 mm 1 oz), lossy FR-4 (εr = 4.35, tan δ = 0.022), and 8 M3 Nylon PA66 standoffs, closing the 1D power balance to >99.92% across all 5 monitor frequencies." },
      { "title": "3-corner FR-4 manufacturing tolerance sweep", "text": "Verified nominal (4.35 / 0.022), low-εr (4.20 / 0.020), and worst-case high-loss (4.60 / 0.025) FR-4 corners—maintaining S11 ≤ −11.3 dB, AR ≤ 0.49 dB, and F/B ≥ 21.1 dB across the entire 1.52–1.71 GHz band." },
      { "title": "Full-system RF cascade co-simulation", "text": "Cascaded CST 35 µm S-parameters and farfields with FR-4 50 Ω microstrip loss (0.48 dB), X3C14F1-03S (0.25 dB), and 1720BL15B0050 (0.60 dB) under worst-case ±0.60 dB / ±4.5° imbalance, predicting 7.59–8.66 dBic system gain and 0.92–1.30 dB AR." },
      { "title": "3-round Red Team audited RS-274X Gerbers & vector PDF", "text": "Generated 4 JLCPCB-ready 2-layer Gerber+Drill ZIPs and a 5-page Gerber-parsed vector PDF with 4× RF feed zoom-in, verified for zero shorts, ≥0.26 mm clearance, and explicit RHCP differential polarity mapping." }
    ],
    "results": [
      "AMC unit cell verified at f0 = 1.626 GHz with 527 MHz (32.4%) ±90° phase bandwidth and −0.64 dB loss on real lossy FR-4.",
      "Gerber-synced 0.035 mm (1 oz) copper full-wave model achieved S11 = −12.46 to −23.41 dB, 8.92–9.99 dBic core RHCP gain, 0.14–0.93 dB AR, and 20.8–22.6 dB F/B across 1.52–1.71 GHz.",
      "Confirmed 90.6–94.2% radiation efficiency and >99.92% closed power balance across nominal, low-εr (4.20), and worst-case high-loss (4.60, tan δ = 0.025) FR-4 corners.",
      "Full-system RF co-simulation (1.33 dB total feed loss, ±0.60 dB / ±4.5° worst-case imbalance) predicts 7.59–8.66 dBic realized RHCP gain and 0.92–1.30 dB Axial Ratio.",
      "Published all 5 CST models with results, 4 JLCPCB Gerber ZIPs, 5-page vector PDF, Python scripts, BOM, and VNA/Spinning-Linear test guide on GitHub."
    ],
    "limitations": [
      "Core 3D CST simulations use balanced discrete ports at the dipole feed gaps; the underside SMD hybrid/balun network and vertical differential wires are evaluated via datasheet S-parameter co-simulation rather than a single monolithic 3D solve.",
      "Physical prototype VNA S11 and Spinning-Linear Axial Ratio bench measurements after JLCPCB fabrication are the next experimental validation step."
    ],
    "tools": ["CST Studio Suite 2025", "Python", "RS-274X Gerbers", "AMC Metasurface", "L-Band Satellite", "1.52–1.71 GHz", "RHCP", "2-Layer FR4"],
    "related": ["openvnf-18g", "5g-wideslot-mimo-antenna-fr4", "uwb-drgh-218"]
  },
  {
    "order": 27,
    "id": "PRJ-27",
    "slug": "quad-port-multi-band-rhcp-gnss-antenna",
    "title": "FREKDAL Quad-Port Multi-Band RHCP GNSS",
    "subtitle": "L5 / L2 / E6 / L1 / G1 Frequency-Independent 4-Arm Bowtie + Dual-Band EBG Choke-Ring on 0.8 mm FR-4",
    "category": "GNSS & Metamaterial Antennas",
    "group": "antenna",
    "period": "December 2026",
    "status": "0-PEC CST 2025 verified, 3-PCB Red-Team Gerbers",
    "visual": "antenna",
    "github": "https://github.com/csondurr/Quad-Port-Multi-Band-RHCP-GNSS-Antenna",
    "summary": "An open-hardware multi-constellation GNSS antenna targeting survey-grade RTK/PPP performance across GPS L5, Galileo E5a, GPS L2, GLONASS G2, Galileo E6, BeiDou B3, Galileo E1, GPS L1, and GLONASS G1 (1.164–1.610 GHz) on three standard 2-layer 0.8 mm FR-4 PCBs (~$14.50 BOM, Ø290 × 43.7 mm, ~350 g). Replaces narrowband stacked patches and heavy CNC aluminum choke rings with a frequency-independent 4-arm 64° bowtie suspended 42 mm above an air-gap dual-band concentric EBG planar choke-ring (16× M3 brass vias), achieving 666 MHz continuous −15 dB active bandwidth (1.1344–1.8000 GHz), −17.81 dB worst-case active S11 (−30.47 dB best), 1.088–1.295 VSWR, and 95.6–96.7% radiation efficiency in CST Studio Suite 2025 with zero PEC.",
    "metrics": [
      { "value": "666 MHz", "label": "Continuous −15 dB active RHCP bandwidth (1.1344–1.8000 GHz)" },
      { "value": "−17.81 to −30.47 dB", "label": "Active 4-port RHCP S11 across all GNSS bands (VSWR 1.088–1.295)" },
      { "value": "95.6–96.7%", "label": "Radiation efficiency on lossy FR-4 (tan δ = 0.02, 0 PEC)" },
      { "value": "~$14.50 / 350 g", "label": "3-PCB 0.8 mm FR-4 BOM & weight (Ø290 × 43.7 mm)" }
    ],
    "mission": "FREKDAL Quad-Port Multi-Band RHCP GNSS brings multi-constellation L5/L2/E6/L1/G1 choke-ring antenna engineering from $400–$1,500 CNC aluminum units down to a ~$14.50, 350 g open-hardware FR-4 assembly.",
    "challenge": "Resonant stacked microstrip patches struggle to hold S11 < −15 dB across the full 32.2% GNSS span (1.164–1.610 GHz) on lossy FR-4 while introducing 8–10 mm inter-band phase center offset, and thin FR-4 EBG surfaces suffer from <1.5% stopband width.",
    "formula": "S_act,1 = S11 − j S21 − S31 + j S41 ≤ −17.81 dB,   Z_bottom = 75² / (105–114 Ω) = 49.3–53.6 Ω",
    "architecture": [
      { "title": "PCB-3: Frequency-independent 4-arm 64° bowtie radiator (Ø132 mm, 0.8 mm FR-4)", "text": "Four 64° flare copper arms (R_in = 6.0 mm, R_out = 62.0 mm) etched on B.Cu (top FR-4 acts as weather radome) suspended 42 mm above ground on 4× M3 nylon standoffs deliver flat ~105 Ω active resistance across 1.13–1.80 GHz from a single radiating plane." },
      { "title": "PCB-2: Air-suspended dual-band concentric EBG choke-ring (OD Ø282 / ID Ø132 mm)", "text": "Two concentric copper rings (inner L1 r = 68.0–95.5 mm, outer L2/L5 r = 98.0–138.8 mm) suspended at h = 10.0 mm via 16× M3 brass standoffs (L = 12.57 nH) create wideband TM0 surface-wave stopbands for multipath suppression." },
      { "title": "PCB-1: Ø290 mm solid ground base & native 75 Ω RG-179 λg/4 coax feeds", "text": "Solid 1 oz copper ground with Ø3.2 mm antipads around 4 RF feed holes; four 42 mm 75 Ω RG-179 PTFE coax lines act as built-in quarter-wave transformers converting 105–114 Ω directly to 49.3–53.6 Ω at the bottom 90° sequential hybrid interface." },
      { "title": "Embedded 0603 High-Q 2.1 pF series capacitive matching (C1–C4)", "text": "Four 2.1 pF C0G/NP0 capacitors (modeled with realistic Rs = 0.7 Ω, Q ≈ 80) directly at the bowtie feed junction cancel broadband inductive reactance across all GNSS constellations." }
    ],
    "methods": [
      { "title": "Zero-PEC CST Studio Suite 2025 full-wave verification", "text": "Solved with 550,708 hexahedral PBA cells (−30 dB steady-state) using real 1 oz Annealed Copper (σ = 5.8×10^7 S/m), lossy FR-4 (εr = 4.3, tan δ = 0.02), and lossy 2.1 pF RLCSerial lumped capacitors." },
      { "title": "C4 quad-port sequential phase synthesis", "text": "Evaluated full 4-port S-matrix under 0° / −90° / −180° / −270° excitation, confirming −19.46 dB (L5), −27.50 dB (L2), −26.66 dB (E6), −19.20 dB (L1), and −21.21 dB (G1) active return loss." },
      { "title": "Independent Red-Team RS-274X Gerber audit", "text": "Verified complete 9-layer Gerber+Drill packages (F.Cu, B.Cu, F.Mask, B.Mask, F.SilkS, B.SilkS, Edge.Cuts, PTH/NPTH drills) with Ø3.2 mm antipads, Ø6.2 mm brass standoff mask openings, and properly rotated 0603 pads." }
    ],
    "results": [
      "Achieved 666 MHz continuous −15 dB active RHCP bandwidth (1.1344–1.8000 GHz) with worst-case −17.81 dB S11 and 1.088–1.295 VSWR across 1.164–1.610 GHz.",
      "Verified 95.6–96.7% radiation efficiency and 94.0–96.6% active total efficiency on lossy 0.8 mm FR-4 with zero PEC and lossy 0603 matching capacitors.",
      "Resolved the 105 Ω antenna-to-50 Ω feed transition cleanly via 4× 42 mm 75 Ω RG-179 native quarter-wave coax transformers (49.3–53.6 Ω).",
      "Released 3 Red-Team audited FREKDAL Gerber ZIPs, CST 2025 model, parametric Python scripts, full BOM, and step-by-step assembly/VNA/RTK test guide on GitHub."
    ],
    "limitations": [
      "1D active S11, VSWR, impedance, and radiation efficiency are full-wave verified in CST 2025; 3D RHCP farfield (Gain, AR, XPD, FBR), Phase Center (PCO/PCV), feed-network co-simulation under S21 mutual coupling, and EBG ablation benchmarks are documented as pending design targets.",
      "Physical VNA S11 and open-sky RTK-GNSS baseline repeatability tests after PCB fabrication are the next experimental milestone."
    ],
    "tools": ["CST Studio Suite 2025", "Python", "RS-274X Gerbers", "EBG Choke-Ring", "GNSS L1/L2/L5", "4-Arm Bowtie", "RHCP", "0.8 mm FR4"],
    "related": ["lband-antenna", "serrated-yagi-uda", "5g-wideslot-mimo-antenna-fr4"]
  },
  {
    "order": 28,
    "id": "PRJ-28",
    "slug": "serrated-yagi-uda",
    "title": "FREKDAL Serrated-Yagi-Uda",
    "subtitle": "146 / 435 MHz Dual-Band Corrugated Slow-Wave Cross-PCB Handheld Satellite Antenna with 10 W+ Diplexer",
    "category": "Satellite & VHF/UHF Antennas",
    "group": "antenna",
    "period": "December 2026",
    "status": "0-PEC CST 2025 verified, Gerbers & IP65 CAD",
    "visual": "antenna",
    "github": "https://github.com/csondurr/Serrated-Yagi-Uda",
    "summary": "An open-hardware, handheld dual-band 146 MHz (2 m) / 435 MHz (70 cm) amateur radio and LEO satellite Yagi-Uda antenna engineered on standard 1.6 mm FR-4 PCB for $5.78 unit BOM (at 100 pcs, ~40× lower than $180–$230 commercial kits). Combines periodic comb-loaded slow-wave serrated 146 MHz copper elements (~23% shorter wingspan, 74.2 cm driven element, 92.54% radiation efficiency), a 90° orthogonal slot-and-tab Cross-PCB 435 MHz OWA array (−77.9 dB / −74.4 dB band-to-band isolation), printed Hairpin (Beta) matches, an integrated 10 W+ 4-component Butterworth diplexer behind a single SMA port, and a torque-balanced (~0.1 N·m) 3D-printable IP65 weatherproof hub & CG pistol grip (~415 g total).",
    "metrics": [
      { "value": "8.33 / 6.34 dBi", "label": "Directivity / gain at 146 MHz (7.87 dBi realized) & 435 MHz" },
      { "value": "−77.9 / −74.4 dB", "label": "Band-to-band isolation via 90° orthogonal Cross-PCB" },
      { "value": "92.54% / −23%", "label": "146 MHz radiation efficiency on FR-4 & wingspan reduction" },
      { "value": "$5.78 / 415 g", "label": "Unit BOM (@ 100 pcs) & torque-balanced handheld weight" }
    ],
    "mission": "FREKDAL Serrated-Yagi-Uda gives LEO satellite operators, SOTA/POTA hikers, and EMCOMM responders a $5.78, 35 cm flat-packable, single-SMA handheld 2 m / 70 cm Yagi with zero wrist fatigue and an integrated 10 W+ diplexer.",
    "challenge": "Standard 146 MHz Yagis are ~1 m wide, nose-heavy, and suffer from severe 3rd-harmonic (435/145 = 3.00) coupling when co-planar with 435 MHz elements, while pure meander shortening collapses radiation efficiency on lossy FR-4.",
    "formula": "β L = (ω / v_p) L,   g_slot = 6.0 mm >> h_FR4 = 1.6 mm ⇒ η_rad = 92.54%,   |S21| = −77.9 / −74.4 dB",
    "architecture": [
      { "title": "Corrugated slow-wave (comb-loaded) 146 MHz FR-4 elements", "text": "A 6.0 mm straight central copper spine preserves unidirectional radiating currents while periodic 18.0 mm perpendicular teeth (6 mm tooth, 6 mm air slot >> 1.6 mm FR-4) lower phase velocity, cutting wingspan by ~23% (74.2 cm) with <0.20 dB dielectric loss and 92.54% radiation efficiency." },
      { "title": "90° orthogonal slot-and-tab Cross-PCB 435 MHz OWA array", "text": "Interlocking orthogonal 1.6 mm FR-4 planes eliminate 3rd-harmonic 146/435 MHz coupling (−77.9 dB / −74.4 dB isolation) and naturally mitigate LEO satellite Faraday rotation and spin fading." },
      { "title": "Printed Hairpin (Beta) matches & integrated 10 W+ Butterworth diplexer", "text": "Eliminates fragile gamma matches and bulky $50 external diplexer boxes; a 4-component Butterworth diplexer sits inside the boom behind a single 50 Ω SMA connector with 5.5 MHz (2 m) and 18.0 MHz (70 cm) impedance bandwidth." },
      { "title": "Torque-balanced IP65 weatherproof hub & CG pistol grip (CAD)", "text": "3D-printable 220×220 mm bed-compatible grip placed at the Center of Gravity (x = 305–355 mm, ~0.1 N·m wrist torque) with 35/58 mm RF hand clearance, fiberglass spar sockets, and 35 cm flat-pack disassembly." }
    ],
    "methods": [
      { "title": "Zero-PEC CST Studio Suite 2025 full-wave simulation", "text": "Verified with real finite-conductivity copper and lossy 1.6 mm FR-4 across both 146 MHz (S11 = −20.31 dB, 8.33 dBi directivity, 7.87 dBi realized gain) and 435 MHz (6.34 dBi gain, 18.0 MHz BW)." },
      { "title": "Integrated 10 W+ diplexer & power handling design", "text": "Synthesized a low-loss 4-component Butterworth diplexer directly on the boom PCB to combine 2 m and 70 cm onto a single SMA feed without external jumpers." },
      { "title": "Red-Team verified Gerber, PDF & weatherproof CAD release", "text": "Published dual-panel RS-274X Gerbers, vector technical drawing PDF, 3D-printable IP65 hub/grip STL/STEP CAD, $5.78 BOM, and IEEE Std 149-2021 NanoVNA acceptance test procedure." }
    ],
    "results": [
      "Achieved 8.33 dBi directivity (7.87 dBi realized gain), −20.31 dB return loss, 5.5 MHz bandwidth, and 92.54% radiation efficiency at 146 MHz with ~23% shorter wingspan (74.2 cm).",
      "Achieved 6.34 dBi gain, 18.0 MHz bandwidth, and −77.9 dB / −74.4 dB band-to-band isolation via 90° orthogonal Cross-PCB 435 MHz integration.",
      "Reduced total handheld system weight to ~415 g (~0.1 N·m CG wrist torque), 35 cm flat-pack length, and $5.78 unit BOM at 100 pcs.",
      "Published complete CST 2025 model, Gerbers, vector technical drawing PDF, IP65 3D CAD, IEEE manufacturing report, and NanoVNA test guide on GitHub."
    ],
    "limitations": [
      "Full-wave EM performance and integrated diplexer response are verified in CST Studio Suite 2025 with zero PEC and lossy FR-4; physical NanoVNA S11 and live LEO satellite pass reception tests after PCB fabrication are the next milestone."
    ],
    "tools": ["CST Studio Suite 2025", "Slow-Wave Yagi-Uda", "146/435 MHz", "Cross-PCB", "10 W+ Diplexer", "RS-274X Gerbers", "IP65 3D CAD", "1.6 mm FR4"],
    "related": ["quad-port-multi-band-rhcp-gnss-antenna", "lband-antenna", "vhf-uhf-15w-pa"]
  }
];
