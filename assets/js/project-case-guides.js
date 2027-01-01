/* Project-specific reading guides. These explain existing verified records;
   they do not add unmeasured experimental results. */
window.PROJECT_CASE_GUIDES = Object.freeze({
  "engram": {
    question:"Can a programmable surface remember a radio scene and reconstruct the corresponding field later?",
    plain:"The aperture is a controllable array of phase states. A modeled radio scene produces a channel response; optimization stores a discrete configuration associated with that response. Recall means that the configuration still produces a useful field under defined disturbances, not that the surface has biological memory.",
    steps:["Model the complex field from each cell and polarization","Solve the desired response and quantize each control state","Store and recall configurations under cell/scene perturbations","Score focusing, recognition and robustness against reference cases"],
    math:"Each element contributes a complex phasor to the total field. The optimization acts on the combined field, so phase quantization and element failures must be re-evaluated together rather than independently.",
    evidence:"Numerical simulation and controlled recognition/fault-injection tests",
    caution:"The reported gain, recall and classification apply to the studied scene and fault models; an RF-controlled fabricated surface has not been demonstrated."
  },
  "genesis-dsp": {
    question:"How can a DSP receiver be selected, tested, and moved toward real-time implementation?",
    plain:"Artificial or recorded IQ signals are passed through known impairments. Candidate correction blocks are evaluated by signal quality, causality and numerical stability. A chosen chain is then checked in fixed-point form and through a lightweight browser/API interface.",
    steps:["Define clean IQ references and inject controlled impairments","Search causal correction-chain topologies and parameters","Compare EVM, NMSE, CFO and fixed-point error on held-out cases","Export a bounded, deployable correction chain"],
    math:"The received signal model combines frequency offset, IQ imbalance, channel response, delay, clipping and noise. Each compensator targets a specific distortion; low EVM alone does not prove stability or embedded deployability.",
    evidence:"Reproducible software reference experiments and fixed-point checks",
    caution:"The web runtime demonstrates the certified lightweight chain, not every block in the full research framework."
  },
  "microwave-signal-loss-prediction": {
    question:"Can weather and recent link behavior help predict the next hour's microwave attenuation?",
    plain:"A linear regression takes rainfall, temperature, wind and lagged loss as predictors of the following hour's attenuation. A chronological data split tests whether learned relationships carry forward in time rather than merely fitting the same period.",
    steps:["Define RF link-budget quantities and synthetic hourly samples","Construct weather and historical-loss predictor vectors","Fit and test the regression without future-information leakage","Inspect MAE, RMSE, R² and coefficient sensitivity"],
    math:"Free-space loss is a deterministic geometric baseline. The statistical model predicts additional time-varying attenuation; the coefficients need not represent physical causation when predictors are correlated.",
    evidence:"Held-out evaluation on a synthetic hourly dataset",
    caution:"Reported forecasting accuracy is not field-measured microwave-link performance."
  },
  "csrr-microwave-dielectric-sensor": {
    question:"How can a resonator infer how strongly a sample stores electromagnetic energy?",
    plain:"A sample near the CSRR changes the local electric-field loading. This shifts and reshapes a transmission resonance measured as S21. A calibrated feature model estimates effective permittivity from the resulting response.",
    steps:["Model unloaded CSRR geometry and sample-induced capacitance","Sweep dielectric loading in compact and full-wave models","Extract resonant frequency, depth, width and slope from S21","Calibrate the inverse estimate and evaluate held-out cases"],
    math:"The LC approximation predicts that added capacitance lowers resonant frequency. Full-wave perturbation shows that the actual sensitivity depends on electric-field overlap, loss and sample placement.",
    evidence:"Equivalent-circuit and CST/MATLAB simulation; no calibrated fabricated-sensor dataset",
    caution:"Effective permittivity is not a unique chemical fingerprint."
  },
  "gps-receiver-rtl-sdr": {
    question:"How can raw GPS L1 IQ samples become a satellite-based position estimate?",
    plain:"The receiver searches for satellite PRN codes and Doppler shifts, maintains code/carrier tracking, decodes navigation data, then estimates pseudoranges and receiver position. Sample timing and clock bias are essential throughout.",
    steps:["Acquire satellite codes and Doppler from recorded IQ","Track code delay and carrier with DLL/PLL discriminators","Decode navigation messages and reconstruct satellite states","Solve pseudoranges for receiver position and clock bias"],
    math:"Correlation identifies code phase and Doppler; pseudoranges combine geometric distance, receiver/satellite clock offsets and propagation terms. Position requires an overdetermined, geometry-aware fit.",
    evidence:"Controlled offline receiver-chain validation",
    caution:"The reported position error belongs to the controlled validation case, not a certified general-purpose field receiver."
  },
  "luxmeter": {
    question:"How does a light-sensitive electronic signal become an estimate in lux?",
    plain:"A light detector changes electrical current or resistance with illumination. An interface circuit and ADC sample that signal. Calibration against a photometric reference maps digital readings to illuminance rather than treating raw ADC counts as lux.",
    steps:["Condition the light sensor and define the ADC reference","Convert ADC counts to an electrical measurement","Fit or apply the calibrated sensor-to-lux relationship","Filter samples and evaluate repeatability and uncertainty"],
    math:"ADC conversion is a voltage measurement, while lux is spectrally weighted photometry. Sensor wavelength sensitivity, geometry and calibration are required to connect these quantities.",
    evidence:"Built introductory microcontroller prototype",
    caution:"No traceable photometric accuracy or laboratory uncertainty budget is claimed."
  },
  "100wpa": {
    question:"How can a 100 W-class RF platform cover 0.1–10 GHz without forcing one PA across the entire band?",
    plain:"The design separates the wide operating range into dedicated GaN amplifier modules. Each band receives its own devices, matching, combining, bias and thermal choices; a shared controller manages enables and protection.",
    steps:["Partition the RF band and select amplifier device families","Model load-pull, gain, stability, matching and output combining","Develop RF boards plus common bias/monitoring control","Check PCB rules and analytical tolerance before RF bench validation"],
    math:"Power-added efficiency ties RF output to DC power. Coherent combining depends on branch amplitude, phase and combiner loss. Thermal and stability conditions are constraints, not optional post-processing.",
    evidence:"PCB fabrication-release/DRC and analytical tolerance evaluation",
    caution:"100 W is a design target; a calibrated wideband high-power measurement has not established it."
  },
  "cem-computable-electromagnetic-medium": {
    question:"Can multipath propagation supply memory and computation before conventional digital processing?",
    plain:"Delayed replicas of a signal create a temporally structured electromagnetic state. Multiple observations and a nonlinear feature map form a reservoir; a trained linear readout recovers past inputs or solves nonlinear benchmarks.",
    steps:["Define propagation paths and receiver observation channels","Construct nonlinear, time-lagged reservoir-state vectors","Train a regularized readout on designated sequences","Measure memory capacity, effective rank and task error"],
    math:"Multipath convolution creates memory. Singular-value structure measures whether observations bring independent dimensions, while readout regularization controls the inverse problem.",
    evidence:"GNU Radio and numerical reservoir-computing benchmarks",
    caution:"Benchmark success does not imply that arbitrary radio channels implement useful computation; hardware, calibration and energy gains remain unproven."
  },
  "entropy-vna": {
    question:"Can programmed random signals reveal an RF network's complex behavior through covariance?",
    plain:"The excitation statistics are deliberately changed and the output covariance is observed. A lifted inverse model links these measurements to a complex transfer operator; the key limitation is whether phase and delay are identifiable from the selected observations.",
    steps:["Program structured stochastic excitations and reference states","Measure input/output covariance and estimate noise contribution","Solve an identifiability-aware inverse model for the network","Compare recovered delay/S-parameters with coherent calibration"],
    math:"Ry = H Rx Hᴴ + Rn loses certain phase information without additional structure. Cross-covariance, programmed excitation diversity and references are needed to distinguish otherwise equivalent operators.",
    evidence:"Mathematical and computational system-identification research",
    caution:"Comparison against calibrated VNA standards and physical two-port measurements is still required."
  },
  "lpda-antenna": {
    question:"How can a single directional antenna cover 2.4–5.8 GHz?",
    plain:"A log-periodic array scales successive dipole lengths and spacings. Different parts of the array become active at different frequencies while the boom/feed geometry controls impedance and end-fire radiation.",
    steps:["Choose log-periodic scaling and spacing factors","Build the balanced twin-boom and feed model","Simulate current distribution, S11, VSWR and gain across the band","Assess mounting, cables and fabricated VNA/pattern validation"],
    math:"The scale factor τ sets neighboring-element size ratios; the spacing factor σ controls element separation. Active-region migration is what makes wideband behavior physically possible.",
    evidence:"CST full-wave simulated antenna performance",
    caution:"Reported matching and gain require confirmation on the manufactured antenna and mechanical installation."
  },
  "morpheus": {
    question:"Can an active surface make an object's radar-scattering response resemble a chosen virtual target?",
    plain:"A modeled active shell adds a controllable field to the real object's scattered field. An inverse solver computes cell commands that approximate a chosen complex target response over specified angles, frequencies and polarizations.",
    steps:["Define physical-object and virtual-target scattering operators","Calibrate the influence of each active shell cell","Solve regularized field-compensation commands","Project onto finite control states and test residuals and failures"],
    math:"The required correction is a difference between complex scattering fields. Singular values reveal which targets are controllable; regularization reduces noise amplification and unrealistic command energy.",
    evidence:"Computational forward/inverse and Monte Carlo studies",
    caution:"No fabricated active shell or radar-range demonstration is claimed; results are limited to the modeled observation basis."
  },
  "rf-filter-ai-synthesizer": {
    question:"Can a neural network recover filter settings from a complex frequency response?",
    plain:"A generated filter response supplies magnitude and unwrapped phase at ordered frequency points. A one-dimensional CNN learns an inverse map to center-frequency and bandwidth parameters, which are then converted back to engineering units.",
    steps:["Generate labeled synthetic response curves over the parameter domain","Normalize magnitude/phase channels and regression targets","Train and evaluate a one-dimensional CNN on held-out responses","Report parameter errors in MHz and test measured-domain transfer"],
    math:"Convolution exploits local structure along frequency. The learned bandwidth parameter is defined by the synthetic transfer function and must not be confused automatically with its conventional 3 dB bandwidth.",
    evidence:"Synthetic-model training and application demonstration",
    caution:"Quoted RMSE ranges are expected values, not certified fixed-seed benchmark results."
  },
  "rfshield-lpf": {
    question:"How can a PCB low-pass filter pass 108–500 MHz while rejecting higher-frequency energy?",
    plain:"A seventh-order lumped filter is synthesized and then rebuilt with real component and PCB parasitics. Transmission-line sections, launches and manufacturing tolerances are included before releasing board files.",
    steps:["Synthesize a Chebyshev prototype and scale its L/C values","Cascade lumped and distributed elements using network matrices","Optimize the PCB-aware response and run tolerance sweeps","Check fabrication files and plan S-parameter bench tests"],
    math:"Prototype coefficients map to actual inductors and capacitors through impedance and frequency scaling. ABCD matrices are converted into S-parameters to quantify passband insertion and return loss.",
    evidence:"Circuit/PCB-aware analysis, tolerance study and completed DRC",
    caution:"Predicted insertion loss and harmonic rejection remain to be measured on a fabricated board."
  },
  "spectra-stm32": {
    question:"How can an embedded RF monitor detect meaningful changes without mistaking sensor faults for signals?",
    plain:"Detector channels feed an STM32 baseline model. Per-band means, variances and occupancy estimates adapt to normal conditions; the system produces an anomaly score, interpretable reasons and confidence conditioned on system health.",
    steps:["Calibrate RF detector channels and acquire valid samples","Maintain statistics and freeze/guard learning when appropriate","Build explainable anomaly evidence and confidence terms","Log events and test detection with controlled RF injections"],
    math:"Online mean/variance updates avoid retaining full raw histories. Adaptive thresholds depend on baseline dispersion; confidence must decrease when learning maturity or hardware validity is insufficient.",
    evidence:"Embedded software build and memory-footprint verification",
    caution:"Build success is not RF detection accuracy, field reliability or a completed hardware validation."
  },
  "solar-power-generation": {
    question:"How can a photovoltaic source deliver useful regulated energy as sunlight and temperature change?",
    plain:"A panel has a nonlinear current-voltage characteristic and a moving maximum-power point. A DC converter and MPPT controller should adjust operation while respecting current, thermal, protection and load requirements.",
    steps:["Select a specific panel and measure or model its I–V/P–V curves","Choose a DC converter topology and switching components","Implement MPPT, energy-storage and protection behavior","Measure efficiency, ripple, tracking dynamics and temperature"],
    math:"The one-diode model predicts the panel response; dP/dV = 0 identifies the ideal maximum-power point. Converter duty-cycle equations connect the controller to the electrical operating point.",
    evidence:"Engineering study and PCB/power-flow architecture work",
    caution:"A defined converter build, verified efficiency curve and outdoor energy-yield measurements are not yet documented."
  },
  "vanta": {
    question:"Can the nonlinear artifacts of an SDR receiver be treated as repeatable information?",
    plain:"An RTL-SDR is deliberately observed over controlled gain and input conditions. Compression, intermodulation and spectral redistribution form a state-dependent signature that may support inference if it is repeatable and robust to drift.",
    steps:["Record hardware captures over calibrated gain/input conditions","Identify fundamentals, IM3 products and compression regions","Build artifact features and characterize state separability","Test repeatability, drift and holdout-scene generalization"],
    math:"A complex nonlinear polynomial predicts intermodulation terms. IM3 intercept concepts describe weak nonlinearity but break down in compression; repeatability matters more than an isolated striking spectrum.",
    evidence:"Real RTL-SDR V4 captures plus separate numerical consistency checks",
    caution:"Measurements are device- and setup-specific; numerical agreement is not a substitute for calibrated absolute RF accuracy."
  },
  "vivaldi-antenna-balun": {
    question:"How do a wideband Vivaldi antenna and its balun form a coherent two-channel RF front end?",
    plain:"A tapered-slot antenna requires a balanced feed; the balun converts a 50 Ω single-ended path to differential excitation. A pair of such antennas can estimate arrival direction from calibrated inter-channel phase.",
    steps:["Synthesize the exponential tapered-slot antenna geometry","Design the 50 Ω-to-100 Ω balanced transition and PCB feed","Simulate S11, current, patterns, efficiency and coupling","Calibrate paired channels and quantify phase/angle ambiguity"],
    math:"Taper geometry controls broadband slot radiation. Phase interferometry relates arrival angle to wavelength and antenna spacing, but phase wrapping makes unambiguous direction inference frequency- and spacing-dependent.",
    evidence:"CST lossy-model results and fabrication design outputs",
    caution:"Physical balun common-mode behavior, pair calibration and angle accuracy are not yet independently measured."
  },
  "passbridge": {
  "question": "Can a passive, wind-deformed metal aperture redirect a 5.5 GHz radio link around an assumed line-of-sight obstacle?",
  "plain": "A transmitter points toward a metallic panel and a second receiver collects energy reflected toward it. No amplifier or power supply is located in the panel. The engineering record connects structural displacement, polarization-resolved scattering, a bistatic power budget and a simplified OFDM test.",
  "steps": [
    "Specify the blocked direct path and two 500 m clear reflector legs",
    "Simulate wind-loaded metal sheets in COMSOL and reconstruct the deformed coated geometry",
    "Sweep 75 wind/pointing configurations with CST SBR, preserving 150 TE/TM fields",
    "Calculate receiver-angle bistatic RCS and two-segment power and SNR",
    "Use numerical SNR in 20 MHz QPSK-OFDM packet trials and document limitations"
  ],
  "math": "A large finite-conductivity sheet redistributes incident energy by coherent surface scattering. The phase response varies with panel tilt and deformation. The received power scales with bistatic RCS and both path distances, not with any active reflector gain.",
  "evidence": "COMSOL structural simulation, 75 CST SBR models/150 TE/TM complex exports, Python link calculations and MATLAB OFDM AWGN simulation",
  "caution": "The −75.9011 dBm and 26 Mbit/s figures describe conditional numerical predictions. Mesh convergence, calibrated RCS comparison, material characterization and outdoor testing are outstanding."
},
  "half-wave-dipole-antenna": {
  "question": "How can a practical tubular dipole retain high radiation efficiency across a useful UHF impedance band?",
  "plain": "The project studies a center-fed copper dipole and its coaxial feed assembly using numerical electromagnetic analysis and mechanical documentation.",
  "steps": [
    "Define the analytical dipole reference and evaluation band",
    "Represent the complete assembly in the electromagnetic model",
    "Evaluate impedance response and nominal-frequency radiation",
    "Archive the CAD, simulation results and technical report"
  ],
  "math": "The port reflection coefficient describes impedance mismatch; the radiation pattern and efficiency independently characterize the electromagnetic response. Realized gain includes mismatch and material losses.",
  "evidence": "Full-wave electromagnetic simulation and mechanical CAD documentation",
  "caution": "The published numerical performance has not yet been confirmed by physical prototype measurements."
},
"vhf-uhf-15w-pa": {
  "question": "How can a cost-effective 2-layer FR-4 amplifier deliver 10–13 W across 70–540 MHz directly from a low-level SDR?",
  "plain": "Instead of forcing one transformer-coupled stage across three octaves, the design pairs a 2-stage wideband SDR driver with two cold-switched final PA paths—a broadband 70–240 MHz stage and a 100% ferrite-free 240–540 MHz stage.",
  "steps": [
    "Establish Bode-Fano matching, ferrite flux, and device SOA limits across 70–540 MHz",
    "Synthesize the 2-stage driver and dual-band final stages in Keysight ADS 2025",
    "Audit drain voltage margins, fail-safe biasing, thermal derating, and cold-switching via PDR/CDR",
    "Implement and verify the 2-layer 0.8 mm FR-4 RF PCB to 0 ERC/DRC errors and warnings"
  ],
  "math": "Unconditional stability (K > 1), load-line voltage/current headroom, and 0.8 mm microstrip ground-return continuity govern whether a 45 dB cascade amplifies cleanly without oscillating.",
  "evidence": "Keysight ADS 2025 S-parameter & 5th-order Harmonic Balance verification, Red-Team PDR/CDR, and 0-error/0-warning KiCad 9 fabrication release",
  "caution": "Published RF power, PAE, and harmonic figures are ADS 2025 simulations pending staged hardware bring-up; Band 1 over-the-air use requires an external sub-band LPF."
},
"minibda-rf-r2": {
  "question": "How do you architect a single 6-layer bench platform to evaluate six independent LTE DL/UL bi-directional amplifier chains with controlled impedance and telemetry?",
  "plain": "MiniBDA RF R2 places three pairs of wideband RF chains (intended for B28/B20, B8, and B3) on one 142 × 192 mm 6-layer PCB. Each path cascades a digital step attenuator, three gain blocks, a power amplifier, and a Schottky power detector routed through an analog mux.",
  "steps": [
    "Partition the 142 × 192 mm board into six independent wideband paths (J104→J115) with isolated L2/L5 ground planes",
    "Cascade PE43711B-Z, 3× ADL5611, TQP7M9104, and BAT15-03W detection per path with 74HC4052 muxed telemetry",
    "Verify the KiCad 9.0.7 schematic and 6-layer PCB to 0 DRC violations, 0 unconnected pads, 0 footprint errors, and 0 ERC errors/warnings",
    "Package CAM review Gerbers, Excellon drill files, BOM, pick-and-place coordinates, and four CST Studio Suite antenna models"
  ],
  "math": "Friis cascaded noise figure, OFDM/LTE PAPR peak-power headroom (+33 dBm peak at +20 dBm avg / 3 dB loss / 10 dB PAPR), and Barkhausen antenna-isolation stability (L_iso > G_BDA + M_stability) govern system viability.",
  "evidence": "KiCad 9.0.7 CLI DRC/ERC sign-off (0/0), review CAM package, technical review report, and four CST Studio Suite antenna models",
  "caution": "Design review and quotation stage only — NOT production-released. External duplexers/diplexers, per-band PA matching, shielding cans, and fabricator DFM remain open before live antenna operation."
},
"uwb-drgh-218": {
  "question": "How can a closed pyramidal Double-Ridged Guide Horn achieve continuous ≤ −10 dB matching and >90% radiation efficiency across 2–18 GHz (9:1) using 100% real lossy metals and zero cavity absorbers?",
  "plain": "UWB-DRGH-218 pairs a Burns–Leuchtmann–Vahldieck cylindrical back-cavity with an exact 50.0 Ω SMA coaxial launcher fully enclosed inside a 4.41 mm aluminum ridge, transitioning smoothly via an exponential+linear flare to a 110 × 82 mm aperture.",
  "steps": [
    "Synthesize double-ridged waveguide cutoffs (TRM) and exact 50.01 Ω PTFE SMA launcher (D_out = 4.25 mm)",
    "Model the cylindrical back-cavity and flared ridges in CST Studio Suite 2025 using real Al 6061, Brass, Cu, and PTFE (zero PEC)",
    "Run 5-variable Nelder–Mead full-wave optimization to eliminate cavity notches and achieve 96.0% ≤ −10 dB coverage",
    "Verify 3D Realized Gain (4.78–17.97 dBi), power-balance efficiencies, Smith Chart, and export CNC STEP/DWG/CSV files"
  ],
  "math": "Transverse resonance governs single-mode bandwidth, coaxial enclosure (s_ridge > D_out) eliminates lateral slot cavity modes, and Hammerstad–Bekkadal surface roughness sets the Ra ≤ 0.8 µm CNC finish requirement at 18 GHz.",
  "evidence": "Full-wave CST Studio Suite 2025 lossy-metal simulations, 5-variable optimization log, 3D STEP solid, 4-view AutoCAD DWG, and 101-point Wire-EDM CSV",
  "caution": "All reported RF metrics are full-wave CST Studio Suite 2025 simulations with realistic finite-conductivity metals; CNC fabrication and VNA/anechoic-chamber measurements are the next experimental step."
},
"openvnf-18g": {
  "question": "How can an open-source 10 MHz–18 GHz vector near-field EMC probe achieve −60.98 dB E-to-H isolation, >22 GHz loop SRF, and IEC/IEEE calibration traceability on standard 0.80 mm four-layer FR4?",
  "plain": "OpenVNF-18G (FREKDAL) pairs a 0.85 mm differential shielded stripline H-loop with a via-isolated Ez monopole on standard JLC04081H-3313 0.80 mm FR4 (OSP finish) alongside an L2-voided 50 mm L1→L3 calibration microstrip and 2x-Thru de-embedding coupon.",
  "steps": [
    "Synthesize the differential virtual-ground H-loop (SRF ≈ 22.0 GHz), causal FR4 dispersion, and Hammerstad rough-copper conductivity (σ_eff = 1.726×10⁷ S/m)",
    "Verify the 5-port model in CST Studio Suite 2025 (0.019 dB mesh convergence @ 18 GHz, −60.98 dB Ez–H isolation, 0.99064 passivity) and cross-check with Keysight ADS 2025 (0.036 dB agreement)",
    "Generate 0-DRC KiCad 9.0 PCBs, 10-layer JLCPCB Gerber ZIPs, cropped vector PDFs, and the 3D-printable OpenSCAD ferrite handle",
    "Validate 2x-Thru VNA de-embedding under uncorrelated −110 dB noise, 2×2 calibration matrix conditioning (κ = 1.0592), GUM uncertainty, and publish the full IEEE manuscript"
  ],
  "math": "Midpoint virtual ground doubles differential loop SRF to ~22.0 GHz, a 12-via ground isolation fence suppresses Ez–H crosstalk to −60.98 dB, and 2x-Thru de-embedding cancels coax cable and glass-weave phase skew to 45.4 dB median CMRR at 18 GHz.",
  "evidence": "Converged 5-port CST Studio Suite 2025 .s5p matrix, Keysight ADS 2025 netlist, 0-DRC KiCad 9.0 Gerbers, OpenSCAD handle, Python verification scripts, and IEEE DOCX/PDF manuscript",
  "caution": "All S-parameters, isolation, and ESR_H figures are converged full-wave CST 2025 and ADS 2025 simulations with realistic lossy copper and FR4; physical VNA bench characterization after PCB fabrication is the next experimental step."
},
"lband-antenna": {
  "question": "How can an open-source 1.52–1.71 GHz planar RHCP satellite antenna achieve >90% radiation efficiency and ~8.6 dBic system gain on cheap, lossy 2-layer FR-4 at only 18 mm thickness?",
  "plain": "FREKDAL pairs a 6×6 air-cavity AMC metasurface (9 mm air gap) inside a shallow 18 mm copper-lined FR-4 cavity with a symmetric crossed bowtie dipole driven by a 90° SMD hybrid and two 1:1 baluns.",
  "steps": [
    "Verify the via-less AMC unit cell in CST 2025 (f0 = 1.626 GHz, 32.4% ±90° phase band, −0.64 dB loss on lossy FR-4, 0 PEC)",
    "Simulate the full 3D Gerber-synced 0.035 mm copper model across 3 FR-4 tolerance corners (εr = 4.20, 4.35, 4.60) with >99.92% closed power balance",
    "Cascade the CST S-parameters with TTM/Anaren X3C14F1-03S and Johanson 1720BL15B0050 losses/imbalances (7.59–8.66 dBic, 0.92–1.30 dB AR)",
    "Release 4 Red Team audited JLCPCB 2-layer Gerber ZIPs, a 5-page vector Gerber PDF, BOM, and RHCP assembly/VNA guide"
  ],
  "math": "Air-cavity inductance expands AMC ±90° phase bandwidth to 32.4% while keeping dielectric loss under 0.65 dB, and the 168×168×18 mm shallow cavity drives aperture efficiency near the 10.13 dBi uniform limit.",
  "evidence": "5 full-wave CST Studio 2025 models with results, 4 JLCPCB Gerber+Drill ZIPs, 5-page vector PDF, Python build/co-sim scripts, and BOM/assembly guide",
  "caution": "Core 3D EM metrics are verified in CST 2025 with 0 PEC and lossy FR-4, while SMD feed-network effects are evaluated via datasheet co-simulation; physical VNA S11 and Spinning-Linear AR measurements after PCB fabrication are the next step."
},
"quad-port-multi-band-rhcp-gnss-antenna": {
  "question": "How can a ~$14.50 open-hardware GNSS antenna on lossy 0.8 mm FR-4 achieve continuous < -15 dB active return loss and >95% radiation efficiency across all L5, L2, E6, L1, and G1 bands without PEC?",
  "plain": "FREKDAL replaces narrowband stacked patches and heavy CNC aluminum choke rings with a frequency-independent 4-arm 64° bowtie suspended 42 mm above a dual-band concentric air-gap EBG choke-ring, fed via four 42 mm 75 Ω RG-179 native quarter-wave transformers.",
  "steps": [
    "Model the 3-PCB air-gap 4-arm 64° bowtie + 16-via dual-band EBG choke-ring in CST 2025 with zero PEC (1 oz annealed copper, lossy FR-4 tan δ = 0.02, lossy 2.1 pF Rs = 0.7 Ω 0603 SMD capacitors)",
    "Verify 666 MHz continuous -15 dB active RHCP bandwidth (1.1344–1.8000 GHz), worst-case S11 = -17.81 dB, VSWR 1.088–1.295, and 95.6–96.7% radiation efficiency",
    "Resolve the 105 Ω antenna-to-50 Ω feed transition cleanly using 4× 42 mm 75 Ω RG-179 PTFE coax lines as built-in λg/4 impedance transformers (75²/105–114 ≈ 49.3–53.6 Ω)",
    "Pass an independent Red-Team Gerber audit and release 3 JLCPCB-ready FREKDAL Gerber ZIPs (F.Cu, B.Cu, F.Mask, B.Mask, SilkS, Edge.Cuts, PTH/NPTH drills) and full assembly guide"
  ],
  "math": "Single-plane 64° bowtie geometry produces flat ~105 Ω resistance across 1.13–1.80 GHz; air suspension keeps >95% of electric field out of lossy FR-4; and 42 mm 75 Ω RG-179 coax natively transforms 105 Ω to ~50 Ω.",
  "evidence": "Zero-PEC CST Studio Suite 2025 3D model, parametric Python build/matching scripts, full 1D electrical audit JSON, 3 Red-Team audited FREKDAL Gerber ZIPs, BOM, and VNA/RTK test protocol",
  "caution": "1D active S11, VSWR, and radiation efficiency are full-wave verified in CST 2025; 3D RHCP farfield (Gain, AR, XPD, FBR), Phase Center (PCO/PCV), feed-network co-simulation, and EBG ablation benchmarks are documented as pending design targets."
},
"serrated-yagi-uda": {
  "question": "How can a handheld 146/435 MHz LEO satellite Yagi-Uda antenna cut 2 m wingspan by 23%, integrate a 10 W+ diplexer, and cost $5.78 to build on standard 1.6 mm FR-4?",
  "plain": "FREKDAL etches comb-loaded slow-wave serrated 146 MHz elements and a 90° orthogonal 435 MHz Cross-PCB OWA array onto standard 1.6 mm FR-4, integrating printed Hairpin matches, a 4-component 10 W+ Butterworth diplexer, and a CG-balanced 3D-printable IP65 pistol grip.",
  "steps": [
    "Design periodic 18 mm comb-loaded slow-wave 146 MHz FR-4 elements (6 mm spine, 6 mm slot >> 1.6 mm FR-4) to shrink driven wingspan to 74.2 cm (-23%) while preserving 92.54% radiation efficiency",
    "Pair with a 90° orthogonal slot-and-tab 435 MHz Cross-PCB Yagi array achieving -77.9 dB / -74.4 dB band-to-band isolation and eliminating 3rd-harmonic coupling",
    "Verify 8.33 dBi / 6.34 dBi gain, -20.31 dB return loss, and 5.5 MHz / 18.0 MHz bandwidths in CST Studio Suite 2025 with zero PEC and real lossy FR-4",
    "Integrate a 10 W+ 4-component Butterworth diplexer behind a single SMA port and release full Gerbers, vector technical drawing PDF, IP65 CAD, and IEEE Std 149-2021 NanoVNA test guide"
  ],
  "math": "Periodic comb teeth lower phase velocity vp along the 146 MHz elements while wide 6 mm air slots keep >94% of electric field in air (<0.20 dB dielectric loss), and orthogonal Cross-PCB polarization suppresses 3rd-harmonic coupling below -74 dB.",
  "evidence": "Zero-PEC CST Studio Suite 2025 model, dual-panel RS-274X Gerbers, vector technical drawing PDF, 3D-printable IP65 hub/grip CAD, $5.78 BOM, and Red Team verification record",
  "caution": "Full-wave EM performance and diplexer response are verified in CST 2025 with lossy FR-4 and zero PEC; physical NanoVNA S11 and live LEO satellite pass measurements after fabrication are the next milestone."
}
});
