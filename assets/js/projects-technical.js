window.PROJECT_TECHNICAL = {
  "csrr-microwave-dielectric-sensor": {
    "decisions": [
      {
        "decision": "Start with equivalent capacitance",
        "rationale": "A three-dimensional liquid volume can force dense meshes; the compact study establishes sensitivity at very low computational cost.",
        "tradeoff": "The equivalent capacitor cannot capture fringing, loss tangent, volume distribution, or fixture details, so it is not the final evidence."
      },
      {
        "decision": "Use multiple curve features",
        "rationale": "Permittivity and loss can alter frequency, depth, width, and slope together.",
        "tradeoff": "A richer vector improves model capacity but increases the need for careful scaling, feature stability, and leakage-free validation."
      },
      {
        "decision": "Report effective permittivity, not chemical identity",
        "rationale": "Different substances may generate similar dielectric responses at one band and temperature.",
        "tradeoff": "The claim is narrower but scientifically correct and directly tied to the calibrated observable."
      }
    ],
    "theory": [
      {
        "equation": "fr ≈ 1 / (2π√(Lr(Cr + Csample)))",
        "explanation": "Additional dielectric loading stores more electric energy and raises effective capacitance. With inductance approximately fixed over a small perturbation, increasing capacitance lowers the resonant frequency monotonically.",
        "title": "Loaded resonator frequency",
        "variables": "Lr and Cr describe the unloaded resonator; Csample is the incremental electric-field loading caused by the sample.",
        "why": "The LC model gives a physically interpretable sensitivity direction and permits fast parameter screening before expensive three-dimensional meshing."
      },
      {
        "equation": "Δf/f₀ ≈ −(1/2) · [∫Δε|E|² dV / ∫(ε|E|² + μ|H|²) dV]",
        "explanation": "Frequency shift is governed by overlap between the material and stored electric energy, not only bulk permittivity. Placement, volume, and field confinement therefore affect sensitivity.",
        "title": "Cavity-perturbation interpretation",
        "variables": "Δε is the permittivity change in the sample volume; E and H are unperturbed fields; f₀ is the reference resonance.",
        "why": "This relationship explains why the sample must be positioned consistently in the high-electric-field region and why calibration cannot be transferred blindly to another fixture."
      },
      {
        "equation": "QL = fr / BW₋₃dB",
        "explanation": "Quality factor summarizes energy storage relative to total loss. Dielectric loss, conductor loss, radiation, and external coupling all affect the measured loaded value.",
        "title": "Loaded quality factor",
        "variables": "fr is the identified resonance and BW₋₃dB is the bandwidth between the half-power points around the notch.",
        "why": "Frequency shift alone may not capture lossy materials. Q and notch-depth features add information about damping and coupling behavior."
      },
      {
        "equation": "S21(f) = b₂/a₁ | a₂=0,   notch depth = 20log₁₀|S21(fr)|",
        "explanation": "At resonance, energy couples strongly into the CSRR and through transmission falls, producing a band-stop notch. Frequency, depth, and shape jointly reflect loading.",
        "title": "Two-port transmission evidence",
        "variables": "a₁ is the incident wave at port 1 and b₂ is the transmitted wave at port 2 with port 2 matched.",
        "why": "S21 is directly measurable with a calibrated VNA and maintains continuity between numerical calibration and a future fabricated sensor."
      },
      {
        "equation": "ε̂r(x) = (1/B) Σᵦ Tᵦ(x)",
        "explanation": "Each tree partitions the feature space with nonlinear thresholds. Averaging reduces variance and can model interactions between resonance position, bandwidth, depth, and slopes without assuming a global polynomial.",
        "title": "Bagged regression trees",
        "variables": "x is the extracted feature vector; Tᵦ is a regression tree fitted to a bootstrap sample; B is the number of trees.",
        "why": "The calibration relationship can be nonlinear and feature interactions are expected. Bagging offers flexible regression while remaining practical for the available simulated dataset."
      }
    ],
    "workDone": [
      "The sensing structure was formulated as a continuous microstrip transmission line coupled to a complementary split-ring resonator. The electric field concentrated around the CSRR gap makes the resonance sensitive to the capacitance introduced by a material under test. A compact lumped-element study was used first to establish sensitivity and direction of shift, after which the geometry was evaluated through full-wave S-parameter sweeps.",
      "Effective relative permittivity was swept from 1.0 to 10.0 in 0.1 increments under controlled geometry. Each S21 trace was exported with traceable parameters and normalized units. The processing stage identified the resonance and extracted eleven descriptors, including resonant frequency, shift from reference, notch depth, −3 dB bandwidth, loaded-Q estimate, integrated curve measures, local slopes, and distribution statistics.",
      "The extracted feature matrix was mapped to effective permittivity with a bagged regression-tree ensemble. Cross-validation changed with dataset size: leave-one-out was used for small trace sets and bounded k-fold validation for larger sets. The result is a complete CST-to-MATLAB calibration path that retains the equivalent-circuit interpretation while allowing a nonlinear estimator to absorb interactions between resonance features."
    ],
    "workflow": [
      {
        "text": "Sweep equivalent gap capacitance and confirm the expected resonance movement before committing to full-wave simulations.",
        "title": "Establish the compact model"
      },
      {
        "text": "Define substrate, metallization, ports, sample volume, mesh controls, frequency range, and open-boundary assumptions.",
        "title": "Lock geometry and boundaries"
      },
      {
        "text": "Change only the intended loading parameter, export every response, and encode the ground-truth value in metadata.",
        "title": "Run a traceable permittivity sweep"
      },
      {
        "text": "Accept supported export formats, convert frequency units, sort samples, remove invalid rows, and verify coverage of the resonance.",
        "title": "Normalize S-parameter data"
      },
      {
        "text": "Calculate resonance, shift, notch, bandwidth, Q, area, slopes, and curve statistics with defined edge-case handling.",
        "title": "Extract physically motivated features"
      },
      {
        "text": "Fit the bagged ensemble inside each fold and report RMSE, MAE, R², maximum error, and predicted-versus-true plots.",
        "title": "Train and cross-validate"
      },
      {
        "text": "Define fixture calibration, sample placement, temperature control, repeatability, and material-reference requirements for hardware validation.",
        "title": "Prepare the measurement gate"
      }
    ]
  },
  "engram": {
    "decisions": [
      {
        "decision": "Use a dual-polarized 16 × 16 aperture",
        "rationale": "The dimensionality is large enough to create spatial diversity and multiple stored states while remaining computationally inspectable at cell level.",
        "tradeoff": "More controllable cells increase field-shaping freedom but also increase channel acquisition, calibration, coupling analysis, command routing, and hardware complexity."
      },
      {
        "decision": "Constrain every cell to 2-bit phase control",
        "rationale": "Four phase states form a credible programmable-surface control model and make each stored engram finite and directly encodable.",
        "tradeoff": "The state is robust and compact, but quantization reduces the optimum coherent sum and can enlarge the focal region or sidelobes."
      },
      {
        "decision": "Separate recall, focusing, and recognition metrics",
        "rationale": "The three claims answer different questions and should not borrow evidence from one another.",
        "tradeoff": "The validation campaign becomes longer, but the resulting evidence is substantially more defensible."
      },
      {
        "decision": "Treat hardware effects as explicit future gates",
        "rationale": "Mutual coupling, bias networks, synchronization, thermal drift, and calibration cannot be inferred from an ideal numerical aperture.",
        "tradeoff": "The current conclusions remain intentionally bounded to the verified computational model."
      }
    ],
    "theory": [
      {
        "equation": "E(rₘ) = Σₙ hₘₙ aₙ  ⇔  e = H a",
        "explanation": "Maxwell's equations are linear for the modeled passive propagation region, so the total phasor field is the coherent sum of all cell contributions. Both magnitude and phase matter: contributions that arrive in phase increase focal power, while phase error redirects energy or raises sidelobes.",
        "title": "Complex field superposition",
        "variables": "hₘₙ is the complex channel from controllable cell n to observation sample m; aₙ is the commanded complex cell state; e is the synthesized field vector.",
        "why": "The matrix form isolates the environment from the control state. It enables repeatable optimization, fault injection, rank analysis, and scene-to-scene comparison without hiding the electromagnetic mechanism inside a black-box score."
      },
      {
        "equation": "a* = arg minₐ ‖W(Ha − d)‖₂² + λ‖S Ha‖₂²,  aₙ ∈ {1, j, −1, −j}",
        "explanation": "The first term drives the synthesized field toward the target distribution and the second penalizes energy outside it. The four allowed complex values represent 0°, 90°, 180°, and 270° phase commands. The problem is therefore a finite-alphabet inverse design rather than unconstrained least squares.",
        "title": "Discrete phase-constrained synthesis",
        "variables": "d is the desired focal-field template; W weights the focal region; S selects or weights sidelobe samples; λ controls the focus–sidelobe tradeoff.",
        "why": "A continuous solution provides an upper reference but cannot be implemented by a 2-bit surface. Enforcing the alphabet during the design exposes the real quantization penalty and produces a state that can be stored directly as two bits per cell."
      },
      {
        "equation": "ρ(a,b) = |aᴴb| / (‖a‖₂‖b‖₂),   margin = ρstored − max(ρunseen)",
        "explanation": "Normalized correlation measures structural agreement independently of overall amplitude. It is evaluated together with field reconstruction because two states may be similar yet focus differently, or focus similarly while representing different scenes.",
        "title": "Associative recall and discrimination",
        "variables": "a and b are complex state or response vectors; ρ is normalized complex correlation; margin measures separation from the closest nonmatching scene.",
        "why": "Absolute gain alone cannot establish memory. Correlation and classification margin quantify whether the correct archived state is selectively recalled rather than merely producing a high-energy response."
      },
      {
        "equation": "Gf = 10 log₁₀(Pfocus / Preference),   A₋₃dB = ∫Ω 𝟙{P(r) ≥ Pmax/2} dA",
        "explanation": "Peak gain captures coherent concentration, whereas the −3 dB area captures localization. Reporting both prevents a broad high-energy region or an isolated numerical spike from being interpreted as a useful focus.",
        "title": "Focal gain and occupied area",
        "variables": "Pfocus is focal-region power, Preference is the chosen baseline, and A₋₃dB is the physical area within three decibels of the peak.",
        "why": "Memory recovery must preserve the spatial function of the field, not only a scalar maximum. These paired measures directly test that functional requirement."
      }
    ],
    "workDone": [
      "The work began by defining a 5.8 GHz electromagnetic scene in which every addressable aperture cell contributes a complex field to a prescribed observation region. A 16 × 16 dual-polarized surface was represented as a channel matrix whose columns encode the amplitude and phase transferred from each controllable degree of freedom to the field samples. This converts the physical focusing problem into a traceable linear forward model: the environment supplies the channel, the surface supplies a discrete complex command vector, and their product predicts the reconstructed field.",
      "For each scene, a continuous phase solution was first used as a performance reference and then projected onto a realizable four-state phase alphabet. The resulting 2-bit command pattern was stored as the electromagnetic memory state. Recall was evaluated by reapplying that state after cell dropout, random phase perturbation, component tolerance, incomplete observations, target displacement, and changes in the multipath environment. Field gain, focal-area preservation, state similarity, crosstalk, and scene-identification margin were kept as separate outputs so that a visually strong focus could not be mistaken for reliable memory behavior.",
      "The investigation also included controlled readaptation. When the propagation matrix changed, the previous state was treated as an initial condition rather than an unquestioned solution; a new discrete state was calculated and compared with the archived state. This establishes a complete sense–encode–store–recall–verify–readapt cycle and makes the project an electromagnetic memory study rather than a single beam-focusing demonstration."
    ],
    "workflow": [
      {
        "text": "Specify frequency, aperture geometry, polarization channels, observation grid, target region, boundaries, and material assumptions before generating any response.",
        "title": "Define the scene"
      },
      {
        "text": "Record the complex response of each cell at every observation sample and arrange the responses as the channel matrix H.",
        "title": "Assemble the forward operator"
      },
      {
        "text": "Solve the weighted complex-field objective without phase quantization to identify the best achievable response under the chosen model.",
        "title": "Establish a continuous reference"
      },
      {
        "text": "Map the reference phases to the four-state alphabet, evaluate the loss, and refine discrete commands against focus and sidelobe objectives.",
        "title": "Quantize and refine"
      },
      {
        "text": "Store command vectors with scene labels, field responses, operating assumptions, and validation metadata so recall remains traceable.",
        "title": "Archive scene states"
      },
      {
        "text": "Apply dropout, phase noise, tolerance, off-grid displacement, and altered multipath over repeated trials; retain distributions, not only best cases.",
        "title": "Execute robustness trials"
      },
      {
        "text": "Compare recovered gain, area, correlation, and identification margin, then recompute the state when the channel has materially changed.",
        "title": "Verify recall and readaptation"
      }
    ]
  },
  "genesis-dsp": {
    "decisions": [
      {
        "decision": "Represent the receiver as a directed acyclic graph",
        "rationale": "A graph exposes order, connectivity, parameters, and implementation cost, allowing alternative pipelines to be compared under the same contract.",
        "tradeoff": "Feedback synchronization loops require dedicated stateful blocks rather than arbitrary graph cycles."
      },
      {
        "decision": "Replace full-frame mean removal with a causal IIR blocker",
        "rationale": "Streaming certification requires that an output prefix depend only on the corresponding input prefix.",
        "tradeoff": "The blocker has a transient and slightly modifies very-low-frequency content, so pole radius and warm-up must be documented."
      },
      {
        "decision": "Optimize accuracy and deployability separately",
        "rationale": "The most accurate offline candidate may be unstable, non-causal, or too costly for a target processor.",
        "tradeoff": "Multi-objective evaluation may select a marginally less accurate chain with much stronger implementation evidence."
      },
      {
        "decision": "Retain failed stress cases",
        "rationale": "Acceptance failures define the model's operating envelope and guide the next estimator or topology revision.",
        "tradeoff": "The portfolio reports a narrower but more credible capability boundary."
      }
    ],
    "theory": [
      {
        "equation": "r[n] = C{e^(j(2πΔf n/Fs + φ₀)) · (h*s)[n−τ] + d} + w[n]",
        "explanation": "The model composes the principal linear, widely linear, and nonlinear mechanisms seen by a practical complex receiver. Their order matters because clipping after IQ imbalance is not equivalent to clipping before it, and synchronization loops react differently to each combination.",
        "title": "Complex-baseband impairment model",
        "variables": "s[n] is the transmitted waveform; h is the multipath channel; Δf and φ₀ are carrier offset and phase; τ is timing displacement; d is DC; C{·} represents IQ imbalance or clipping; w[n] is noise.",
        "why": "A correction chain can only be meaningfully verified against a stated signal model. Explicit composition makes parameter recovery, stress limits, and failure attribution reproducible."
      },
      {
        "equation": "y[n] = r[n] e^(−j2π f̂Δ n/Fs),   εf = Δf − f̂Δ",
        "explanation": "Multiplication by a complex exponential rotates each sample in the opposite direction of the carrier error. A remaining frequency error appears as a linear phase ramp and degrades coherent averaging, matched filtering, and symbol decisions.",
        "title": "Carrier-frequency correction",
        "variables": "f̂Δ is the estimated correction frequency, Fs is sample rate, and εf is residual CFO.",
        "why": "This operation is causal, numerically simple, and maps directly to a numerically controlled oscillator in embedded hardware."
      },
      {
        "equation": "H(z) = (1 − z⁻¹)/(1 − r z⁻¹),   y[n] = x[n] − x[n−1] + r y[n−1]",
        "explanation": "The zero at z=1 rejects DC while the nearby pole limits attenuation of desired low-frequency content. With r=0.995, the filter uses only current and past samples, so prefix outputs do not change when later samples arrive.",
        "title": "Causal DC blocking",
        "variables": "r is a pole radius close to one; x[n] and y[n] are input and output samples.",
        "why": "Subtracting the mean of a complete capture is effective but non-causal. The IIR blocker preserves streaming deployability and provides an explicit stability condition |r| < 1."
      },
      {
        "equation": "NMSE = Σ|y−s|²/Σ|s|²,   EVMrms = √(Σ|y−s|²/Σ|s|²) × 100%",
        "explanation": "NMSE expresses normalized reconstruction energy; RMS EVM expresses the same residual in an RF-communications convention. BER then tests the downstream discrete decisions rather than waveform proximity alone.",
        "title": "Signal-quality objectives",
        "variables": "s is the aligned reference-symbol vector and y is the corrected estimate.",
        "why": "Using waveform and decision metrics together prevents a low analog error from masking rare bit failures and prevents a zero-BER short run from implying a precisely corrected waveform."
      },
      {
        "equation": "q(x) = sat(round(x·2^F))·2^(−F),   SQNR ≈ 6.02B + 1.76 dB",
        "explanation": "Q3.13 allocates sign/integer headroom and thirteen fractional bits. Every arithmetic stage must be checked for coefficient error, state growth, rounding noise, and saturation rather than quantizing only the final samples.",
        "title": "Fixed-point quantization",
        "variables": "F is fractional-bit count, B is effective word length, and sat(·) enforces the representable signed range.",
        "why": "The selected format balances numerical fidelity with a 16-bit implementation footprint and turns floating-point feasibility into a hardware-relevant result."
      }
    ],
    "workDone": [
      "GENESIS-DSP was developed as a complete receiver-engineering environment rather than a single correction algorithm. A reproducible unit-power QPSK source was pulse-shaped and exposed to controlled carrier-frequency offset, phase rotation, timing displacement, multipath, IQ imbalance, DC offset, additive noise, and optional clipping. Each impairment was parameterized independently, which made it possible to construct known counterexamples and to judge whether a recovered chain corrected the intended mechanism instead of exploiting one nominal waveform.",
      "Signal-processing blocks were expressed as typed graph elements with validated parameters, deterministic serialization, cycle rejection, explicit input/output contracts, and an operation-cost estimate. Valid graphs were evaluated on separated data intervals with NMSE, EVM, BER, residual CFO, stability, causality, and computational burden. Candidate topologies were searched and then deliberately falsified under stronger conditions. A frame-mean DC remover that looked effective offline was rejected for streaming because future samples affected earlier outputs; it was replaced by a causal first-order DC blocker.",
      "After the floating-point chain was accepted, coefficient ranges and internal states were profiled, fixed-point formats were evaluated with saturation behavior, and Q3.13 was selected for the reference chain. The implementation path includes deterministic Python execution, C++17 export, API validation, and a browser-facing IQ interface. This keeps algorithm discovery, numerical verification, and deployable execution under one documented contract."
    ],
    "workflow": [
      {
        "text": "Create deterministic symbols, pulse shaping, seeds, sample rate, and reference labels so every experiment can be replayed.",
        "title": "Generate a controlled waveform"
      },
      {
        "text": "Sweep carrier, timing, channel, IQ, DC, noise, and clipping parameters while keeping ground truth available.",
        "title": "Inject isolated and combined impairments"
      },
      {
        "text": "Instantiate registered blocks, validate ports and parameters, reject cycles, and serialize each topology before execution.",
        "title": "Build valid processing graphs"
      },
      {
        "text": "Estimate parameters on designated regions and retain independent intervals for scoring, falsification, and bit decisions.",
        "title": "Fit without test leakage"
      },
      {
        "text": "Measure NMSE, EVM, BER, residual offsets, arithmetic count, memory, latency, and graph complexity as separate objectives.",
        "title": "Score accuracy and cost"
      },
      {
        "text": "Test prefix causality, bounded input/bounded output behavior, finite outputs, deterministic replay, and severe impairment corners.",
        "title": "Falsify the candidate"
      },
      {
        "text": "Profile ranges, select fixed-point formats, emulate saturation, export code, and compare outputs across runtime implementations.",
        "title": "Convert and cross-check"
      }
    ]
  },
  "gps-receiver-rtl-sdr": {
    "decisions": [
      {
        "decision": "Use FFT-based PCPS for acquisition",
        "rationale": "The search spans many code phases for every Doppler bin, making frequency-domain correlation substantially more efficient.",
        "tradeoff": "FFT block construction and circular-correlation indexing must be handled carefully to avoid code-phase bias."
      },
      {
        "decision": "Keep the absolute sample origin in the state",
        "rationale": "Navigation bit and subframe timing ultimately depend on the same capture index used at acquisition.",
        "tradeoff": "The bookkeeping is stricter, but it prevents plausible tracking outputs from being decoded at the wrong temporal boundary."
      },
      {
        "decision": "Use offline captures for verification",
        "rationale": "Recorded IQ enables deterministic replay, loop inspection, and comparison after algorithm changes.",
        "tradeoff": "It does not demonstrate continuous real-time operation or long-term oscillator behavior."
      }
    ],
    "theory": [
      {
        "equation": "R(τ,fD) = Σₙ r[n] c*[n−τ] e^(−j2πfD n/Fs)",
        "explanation": "For each Doppler hypothesis, carrier wipeoff is followed by circular correlation with the satellite's 1023-chip C/A code. FFT multiplication computes all code phases together, producing a two-dimensional search surface.",
        "title": "Parallel code-phase acquisition",
        "variables": "r[n] is the received IQ sequence; c[n] is a PRN replica; τ is code delay; fD is Doppler; Fs is sample rate.",
        "why": "A serial delay search is expensive at 2.048 MSps. PCPS reduces acquisition cost and provides a clear detection map over physically meaningful delay and frequency bins."
      },
      {
        "equation": "ePLL = atan2(QP,IP),   eDLL = (|E|−|L|)/(|E|+|L|)",
        "explanation": "The Costas discriminator drives residual carrier phase toward zero without depending on navigation-bit sign. The normalized early-minus-late error moves the local code until the prompt arm lies at the correlation peak.",
        "title": "Carrier and code discriminators",
        "variables": "IP and QP are prompt in-phase and quadrature accumulations; E and L are early and late correlator magnitudes.",
        "why": "The paired loops separate carrier dynamics from spreading-code timing and allow coherent integration needed for navigation-bit recovery."
      },
      {
        "equation": "ρi = ‖r − si‖₂ + cδtr − cδti + Ii + Ti + εi",
        "explanation": "The measured code transit time is converted to distance but contains clock and propagation terms. At least four independent satellites are needed to solve three spatial coordinates and receiver clock bias.",
        "title": "Pseudorange observation",
        "variables": "r is receiver position; si is satellite position; δtr and δti are receiver and satellite clock biases; I and T are ionospheric and tropospheric delays.",
        "why": "This equation connects sample/code timing to navigation geometry and makes correction terms and unavoidable error sources explicit."
      },
      {
        "equation": "Δx = (GᵀWG)⁻¹GᵀW(ρ − ρ̂),   xk+1 = xk + Δx",
        "explanation": "The nonlinear range equations are linearized around a current ECEF estimate. Repeated updates converge to receiver position and clock bias when geometry and initialization are adequate.",
        "title": "Iterative least-squares position",
        "variables": "G is the line-of-sight geometry matrix; W is an optional measurement-weight matrix; ρ−ρ̂ is the pseudorange residual.",
        "why": "Gauss–Newton least squares is transparent, standard for code-based positioning, and exposes residuals that can identify a bad satellite observation."
      },
      {
        "equation": "Q = (GᵀG)⁻¹,   PDOP = √(Qxx + Qyy + Qzz)",
        "explanation": "PDOP measures how satellite geometry amplifies pseudorange uncertainty into three-dimensional position uncertainty. It does not measure receiver noise itself.",
        "title": "Dilution of precision",
        "variables": "Q is the geometry covariance factor derived from line-of-sight directions.",
        "why": "Reporting position error without geometry can be misleading. PDOP provides the necessary context for interpreting the solution."
      }
    ],
    "workDone": [
      "The receiver chain accepts recorded or legally generated GPS L1 C/A complex samples at 2.048 MSps and preserves sample-index traceability from file ingestion to navigation decoding. Coarse acquisition searches each satellite PRN over code delay and Doppler using FFT-based parallel code-phase correlation. Candidates are accepted only after peak, secondary-peak, and noise-floor checks so a single large bin does not automatically become a tracked satellite.",
      "Acquired channels are passed to carrier and code tracking. A Costas loop removes residual carrier phase and frequency while an early–prompt–late delay-lock loop keeps the locally generated C/A code aligned with the received spreading sequence. Prompt correlations feed bit synchronization, preamble search, parity checks, subframe identification, and ephemeris extraction. The sample-start index remains part of the timing state because a wrong origin can preserve acquisition yet displace 20 ms navigation bits and six-second subframes.",
      "Transmit time and satellite position are reconstructed from decoded navigation data; pseudoranges are corrected for receiver clock bias and solved iteratively for Earth-centered Earth-fixed position. The archived result reports a 4.8 m position error and PDOP 2.1 under the evaluated capture. The page separates these measured processing results from the restrictions of RTL-SDR clock stability, offline data, and a limited capture environment."
    ],
    "workflow": [
      {
        "text": "Decode the 8-bit sample format, remove file-format ambiguity, preserve absolute sample indices, and verify sample rate and center frequency.",
        "title": "Ingest and normalize IQ"
      },
      {
        "text": "Generate C/A replicas, execute PCPS across frequency bins, and retain detection ratios and acquisition surfaces.",
        "title": "Search PRN and Doppler"
      },
      {
        "text": "Seed carrier NCO, code NCO, and code phase from acquisition; record loop bandwidths and integration time.",
        "title": "Initialize tracking loops"
      },
      {
        "text": "Form prompt bits, locate 20 ms boundaries and preambles, check polarity and parity, and maintain sample-to-GPS-time correspondence.",
        "title": "Recover navigation timing"
      },
      {
        "text": "Parse subframes, validate identifiers and issue-of-data fields, and calculate satellite clock and ECEF position at transmit time.",
        "title": "Decode orbit and clock data"
      },
      {
        "text": "Combine receive time, transmit time, satellite clock, Earth rotation, and available atmospheric corrections.",
        "title": "Form corrected pseudoranges"
      },
      {
        "text": "Iterate weighted least squares, calculate residuals and DOP, reject inconsistent channels cautiously, and compare with reference coordinates.",
        "title": "Solve and inspect position"
      }
    ]
  },
  "luxmeter": {
    "decisions": [
      {
        "decision": "Separate ADC conversion from lux calibration",
        "rationale": "Reference-voltage changes and sensor recalibration affect different layers of the measurement chain.",
        "tradeoff": "The firmware contains more explicit stages, but each source of error is easier to diagnose."
      },
      {
        "decision": "Use empirical calibration",
        "rationale": "Low-cost light-sensitive devices rarely reproduce the photopic response or a perfectly linear transfer function.",
        "tradeoff": "Accuracy is tied to the calibration source, geometry, and covered range."
      },
      {
        "decision": "Apply a short causal average",
        "rationale": "Display noise should be reduced without using future samples or a heavy filter.",
        "tradeoff": "Increasing the window improves stability but slows response to real lighting changes."
      }
    ],
    "theory": [
      {
        "equation": "VADC = NADC · Vref / (2^B − 1)",
        "explanation": "The ADC quantizes an analog voltage into finite codes. One least-significant bit corresponds approximately to Vref/(2^B−1), while reference error directly scales every reconstructed voltage.",
        "title": "ADC conversion",
        "variables": "NADC is the integer converter code; B is ADC resolution; Vref is the converter reference voltage.",
        "why": "Converting through voltage rather than mapping counts directly to lux separates the microcontroller configuration from the sensor calibration."
      },
      {
        "equation": "Vout = Vcc · Rfixed/(Rfixed + Rsensor)  or  Iphoto = Sλ·Ee",
        "explanation": "A light sensor may change resistance or generate current. The analog network converts that response to a measurable voltage, but the polarity and nonlinearity depend on topology.",
        "title": "Sensor-interface relation",
        "variables": "The first form represents a resistive divider; the second represents a photo-current sensor with responsivity Sλ under irradiance Ee.",
        "why": "Keeping both general forms avoids assuming a device type and makes the calibration equation traceable to the actual interface."
      },
      {
        "equation": "Ê = g(VADC; θ),   θ* = arg minθ Σi wi[Ei,ref − g(Vi;θ)]²",
        "explanation": "Calibration minimizes disagreement with known reference points. Log-domain fitting may be useful over wide dynamic range, while lookup interpolation can preserve a measured nonlinearity without imposing a global formula.",
        "title": "Empirical illuminance calibration",
        "variables": "g is the selected calibration curve; θ contains its parameters; Ei,ref are reference lux values; wi are confidence weights.",
        "why": "Lux is a photometric quantity weighted by human visual response; it cannot be inferred accurately from an arbitrary light sensor without empirical calibration."
      },
      {
        "equation": "ȳ[n] = (1/M) Σk=0…M−1 y[n−k]",
        "explanation": "For uncorrelated sample noise, averaging reduces standard deviation approximately by √M. It also adds latency and can blur rapid illumination changes.",
        "title": "Noise reduction",
        "variables": "M is the moving-average length and y[n] is the instantaneous calibrated sample.",
        "why": "A short causal window improves display stability with minimal code and memory while leaving the raw acquisition available for diagnostics."
      },
      {
        "equation": "uE² ≈ (∂g/∂V)²uV² + Σj(∂g/∂θj)²uθj²",
        "explanation": "Sensitivity derivatives show how ADC/reference noise and calibration uncertainty affect the final lux estimate. Near a steep nonlinear region, a small voltage error may become a large illuminance error.",
        "title": "Uncertainty propagation",
        "variables": "uV represents voltage uncertainty and uθj represents uncertainty in calibration parameters.",
        "why": "An engineering instrument requires a bounded estimate, not only a displayed number. The relation identifies the dominant improvement target."
      }
    ],
    "workDone": [
      "The luxmeter was structured as a complete measurement chain: a light-sensitive element produces an electrical response, an analog interface maps that response into the microcontroller's ADC range, firmware converts counts to voltage, and a calibration model maps the electrical observable to illuminance. This order keeps raw acquisition, electrical conversion, and physical-unit calibration distinct, which is essential when the sensor law or reference voltage changes.",
      "The prototype firmware samples repeatedly, rejects impossible values, applies short-window smoothing, and presents both the lux estimate and a stable operating state. Calibration points are associated with reference illuminance rather than assuming ADC counts are already linear in lux. Depending on the sensor response, the fitted relation can be piecewise, polynomial, log-domain, or a lookup table with interpolation; the implementation contract avoids claiming a specific transfer law without calibration evidence.",
      "The engineering record also accounts for resolution, saturation, dark offset, supply/reference variation, resistor tolerance, sensor tolerance, geometry, and temperature. These effects define where a low-cost prototype is useful and where a traceable photometric instrument would require a characterized spectral response, cosine correction, calibrated reference source, and uncertainty budget."
    ],
    "workflow": [
      {
        "text": "Choose expected indoor/outdoor illumination, update rate, acceptable saturation, and display resolution before selecting the interface.",
        "title": "Define the measurement range"
      },
      {
        "text": "Record supply, reference, divider or transimpedance relation, ADC range, dark offset, and clipping behavior.",
        "title": "Characterize the analog path"
      },
      {
        "text": "Collect repeated ADC/voltage readings at distributed reference-lux levels with controlled geometry and warm-up.",
        "title": "Acquire reference pairs"
      },
      {
        "text": "Evaluate residuals for linear, log/power, polynomial, piecewise, or lookup models and prefer the simplest adequate relation.",
        "title": "Fit and compare calibration laws"
      },
      {
        "text": "Apply range checks, calibration, causal smoothing, units, and saturation/fault indicators in firmware.",
        "title": "Implement bounded conversion"
      },
      {
        "text": "Repeat points during increasing and decreasing illumination and quantify noise, hysteresis, drift, and reference dependence.",
        "title": "Validate repeatability"
      }
    ]
  },
  "microwave-signal-loss-prediction": {
    "decisions": [
      {
        "decision": "Use regression as the primary baseline",
        "rationale": "The objective includes physical interpretability and diagnostic value, not only minimizing forecast error.",
        "tradeoff": "A linear response cannot capture every rain-fade threshold, interaction, or site-specific nonlinear effect."
      },
      {
        "decision": "Preserve chronological order",
        "rationale": "Random splitting would place adjacent, highly correlated hours on both sides of the boundary and overstate generalization.",
        "tradeoff": "A time split can be harder because the test period may contain a different weather regime, but that difficulty is operationally meaningful."
      },
      {
        "decision": "Retain correlated-feature warnings",
        "rationale": "A useful prediction does not make every fitted coefficient physically causal.",
        "tradeoff": "The interpretation is more cautious, but it avoids advertising a misleading propagation relationship."
      }
    ],
    "theory": [
      {
        "equation": "Pr[dBm] = Pt + Gt + Gr − Lfs − Latm − Lmisc",
        "explanation": "Logarithmic units convert multiplicative power ratios into additive terms. Weather-dependent attenuation enters the budget as an additional loss and can be studied after deterministic geometry and equipment terms are controlled.",
        "title": "Link loss as an additive budget",
        "variables": "Pt and Pr are transmit and receive powers; Gt and Gr are antenna gains; Lfs, Latm, and Lmisc are free-space, atmospheric, and miscellaneous losses in decibels.",
        "why": "The link-budget view preserves RF meaning around the statistical model and clarifies that the forecast target is attenuation, not an arbitrary numerical response."
      },
      {
        "equation": "L̂t+1 = β₀ + xₜᵀβ,   β̂ = (XᵀX)⁻¹Xᵀy",
        "explanation": "Ordinary least squares minimizes the sum of squared residuals. A coefficient estimates the change in predicted loss for one unit of its predictor while all other columns are held constant.",
        "title": "Multiple linear regression",
        "variables": "xₜ contains present and lagged predictors; β contains conditional coefficients; y contains next-hour losses.",
        "why": "The closed-form, inspectable baseline is appropriate before higher-capacity models because it exposes leakage, scaling, collinearity, and the amount of temporal persistence already present."
      },
      {
        "equation": "xₜ = [Rₜ, Tₜ, Wₜ, Lₜ, Rₜ₋₁, Lₜ₋₁, …],   target = Lₜ₊₁",
        "explanation": "Lag features represent persistence and delayed atmospheric effects. Chronological alignment is essential: a negative shift in the wrong direction would leak the future target into the input.",
        "title": "Lagged forecasting structure",
        "variables": "R, T, W, and L denote rain, temperature, wind, and loss; every feature timestamp is no later than t.",
        "why": "Microwave loss is temporally correlated. Lags provide a transparent memory mechanism without abandoning the interpretability of regression."
      },
      {
        "equation": "MAE = mean|e|,   RMSE = √mean(e²),   R² = 1 − Σe²/Σ(y−ȳ)²",
        "explanation": "MAE describes a typical absolute dB error, RMSE penalizes larger misses more strongly, and R² compares residual energy with a mean-only reference. MAPE adds a relative view when target values remain safely away from zero.",
        "title": "Held-out accuracy measures",
        "variables": "e = y − L̂ is the prediction residual; ȳ is the test-target mean.",
        "why": "No single score characterizes operational behavior. Reporting complementary metrics makes large fade misses, average error, and explained variance visible."
      },
      {
        "equation": "VIFⱼ = 1/(1 − Rⱼ²)",
        "explanation": "A large variance-inflation factor indicates that a predictor is largely reconstructible from the remaining columns. Predictions can stay stable while individual coefficients become sensitive or change sign.",
        "title": "Collinearity diagnostic",
        "variables": "Rⱼ² is obtained by regressing predictor j on all other predictors.",
        "why": "Weather and lag variables are naturally correlated. VIF and coefficient stability prevent a statistically fitted sign from being reported as a physical causal conclusion."
      }
    ],
    "workDone": [
      "A one-year hourly propagation dataset was organized around rainfall intensity, temperature, wind speed, and microwave loss. After alignment and lag construction, 8,758 usable rows remained. The prediction target was defined explicitly as the next-hour attenuation, which separates forecasting from merely explaining the current sample. Every lag was generated from past information only, and the final approximately 20% of the timeline was reserved as an unseen chronological test interval.",
      "A multiple linear regression baseline was fitted because coefficient visibility is valuable in link engineering: the contribution of rainfall, current loss, and lagged environmental variables can be inspected directly. Model quality was evaluated with R², MAE, RMSE, and MAPE, while residual histograms, Q–Q behavior, residual-versus-fit structure, and time-ordered residuals were used to test whether the headline score concealed bias, changing variance, or temporal structure.",
      "The analysis distinguished forecast usefulness from causal interpretation. Correlated present and lagged weather variables can redistribute coefficient signs even when the joint prediction is accurate. The lagged-rain coefficient was therefore treated as a multicollinearity diagnostic, not a new propagation law. This gives the study a rigorous baseline that can later be compared with nonlinear rain-attenuation models and measured-link data."
    ],
    "workflow": [
      {
        "text": "Fix next-hour loss as the target and state which observations are actually available at prediction time.",
        "title": "Define the forecast horizon"
      },
      {
        "text": "Check hourly spacing, missing values, units, ranges, and timestamp order before constructing any lag.",
        "title": "Validate and align the timeline"
      },
      {
        "text": "Create current and lagged weather/loss terms, discard rows made incomplete by shifting, and record the feature contract.",
        "title": "Engineer past-only features"
      },
      {
        "text": "Use the earlier interval for estimation and the later interval for final evaluation; do not shuffle neighboring observations.",
        "title": "Split chronologically"
      },
      {
        "text": "Estimate the regression, standard errors, confidence intervals, correlation matrix, and variance-inflation factors.",
        "title": "Fit and inspect coefficients"
      },
      {
        "text": "Report MAE, RMSE, MAPE, R², distributional diagnostics, time plots, and performance under high-rain subsets.",
        "title": "Evaluate residuals"
      },
      {
        "text": "Separate conclusions supported by the synthetic series from claims that require a measured link at a specified frequency and path.",
        "title": "Define transfer limits"
      }
    ]
  },
  "100wpa": {
    "decisions": [
      {
        "decision": "Use five band-specific RF modules",
        "rationale": "Device gain, optimum impedance, distributed effects, and matching feasibility change substantially from 100 MHz to 10 GHz.",
        "tradeoff": "Modularity improves realizability and serviceability but adds switching, connectors, control logic, inventory, and calibration."
      },
      {
        "decision": "Keep control and protection on a common board",
        "rationale": "Sequencing, fault policy, sensing, and interface behavior should remain consistent across RF bands.",
        "tradeoff": "The shared board becomes safety-critical and must avoid coupling digital/control noise into sensitive bias and detector paths."
      },
      {
        "decision": "Treat 100 W as a verified-test gate, not a schematic property",
        "rationale": "Delivered RF power depends on device variation, match, combination, cooling, supply droop, and the calibrated load.",
        "tradeoff": "The current claim is deliberately conservative until hardware evidence closes the loop."
      }
    ],
    "theory": [
      {
        "equation": "Gp = Pout/Pin,   PAE = (Pout − Pin)/PDC × 100%",
        "explanation": "Power-added efficiency distinguishes useful RF power created by the amplifier from input drive that merely passes through. Under compression, gain, output power, drain efficiency, and PAE must be considered together.",
        "title": "Power gain and efficiency",
        "variables": "Pin and Pout are RF input and output powers; PDC is total DC power delivered to the active devices.",
        "why": "A high output-power claim without DC consumption and compression context is incomplete. PAE directly connects RF performance to supply and thermal design."
      },
      {
        "equation": "ZL,opt(P,f) = arg maxZ {Pout(Z) | PAE, gain, V/I limits acceptable}",
        "explanation": "A transistor's optimum large-signal load is generally not 50 Ω and changes over frequency and drive. Load-pull contours show the impedance region that trades output power against efficiency while respecting voltage and current limits.",
        "title": "Nonlinear optimum load",
        "variables": "ZL,opt is the device-plane load impedance selected at power P and frequency f.",
        "why": "Small-signal conjugate matching alone does not guarantee saturated-power performance. Load-pull establishes the nonlinear target the output network must transform to 50 Ω."
      },
      {
        "equation": "PΣ,ideal = (1/N)|Σk √Pk e^(jφk)|²,   ηcomb = Pout,total / Σk Pk",
        "explanation": "Equal coherent branches add voltage in phase and deliver the intended combined power. Amplitude or phase imbalance diverts energy toward isolation elements or reflected ports and can overstress one branch.",
        "title": "Power combination sensitivity",
        "variables": "Pk and φk are the branch input powers and relative phases at an ideal matched N-way combining reference plane; PΣ,ideal includes coherent phase imbalance for equal-normalized combining. ηcomb is actual measured or modeled output divided by total input branch power, and additionally includes mismatch and dissipative loss.",
        "why": "A 100 W-class module assembled from parallel stages is only as strong as its amplitude/phase balance, isolation, and thermal symmetry."
      },
      {
        "equation": "Γ = (Z − Z0)/(Z + Z0),   VSWR = (1+|Γ|)/(1−|Γ|),   K > 1 and |Δ| < 1",
        "explanation": "Matching controls delivered power, while stability criteria test whether a linearized two-port is unconditionally stable for passive source and load impedances. Large-signal and out-of-band checks are still required.",
        "title": "Matching and stability",
        "variables": "Z0 is the reference impedance; Γ is reflection coefficient; K and Δ are two-port stability factors.",
        "why": "Wideband active hardware may oscillate outside the desired band even when in-band gain looks correct. Stability must precede power testing."
      },
      {
        "equation": "Tj = Ta + Pdiss(θJC + θCS + θSA)",
        "explanation": "RF power not delivered to the load becomes heat. Thermal interfaces add in series, and branch imbalance can create local junction temperatures well above a board-average measurement.",
        "title": "Thermal operating limit",
        "variables": "Tj and Ta are junction and ambient temperatures; Pdiss is dissipated power; θ terms represent junction-to-case, interface, and sink-to-ambient thermal resistance.",
        "why": "A design that meets RF targets for seconds but exceeds junction temperature is not a usable amplifier. Thermal resistance sets continuous-wave duty and cooling requirements."
      }
    ],
    "workDone": [
      "The 0.1–10 GHz requirement was partitioned into five dedicated GaN power-amplifier modules and one common control/protection board. This avoids asking one matching network, transistor package, bias structure, and PCB stack-up to behave uniformly across two decades of frequency. Each RF module was treated as a 50 Ω subsystem with its own device operating point, stability checks, input/output matching, combining strategy, directional sampling, thermal path, and mechanically defined interfaces.",
      "For each band, the design flow moves from device data and nonlinear models to source/load impedance exploration, harmonic-balance verification, matching-network realization, and PCB-aware layout. Parallel branches are phase- and amplitude-matched before combination; connector launches, bias tees, decoupling, RF chokes, via fences, grounding, and heat spreading are included in the RF current path rather than added after schematic completion. The control board distributes bias and enable states, monitors current and temperature, and provides interlocks that prevent RF drive under unsafe conditions.",
      "The package was reviewed as a modular engineering baseline: band selection, power sequencing, monitoring, RF isolation, manufacturability, and DRC are documented separately from final RF performance. The stated 100 W-class objective therefore remains a selected-band system target; final saturated output, gain, efficiency, harmonics, ruggedness, and thermal rise require the specified devices, fabricated boards, calibrated fixtures, loads, and cooling assembly."
    ],
    "workflow": [
      {
        "text": "Assign bands according to device capability, realizable match bandwidth, PCB loss, connector behavior, and available nonlinear models.",
        "title": "Partition the frequency range"
      },
      {
        "text": "Define drain voltage, quiescent current, class of operation, safe operating area, sequencing, and bias tolerances.",
        "title": "Set device operating points"
      },
      {
        "text": "Review source/load-pull contours, compression, harmonics, and stability over frequency, power, temperature, and mismatch.",
        "title": "Establish nonlinear targets"
      },
      {
        "text": "Transform device-plane impedances, realize bias tees and decoupling, then include lines, pads, packages, vias, and launches.",
        "title": "Synthesize each RF path"
      },
      {
        "text": "Control electrical length and branch loss, verify isolation and reflected-power paths, and allocate combining loss in the power budget.",
        "title": "Design the combiner"
      },
      {
        "text": "Implement current, voltage, temperature, enable, sequencing, and fault-latch behavior with safe default states.",
        "title": "Integrate protection"
      },
      {
        "text": "Complete schematic/layout review and DRC, then define staged low-power S-parameter, bias, thermal, power, harmonic, and mismatch tests.",
        "title": "Release with test gates"
      }
    ]
  },
  "cem-computable-electromagnetic-medium": {
    "decisions": [
      {
        "decision": "Train only a linear readout",
        "rationale": "The goal is to test whether the electromagnetic medium supplies useful state expansion and memory.",
        "tradeoff": "Performance may be below a fully trained recurrent network, but attribution to the physical reservoir is much clearer."
      },
      {
        "decision": "Use effective rank in addition to channel count",
        "rationale": "Correlated receive channels can be numerous yet computationally redundant.",
        "tradeoff": "Rank depends on normalization, sample length, noise, and the chosen observable, so those details must accompany the value."
      },
      {
        "decision": "Evaluate both linear and nonlinear temporal tasks",
        "rationale": "Delay reconstruction measures fading memory, while parity and NARMA10 probe nonlinear computation across time.",
        "tradeoff": "No single task score defines universal computational capability; results remain task- and configuration-specific."
      }
    ],
    "theory": [
      {
        "equation": "ym[n] = Σℓ hm[ℓ] u[n−ℓ] + vm[n]",
        "explanation": "Each receive channel contains differently delayed copies of past inputs. The vector of simultaneous observations therefore encodes a finite history even though no explicit digital delay line was constructed.",
        "title": "Multipath as temporal convolution",
        "variables": "u[n] is the injected sequence; hm[ℓ] is the impulse response to observation m; vm[n] is measurement noise.",
        "why": "This equation identifies the physical origin of reservoir memory and connects delay spread directly to the recoverable task horizon."
      },
      {
        "equation": "x[n] = φ([y1[n],…,yM[n], y1[n−1],…]ᵀ)",
        "explanation": "State construction exposes spatial, temporal, and possibly nonlinear diversity to the readout. Purely linear channel states can reconstruct linear memory; nonlinear observables are needed for nonlinear temporal tasks.",
        "title": "Reservoir-state construction",
        "variables": "M is the number of observation channels; φ may include normalization, nonlinear detection, quadrature features, or bias terms.",
        "why": "Separating the physical medium from feature construction makes it clear which computational capacity comes from propagation and which comes from the receiver observable."
      },
      {
        "equation": "Wout = YXᵀ(XXᵀ + λI)⁻¹",
        "explanation": "The readout minimizes squared prediction error plus λ times coefficient energy. Regularization stabilizes the inverse when channel states are correlated or when the number of features is large relative to training samples.",
        "title": "Regularized linear readout",
        "variables": "X contains reservoir states; Y contains target outputs; λ is ridge regularization.",
        "why": "Training only the readout preserves the reservoir-computing principle and provides a closed-form, reproducible estimator with controllable overfitting."
      },
      {
        "equation": "MC = Σk MCk,   MCk = cov²(u[n−k],ûk[n])/(var(u)var(ûk))",
        "explanation": "Each MCk is a squared correlation between a past input and its reconstruction. Summation across delays measures how much independent input history the state exposes to a linear observer.",
        "title": "Linear memory capacity",
        "variables": "ûk[n] is the readout reconstruction of the input delayed by k samples.",
        "why": "A single best delay would hide the distribution of memory. Capacity shows both usable horizon and aggregate recall."
      },
      {
        "equation": "reff = exp(−Σi pi ln pi),   pi = σi/Σjσj",
        "explanation": "Effective rank is high when energy is distributed across multiple independent state directions and low when observations are redundant. It is continuous and more informative than a hard numerical-rank threshold.",
        "title": "Effective state rank",
        "variables": "σi are singular values of the centered state matrix and pi is their normalized spectrum.",
        "why": "Many antenna or delay channels do not automatically provide many computational dimensions. SVD reveals whether added observations contribute independent information."
      }
    ],
    "workDone": [
      "CEM reframes a multipath environment as a physical computational substrate. A transmitted temporal sequence excites many delayed and weighted propagation paths; multiple receive observations sample different mixtures of that history. Those measurements are transformed into a reservoir-state vector whose internal dynamics are supplied by the channel itself, leaving only a linear readout to be fitted for the desired task.",
      "The study measured temporal memory with delayed-input reconstruction, tested nonlinear processing with temporal parity, and evaluated a standard NARMA10 sequence task. State matrices were centered and inspected through singular values, effective rank, correlation, and conditioning before regression. Training and evaluation segments were separated so the readout could not be judged on the same states used to estimate its coefficients.",
      "The archived results—linear memory capacity 18.03, effective state rank 12.40, temporal-parity accuracy 99.38%, and NARMA10 NRMSE 0.4313—are presented as properties of the defined numerical/experimental channel configuration. The interpretation is not that every multipath channel computes well; useful computation requires fading diversity, fading memory, adequate state rank, stable sampling, and a task whose time scale matches the medium."
    ],
    "workflow": [
      {
        "text": "Define bandwidth, delay spread, observation points, noise, sampling, and whether the medium is static or time varying.",
        "title": "Specify the physical channel"
      },
      {
        "text": "Use reproducible excitation with washout, training, validation, and test intervals sized for the channel memory.",
        "title": "Inject a known sequence"
      },
      {
        "text": "Align all receive channels, remove invalid samples, and retain raw amplitude/phase or detector outputs with calibration metadata.",
        "title": "Acquire synchronized observations"
      },
      {
        "text": "Combine spatial and temporal observations, apply the selected observable φ, center using training statistics, and avoid future leakage.",
        "title": "Construct and normalize states"
      },
      {
        "text": "Calculate singular values, effective rank, pairwise correlation, conditioning, and sensitivity to channel removal or noise.",
        "title": "Inspect state geometry"
      },
      {
        "text": "Select λ on validation data and fit task-specific linear outputs for delay recall, parity, and NARMA10.",
        "title": "Fit regularized readouts"
      },
      {
        "text": "Report delay-resolved capacity, classification accuracy, NRMSE, confidence intervals, and degradation under changed propagation.",
        "title": "Test generalization"
      }
    ]
  },
  "entropy-vna": {
    "decisions": [
      {
        "decision": "Program multiple covariance states",
        "rationale": "One covariance matrix may be invariant under several transfer operators and cannot identify a general two-port.",
        "tradeoff": "Additional probes increase acquisition time and demand tighter cross-record synchronization."
      },
      {
        "decision": "Use complex cross-covariance information",
        "rationale": "Power-only diagonal terms discard relative phase needed for vector network characterization.",
        "tradeoff": "Channel phase coherence, reference-plane calibration, and oscillator stability become essential."
      },
      {
        "decision": "Treat conditioning as a design variable",
        "rationale": "Even a formally identifiable lifted system can amplify finite-sample and receiver noise if its singular values are poorly distributed.",
        "tradeoff": "Probe design may sacrifice simple excitation patterns in exchange for a more stable inverse."
      }
    ],
    "theory": [
      {
        "equation": "Ry = H Rx Hᴴ + Rn",
        "explanation": "For a linear system y = Hx+n with signal and noise uncorrelated, second-order statistics propagate bilinearly through H. Magnitude and relative phase information are encoded in the off-diagonal covariance terms.",
        "title": "Covariance transformation",
        "variables": "Rx and Ry are input and output covariance matrices; H is the complex transfer operator; Rn is additive-noise covariance.",
        "why": "This is the central bridge between controlled stochastic excitation and deterministic RF-system parameters."
      },
      {
        "equation": "vec(Ry−Rn) = (H* ⊗ H) vec(Rx)",
        "explanation": "Vectorization converts each matrix congruence into a linear relation in covariance space once the lifted operator H*⊗H is considered. Multiple probes provide additional equations and improve observability.",
        "title": "Vectorized inverse model",
        "variables": "vec stacks matrix columns; ⊗ is the Kronecker product; H* is elementwise complex conjugate.",
        "why": "The lifted representation exposes rank deficiency, conditioning, and which programmed covariance states add independent information."
      },
      {
        "equation": "H(f) = A(f)e^(−j2πfτ),   τ̂ = −(1/2π) d∠H/df",
        "explanation": "A time delay creates a linear phase slope with frequency. Phase must be unwrapped and calibration response removed before fitting the slope.",
        "title": "Delay in complex transfer",
        "variables": "A(f) contains amplitude and residual device response; τ is propagation delay.",
        "why": "Delay is a physically interpretable first validation target and tests whether the method recovers coherent phase, not only power."
      },
      {
        "equation": "[b1 b2]ᵀ = S [a1 a2]ᵀ,   S = [[S11,S12],[S21,S22]]",
        "explanation": "Recovering all four entries requires independent excitations that span both ports and calibrated observation of both outgoing waves. Reciprocity or symmetry may be tested but should not be assumed unless the device justifies it.",
        "title": "General two-port network",
        "variables": "a1,a2 are incident power waves; b1,b2 are reflected or transmitted waves; Sij are complex scattering parameters.",
        "why": "The S-matrix is the standard RF description and makes the reconstructed operator comparable with a conventional VNA."
      },
      {
        "equation": "yq[n] = ej(2πΔf tq,n + φq) H xq[n] + vq[n]",
        "explanation": "Oscillator mismatch produces a coherent rotation that changes sample covariance and cross-record phase. Estimating one shared offset with per-record phase terms uses all probes consistently.",
        "title": "Joint carrier-offset model",
        "variables": "Δf is common CFO, tq,n is sample time, φq is record phase, and q indexes covariance probes.",
        "why": "Independent phase corrections could absorb actual DUT phase and destroy identifiability. A joint model separates clock error from transfer behavior."
      }
    ],
    "workDone": [
      "ENTROPY-VNA was formulated around programmed stochastic excitation rather than one deterministic swept tone at a time. Known input covariance states illuminate the unknown RF network, synchronized complex outputs are collected, and sample covariance matrices are estimated after mean removal. The forward model predicts how an unknown complex transfer operator transforms each programmed second-order statistic.",
      "The reconstruction begins with delay and complex transfer estimation in a controlled single-path case and then extends to a general two-port network. Multiple linearly independent covariance probes are stacked so the unknown operator cannot hide behind one ambiguous excitation. Calibration states remove systematic source/receiver response, while a joint carrier-frequency-offset term is fitted across records instead of allowing phase drift to be misinterpreted as device phase.",
      "Model boundaries were stressed with finite records, receiver noise, covariance conditioning, synchronization errors, and departures from the assumed stationary linear time-invariant system. The project therefore demonstrates an identification concept and its observability conditions; it does not claim that covariance alone replaces calibrated vector measurements under every network, noise, or clock configuration."
    ],
    "workflow": [
      {
        "text": "Specify port impedance, incident/outgoing wave normalization, bandwidth, synchronization, and calibration planes.",
        "title": "Define the wave reference planes"
      },
      {
        "text": "Choose positive-semidefinite, well-conditioned input covariance matrices that span the required two-port excitation space.",
        "title": "Design covariance probes"
      },
      {
        "text": "Generate stochastic sequences, capture complex port waves, remove means, segment stationarity intervals, and retain timestamps.",
        "title": "Acquire synchronized records"
      },
      {
        "text": "Calculate sample covariance, subtract calibrated noise where justified, enforce Hermitian structure, and inspect eigenvalues.",
        "title": "Estimate and regularize covariance"
      },
      {
        "text": "Stack probes, examine rank/condition number, fit H under consistent phase conventions, and resolve unavoidable ambiguities with calibration references.",
        "title": "Solve the lifted inverse problem"
      },
      {
        "text": "Fit CFO and delay jointly across records rather than correcting each trace independently.",
        "title": "Estimate shared timing errors"
      },
      {
        "text": "Compare complex S-parameters, delay, residual covariance, passivity/reciprocity expectations, and sensitivity to record length and SNR.",
        "title": "Validate against known networks"
      }
    ]
  },
  "lpda-antenna": {
    "decisions": [
      {
        "decision": "Use an air-dielectric twin-boom architecture",
        "rationale": "It reduces substrate loss and lets the booms serve as both balanced feed conductors and the structural backbone.",
        "tradeoff": "Mechanical symmetry, boom spacing, supports, and feed transition become critical to repeatability."
      },
      {
        "decision": "Use 20 scaled elements",
        "rationale": "The count supports an overlapping active region across the target ratio while retaining directional gain.",
        "tradeoff": "Additional elements increase boom length, mass, fabrication tolerance stack-up, and simulation mesh size."
      },
      {
        "decision": "Evaluate realized gain, not gain in isolation",
        "rationale": "The application receives power only after mismatch and radiation losses.",
        "tradeoff": "The reported number is lower than directivity but much closer to system performance."
      }
    ],
    "theory": [
      {
        "equation": "Ln+1 = τLn,   Rn+1 = τRn,   0 < τ < 1",
        "explanation": "Scaling all important dimensions by τ produces similar electrical geometry at frequencies scaled approximately by 1/τ. This repeated structure creates wideband behavior without requiring every element to resonate simultaneously.",
        "title": "Log-periodic geometric scaling",
        "variables": "Ln is element half-length; Rn is its distance from the virtual apex; τ is the scale factor.",
        "why": "The relation converts a broad frequency requirement into a systematic geometry rather than an unconstrained element-by-element optimization."
      },
      {
        "equation": "σ = sn/(2Ln),   α = arctan[(1−τ)/(4σ)]",
        "explanation": "τ and σ jointly control active-region size, boom length, coupling, gain, and input impedance. Tighter scaling increases the number of simultaneously active elements but lengthens the structure for a fixed band.",
        "title": "Relative spacing",
        "variables": "sn is spacing between adjacent elements; σ is spacing factor; α is the array half-apex angle.",
        "why": "Using dimensionless design parameters makes trade studies portable across frequency and establishes the boom geometry consistently."
      },
      {
        "equation": "2Ln ≈ λ/2  for elements near resonance",
        "explanation": "Elements much longer than resonance behave reflectively; much shorter elements are primarily capacitive/directive. Radiation is dominated by a cluster whose sizes are near resonance, and that cluster moves toward shorter elements as frequency increases.",
        "title": "Active-region principle",
        "variables": "2Ln is full dipole length and λ is wavelength in the local electromagnetic environment.",
        "why": "The active-region view explains current distributions and why feed direction and element ordering produce end-fire radiation."
      },
      {
        "equation": "Γ = (Zin−Z0)/(Zin+Z0),   VSWR = (1+|Γ|)/(1−|Γ|)",
        "explanation": "Reflection coefficient is the complex voltage-wave ratio at the feed. VSWR expresses only its magnitude, so phase and impedance plots are still useful for diagnosing the source of mismatch.",
        "title": "Input match",
        "variables": "Zin is antenna input impedance and Z0 is the feed reference impedance.",
        "why": "Wideband gain is not useful if power cannot enter the balanced boom. Matching must be tracked across the full band and with the intended feed transition."
      },
      {
        "equation": "Grealized = D · ηrad · (1−|Γ|²)",
        "explanation": "Directivity describes angular concentration, radiation efficiency captures conductive/dielectric loss, and mismatch efficiency captures rejected input power.",
        "title": "Realized gain",
        "variables": "D is directivity; ηrad is radiation efficiency; the final factor is mismatch efficiency.",
        "why": "Separating these terms prevents directivity from being advertised as delivered system gain and identifies whether improvement should target pattern, material loss, or feed match."
      }
    ],
    "workDone": [
      "The LPDA was synthesized as a 20-element air-dielectric twin-boom array for 2.4–5.8 GHz operation. Element half-lengths and axial positions follow log-periodic scaling, so a geometrically similar active region moves along the boom as frequency changes. Initial scale factor, spacing factor, apex geometry, boom separation, and feed arrangement were translated into a complete three-dimensional CST model rather than evaluating isolated dipoles.",
      "Frequency-domain simulations used adaptive meshing, open boundaries, discrete-port excitation, and far-field monitors. Matching, VSWR, surface current, realized gain, directivity, beamwidth, front-to-back behavior, and radiation efficiency were inspected across the band. The 5.8 GHz result—9.40 dBi gain and approximately 1.35–1.40 VSWR—was retained with its frequency context instead of being presented as a band-wide constant.",
      "Mechanical integration was considered alongside RF behavior. The twin boom acts as a balanced transmission line and structural spine; element alignment, conductor diameter, feed transition, fasteners, support dielectric, pan-tilt loading, and cable routing can change the modeled impedance and pattern. These items define the measurement plan for a fabricated array."
    ],
    "workflow": [
      {
        "text": "Define frequency coverage, polarization, target gain, impedance, mechanical envelope, mount, cable, and environmental constraints.",
        "title": "Set the band and system interface"
      },
      {
        "text": "Choose scale and spacing factors, calculate element sequence and boom positions, and verify the resulting apex angle and total length.",
        "title": "Synthesize τ and σ"
      },
      {
        "text": "Model alternating element connection, boom cross-section/separation, feed gap, conductor diameter, and structural materials.",
        "title": "Build the balanced structure"
      },
      {
        "text": "Use open-space clearance, adaptive mesh refinement around feeds and small elements, and convergence criteria for S-parameters and fields.",
        "title": "Control numerical boundaries"
      },
      {
        "text": "Inspect current distributions at representative low, mid, and high frequencies and confirm expected migration along the boom.",
        "title": "Evaluate the active region"
      },
      {
        "text": "Report S11/VSWR, directivity, realized gain, efficiencies, beamwidth, front-to-back ratio, and cross-polarization where available.",
        "title": "Extract complete antenna metrics"
      },
      {
        "text": "Define fixture, balun/feed, cable routing, VNA calibration, pattern range, pan-tilt loading, and dimensional tolerances.",
        "title": "Prepare mechanical verification"
      }
    ]
  },
  "morpheus": {
    "decisions": [
      {
        "decision": "Solve for the differential scattering response",
        "rationale": "The physical object already contributes a field, so the shell should synthesize only the coherent correction required to reach the virtual target.",
        "tradeoff": "The solution depends on accurate phase-calibrated knowledge of the physical object and incident state."
      },
      {
        "decision": "Regularize before command quantization",
        "rationale": "A lower-energy continuous solution is less sensitive to finite states and component errors.",
        "tradeoff": "Regularization accepts some modeling residual to gain implementability and robustness."
      },
      {
        "decision": "Use finite amplitude/phase states plus OFF",
        "rationale": "A discrete alphabet corresponds to controllable cell electronics and permits failure/isolation states.",
        "tradeoff": "Quantization reduces transformation fidelity and makes state-codebook design part of the RF problem."
      }
    ],
    "theory": [
      {
        "equation": "d = (Sv − Sp)a",
        "explanation": "The active shell does not need to generate the entire virtual response. It must generate the complex difference between the desired virtual scattering and the response already produced by the enclosed object.",
        "title": "Required compensating field",
        "variables": "Sp and Sv are physical- and virtual-target scattering operators; a describes incident-field channel coefficients; d is the shell response required at the observation channels.",
        "why": "Difference-field formulation gives a precise, measurable objective and retains phase information required for coherent radar scattering."
      },
      {
        "equation": "y = G u + Sp a,   target: G u ≈ d",
        "explanation": "Each calibrated column of G is the channel response caused by one unit cell under the defined reference condition. Superposition predicts the combined controlled field.",
        "title": "Linear influence model",
        "variables": "G maps 64 cell commands u to the 48 complex channels; y is total observed scattering.",
        "why": "The matrix model exposes controllability, calibration requirements, and which target components lie outside the shell's achievable subspace."
      },
      {
        "equation": "uλ = (GᴴWG + λR)⁻¹GᴴW d",
        "explanation": "Regularization suppresses large commands in directions where G has weak singular values. Weighted fitting can prioritize angles, polarizations, or frequencies relevant to the mission.",
        "title": "Tikhonov-regularized inverse",
        "variables": "W weights observation channels; R penalizes command energy or undesirable cell patterns; λ sets regularization strength.",
        "why": "An unregularized pseudoinverse may amplify calibration noise and exceed hardware limits. Tikhonov provides a controlled residual–effort tradeoff."
      },
      {
        "equation": "G = UΣVᴴ,   κ = σmax/σmin",
        "explanation": "Large singular values correspond to shell command combinations that strongly affect observations; small values correspond to poorly controllable or nearly redundant directions.",
        "title": "SVD and controllability",
        "variables": "σi are singular values; κ is condition number over the retained subspace.",
        "why": "SVD determines attainable target structure, guides λ selection, and explains why some virtual responses are robust while others demand excessive command precision."
      },
      {
        "equation": "q(ui) = arg minc∈C |ui−c|²,   C = {OFF} ∪ {Ak e^(jφm)}",
        "explanation": "Continuous commands are mapped to finite hardware states. The field is recomputed after projection because independent nearest-state choices can interact coherently at the observations.",
        "title": "Discrete command projection",
        "variables": "C is the 32-state-plus-OFF cell alphabet; Ak and φm are realizable amplitude and phase levels.",
        "why": "Quantized evaluation closes the gap between inverse mathematics and a command word that actual RF cells can accept."
      }
    ],
    "workDone": [
      "MORPHEUS models a physical object surrounded by a 64-cell active Huygens shell. The bare object's complex radar response is sampled over the defined incident and observation channels, and a target response is specified for a chosen virtual object. The required shell contribution is their difference. A calibrated influence matrix maps each cell's complex command to those observation channels, turning scattering transformation into a constrained inverse problem.",
      "The command vector was solved with singular-value analysis and Tikhonov regularization, then projected onto the realizable cell alphabet of 32 amplitude/phase states plus OFF. Residual error, command power, sensitivity to weak singular directions, and per-cell saturation were evaluated together. This is important because a numerically tiny residual obtained with enormous or unstable commands would not be a credible active surface solution.",
      "The 64-control, 48-complex-channel configuration was exercised under command quantization, cell failure, gain/phase error, calibration perturbation, incident variation, and Monte Carlo tolerances. The archived 95.67% pass rate belongs to the defined numerical gate and distribution. The remaining work—fabricated cells, mutual coupling, latency, synchronization, power delivery, thermal behavior, and calibrated chamber scattering—remains explicitly separated from the computational evidence."
    ],
    "workflow": [
      {
        "text": "Fix frequency, polarization, incident states, observation angles/channels, reference planes, physical object, and virtual target.",
        "title": "Define the scattering contract"
      },
      {
        "text": "Obtain Sp a across every required channel with consistent phase and amplitude calibration.",
        "title": "Characterize the bare object"
      },
      {
        "text": "Activate cells under controlled commands and assemble G while recording coupling, noise, drift, and repeatability.",
        "title": "Calibrate shell influence"
      },
      {
        "text": "Inspect singular values, rank, condition number, target projection error, and channel weighting before solving commands.",
        "title": "Analyze controllability"
      },
      {
        "text": "Sweep λ, command penalties, and observation weights; select an operating point from residual-versus-effort curves.",
        "title": "Solve and regularize"
      },
      {
        "text": "Project commands to finite states, apply OFF/saturation and power limits, and recompute the complete complex scattering response.",
        "title": "Quantize and enforce limits"
      },
      {
        "text": "Evaluate failures, gain/phase tolerances, calibration error, changed incidence, Monte Carlo distributions, and pass-gate sensitivity.",
        "title": "Stress the transformation"
      }
    ]
  },
  "rf-filter-ai-synthesizer": {
    "decisions": [
      {
        "decision": "Use magnitude and phase as parallel channels",
        "rationale": "The complex response contains dispersive information that magnitude alone discards.",
        "tradeoff": "Phase requires reliable unwrapping, reference-plane consistency, and greater sensitivity to measurement delay."
      },
      {
        "decision": "Use a 1D CNN rather than image conversion",
        "rationale": "The samples form an ordered frequency sequence and local response features can be learned directly.",
        "tradeoff": "Inputs must share a defined grid or undergo controlled resampling."
      },
      {
        "decision": "Bound claims to the synthetic response family",
        "rationale": "A model trained on one analytic generator has not seen fixture parasitics, alternate topologies, calibration error, or full-wave discontinuities.",
        "tradeoff": "The present capability is narrower, but the next evidence required for transfer is explicit."
      }
    ],
    "theory": [
      {
        "equation": "Ω = (f−fc)/BW,   H(f) = [1 + jΩ]⁻⁵",
        "explanation": "Normalizing frequency around fc produces a family of similar complex responses whose horizontal position and width are controlled directly by the regression targets. Magnitude and phase remain coupled through the same complex H.",
        "title": "Parametric response generation",
        "variables": "f is observation frequency; fc is center frequency; BW controls normalized frequency spread; five is the modeled filter order.",
        "why": "A parametric generator supplies exact labels and controlled coverage for proving the inverse-learning workflow before measured datasets are available."
      },
      {
        "equation": "x = [20log₁₀|H(f)|, unwrap(arg H(f))]ᵀ",
        "explanation": "Magnitude encodes pass/stop behavior and bandwidth; phase adds dispersive structure and can disambiguate responses with similar magnitudes. Unwrapping removes artificial ±π discontinuities before learning.",
        "title": "Feature representation",
        "variables": "The two rows are magnitude in decibels and continuous phase across the common frequency grid.",
        "why": "Using both channels preserves more of the complex network response than a magnitude-only image while retaining a simple one-dimensional geometry."
      },
      {
        "equation": "zq[k] = σ(bq + Σc Σm wq,c[m] xc[k−m])",
        "explanation": "Shared kernels scan local slopes, corners, peaks, and phase transitions regardless of their exact grid index. Deeper layers combine local evidence into band-scale descriptors.",
        "title": "One-dimensional convolution",
        "variables": "wq,c is a learned kernel from input channel c to feature q; k indexes frequency; σ is the activation.",
        "why": "Convolution uses the ordered frequency structure, needs fewer parameters than a fully connected layer over all 2,002 inputs, and naturally supports paired magnitude/phase channels."
      },
      {
        "equation": "J = (1/N)Σi ‖ŷi−yi‖₂²,   y = [(fc−μf)/sf, (BW−μB)/sB]",
        "explanation": "Target scaling prevents the numerically larger engineering quantity from dominating squared loss. Inverse scaling converts errors back to GHz or MHz for interpretation.",
        "title": "Normalized multi-output regression",
        "variables": "μ and s are training-set centering/scaling constants; the two outputs are normalized center frequency and bandwidth.",
        "why": "Balanced optimization in normalized space and reporting in physical units provide both stable training and meaningful engineering evidence."
      },
      {
        "equation": "MAEfc[MHz] = 1000·sf·mean|êfc,norm|",
        "explanation": "A dimensionless network loss can appear small while corresponding to a significant frequency error. The inverse transform makes acceptance thresholds directly comparable with filter bandwidth and measurement resolution.",
        "title": "Error in engineering units",
        "variables": "sf is the GHz scale used for center-frequency normalization and ê is normalized residual.",
        "why": "Model quality must be judged by RF tolerances, not only machine-learning loss curves."
      }
    ],
    "workDone": [
      "A synthetic dataset of 2,500 fifth-order filter responses was generated over a 2–11 GHz observation grid containing 1,001 frequency samples. Center frequency and bandwidth were varied within the defined design space; complex transfer functions were converted to magnitude and unwrapped phase, then perturbed with controlled measurement-like noise and response variation. Parameters, seeds, splits, and normalization values were retained to make every training example reproducible.",
      "Magnitude and phase were treated as two synchronized one-dimensional channels. A compact 1D convolutional network learned local spectral shapes, combined them into higher-level features, and regressed normalized center-frequency and bandwidth targets. Training, validation, and test partitions were separated before normalization statistics and model selection, preventing test information from influencing the fitted representation.",
      "Predictions were transformed back to engineering units and reviewed with residual plots, scatter plots, per-parameter MAE/RMSE, worst cases, and out-of-range warnings. The model is positioned as a rapid inverse estimator for responses similar to the synthetic generator—not as a substitute for network synthesis, EM modeling, or VNA validation of arbitrary filters."
    ],
    "workflow": [
      {
        "text": "State filter family, order, center/bandwidth ranges, frequency grid, noise model, and supported output parameters.",
        "title": "Define the inverse-design domain"
      },
      {
        "text": "Sample parameters with traceable seeds, compute H(f), and reject invalid or duplicate edge cases.",
        "title": "Generate labeled complex responses"
      },
      {
        "text": "Convert to dB magnitude and unwrapped phase, add controlled noise/variation, and retain clean references for diagnostics.",
        "title": "Create realistic channels"
      },
      {
        "text": "Split train, validation, and test records; derive all normalization constants from training data only.",
        "title": "Partition before preprocessing"
      },
      {
        "text": "Monitor both parameter losses, validation convergence, overfitting, and sensitivity to architecture or random initialization.",
        "title": "Train the 1D CNN"
      },
      {
        "text": "Invert target scaling and calculate per-output MAE, RMSE, bias, percentile errors, and worst-case examples.",
        "title": "Restore physical units"
      },
      {
        "text": "Test noise, frequency-grid shifts, responses outside training ranges, and topologies not produced by the generator.",
        "title": "Challenge domain boundaries"
      }
    ]
  },
  "rfshield-lpf": {
    "decisions": [
      {
        "decision": "Use a seventh-order ladder",
        "rationale": "The order provides the transition selectivity needed between a 500 MHz passband edge and the 1 GHz rejection point.",
        "tradeoff": "Higher order increases insertion loss, component sensitivity, layout interaction, and tuning burden."
      },
      {
        "decision": "Model every interconnect as part of the filter",
        "rationale": "Pads, vias, lines, and SMA transitions contribute reactance and delay near the top of the operating range.",
        "tradeoff": "The model requires accurate stack-up and vendor component data, but nominal predictions become more credible."
      },
      {
        "decision": "Keep analytical and measured claims separate",
        "rationale": "Zero DRC and a strong simulation response do not constitute VNA evidence.",
        "tradeoff": "The current record is conservative and leaves final performance gates open for fabricated hardware."
      }
    ],
    "theory": [
      {
        "equation": "|H(jΩ)|² = 1 / [1 + ε² Tn²(Ω)]",
        "explanation": "Chebyshev polynomials distribute equal ripple through the passband to achieve a steeper transition than a same-order maximally flat response. Increasing order or ripple sharpens the transition but increases sensitivity and reactive complexity.",
        "title": "Chebyshev equal-ripple prototype",
        "variables": "ε sets passband ripple; Tn is the nth-order Chebyshev polynomial; Ω is normalized frequency.",
        "why": "The 108–500 MHz passband and rejection demand benefit from a controlled-ripple response rather than spending order on extreme passband flatness."
      },
      {
        "equation": "Lk = gk Z0/ωc,   Ck = gk/(Z0ωc)",
        "explanation": "The prototype is dimensionless. Scaling converts each ladder coefficient into a physical series inductance or shunt capacitance at the required impedance and cutoff.",
        "title": "Impedance and frequency scaling",
        "variables": "gk are normalized prototype values; Z0 is 50 Ω; ωc is angular cutoff frequency.",
        "why": "This provides a mathematically traceable starting point before standard-value optimization and parasitic correction."
      },
      {
        "equation": "Ttotal = Πk Tk = [[A,B],[C,D]],   S21 = 2/(A+B/Z0+CZ0+D)",
        "explanation": "Transmission matrices multiply directly for cascaded two-ports. The complete matrix is converted to S-parameters to predict delivered and reflected waves at 50 Ω ports.",
        "title": "ABCD cascade and S-parameters",
        "variables": "Tk represents a component, line, pad, or transition in physical order; Z0 is the port reference impedance.",
        "why": "This method integrates lumped parts with distributed PCB segments without reducing the layout to an ideal schematic."
      },
      {
        "equation": "Z0 ≈ [60/√εeff] ln(8h/w + w/(4h))  for w/h ≤ 1",
        "explanation": "Launch and interconnect impedance depend on geometry and dielectric properties. FR-4 thickness and permittivity tolerance can therefore change mismatch and electrical length near the upper band.",
        "title": "Microstrip impedance sensitivity",
        "variables": "w is trace width; h is substrate height; εeff is effective relative permittivity.",
        "why": "At hundreds of megahertz to 1 GHz, the PCB is an RF component. Controlled geometry is needed for the circuit model and manufactured board to agree."
      },
      {
        "equation": "Ppass ≈ (1/N) Σi 𝟙{ILi, RLi, Ai meet all gates}",
        "explanation": "A trial passes only if every specified frequency gate is satisfied. The joint pass rate is more meaningful than separate component tolerance ranges because resonance shifts interact.",
        "title": "Tolerance yield",
        "variables": "Each i is one randomly sampled component set; IL, RL, and A are insertion-loss, return-loss, and attenuation checks.",
        "why": "Nominal performance does not establish manufacturability. Yield analysis estimates how often real component variation still meets the complete requirement."
      }
    ],
    "workDone": [
      "RFShield LPF was developed from a normalized seventh-order Chebyshev-style ladder and then moved through impedance/frequency scaling, practical component selection, lossy network analysis, PCB realization, and manufacturing review. The final 50 Ω topology uses four series inductors and three shunt C0G/NP0 capacitors, preserving the expected alternating low-pass structure while using values that can be sourced and modeled at RF.",
      "The electrical model does not stop at ideal L and C symbols. Inductor ESR, finite Q, self-resonance tendency, capacitor ESR/ESL, package pads, via inductance, 50 Ω microstrip sections, SMA launches, and interconnect delay are represented as cascaded two-port networks. ABCD matrices are combined in physical order and converted to S-parameters, which allows insertion loss, return loss, passband ripple, and 1 GHz rejection to be evaluated from the complete path.",
      "Component tolerances are sampled in Monte Carlo trials and checked against explicit passband/stopband gates. The chosen two-layer 1.60 mm FR-4 layout emphasizes a continuous reference plane, short shunt returns, controlled launches, and a corrected ground-via fence. REV_C reached zero DRC violations and zero unconnected items; the published RF values remain model predictions until a fabricated board is measured with calibrated de-embedding."
    ],
    "workflow": [
      {
        "text": "Define passband, allowable insertion loss/ripple, minimum return loss, stop frequencies, attenuation, impedance, and power.",
        "title": "Translate requirements into gates"
      },
      {
        "text": "Choose order and ripple, calculate g-values, scale to 50 Ω and cutoff, and inspect ideal sensitivity.",
        "title": "Synthesize the normalized ladder"
      },
      {
        "text": "Map to available high-Q inductors and C0G/NP0 capacitors with package, Q, SRF, ESR/ESL, and tolerance data.",
        "title": "Select RF components"
      },
      {
        "text": "Insert models for parts, pads, microstrip, vias, launches, and finite-Q loss in their physical order.",
        "title": "Build the PCB-aware cascade"
      },
      {
        "text": "Adjust standard values and geometry while retaining topology, then inspect S11, S21, ripple, and group delay.",
        "title": "Optimize against all gates"
      },
      {
        "text": "Run Monte Carlo samples, record failure frequencies and margins, and revise values whose sensitivity dominates.",
        "title": "Estimate manufacturing yield"
      },
      {
        "text": "Complete DRC/Gerbers, fabricate, perform SOLT or TRL calibration, de-embed fixtures where appropriate, and compare measured/model residuals.",
        "title": "Release and measure"
      }
    ]
  },
  "solar-power-generation": {
    "decisions": [
      {
        "decision": "Model the panel as a nonlinear source",
        "rationale": "Available voltage, current, and maximum power vary with environment and operating point.",
        "tradeoff": "Control and validation become more complex than fixed-voltage regulation but match actual PV behavior."
      },
      {
        "decision": "Make protection dominant over MPPT",
        "rationale": "Maximum energy extraction must never override component, storage, or load safety limits.",
        "tradeoff": "Energy is intentionally curtailed during boundary conditions."
      },
      {
        "decision": "Withhold numerical performance claims until hardware is fixed",
        "rationale": "Efficiency and yield depend on the selected panel, power stage, layout, thermal assembly, storage, and profile.",
        "tradeoff": "The record emphasizes defensible design methodology over an unsupported headline number."
      }
    ],
    "theory": [
      {
        "equation": "I = Iph − I0{exp[(V+IRs)/(nVT)]−1} − (V+IRs)/Rsh",
        "explanation": "The model produces the characteristic nonlinear I–V curve. Irradiance primarily changes available current, while temperature alters voltage and diode behavior; resistive terms shape the knee and losses.",
        "title": "Single-diode photovoltaic model",
        "variables": "Iph depends mainly on irradiance; I0 is diode saturation current; Rs and Rsh are series/shunt resistances; nVT describes junction behavior.",
        "why": "Treating a panel as a fixed-voltage battery would hide the moving maximum-power point and lead to incorrect converter and protection choices."
      },
      {
        "equation": "P = VI,   dP/dV = I + V(dI/dV) = 0 at MPP",
        "explanation": "To the left and right of the maximum, the sign of dP/dV indicates which direction should move the operating voltage. Practical trackers estimate this derivative or compare successive power samples.",
        "title": "Maximum-power condition",
        "variables": "V and I are panel operating voltage/current; MPP is the peak of the P–V curve.",
        "why": "The condition supplies a physical objective for MPPT rather than using a fixed voltage that is only optimal under one environment."
      },
      {
        "equation": "Buck: Vout = D Vin;   Boost: Vout = Vin/(1−D)",
        "explanation": "Topology selection depends on whether the required output is always below, always above, or crosses the panel voltage. Real duty range must include losses, startup, minimum on/off time, and control margin.",
        "title": "Ideal converter duty relations",
        "variables": "D is switching duty ratio under continuous-conduction ideal assumptions.",
        "why": "Duty relationships connect MPPT commands to the load reflected into the panel and prevent selecting a topology that cannot cover environmental extremes."
      },
      {
        "equation": "ΔIL ≈ VL·D/(Lfs),   ΔVout ≈ ΔIL/(8Cfs)",
        "explanation": "Inductor ripple affects peak current, conduction mode, copper/core loss, and source-current ripple. Capacitor ripple affects bus stability and stress. Exact forms depend on topology and ESR.",
        "title": "Ripple and stored energy",
        "variables": "L and C are energy-storage components; fs is switching frequency; VL is inductor voltage during the selected interval.",
        "why": "Sizing only from average power can overcurrent semiconductors and destabilize sensing or MPPT."
      },
      {
        "equation": "η = Pout/Pin,   Tj = Ta + PlossθJA,   E = ∫ Pout(t)dt",
        "explanation": "Instantaneous peak efficiency does not determine daily energy. Loss and thermal rise vary with operating point, and control overhead or startup behavior can matter at low irradiance.",
        "title": "Efficiency, heat, and energy yield",
        "variables": "η is conversion efficiency; Ploss becomes heat; θJA is thermal resistance; E is delivered energy over time.",
        "why": "The final engineering objective is safe delivered energy across a profile, not one nominal voltage or laboratory efficiency point."
      }
    ],
    "workDone": [
      "The solar-power study was organized from the photovoltaic source outward. The panel was modeled as a nonlinear current source whose I–V and P–V curves move with irradiance and cell temperature. Voltage and current sensing were placed at the source interface so input power and safe limits can be observed directly rather than inferred from the downstream load.",
      "A controlled DC–DC stage changes the effective load presented to the panel while regulating a usable DC bus. The design process covers topology choice from input/output voltage ranges, switching frequency, duty-cycle limits, inductor ripple, capacitor ripple, semiconductor conduction/switching loss, reverse-current behavior, and thermal paths. Maximum-power-point tracking adjusts the command from measured voltage and current while preserving current, voltage, and temperature protections.",
      "PCB current loops, switching nodes, gate drive, analog sensing returns, grounding, connectors, fusing, and energy-storage interfaces were treated as part of the converter. The project establishes the engineering architecture and governing calculations; it intentionally avoids publishing final efficiency, yield, or lifetime numbers without a fixed panel, converter build, storage element, load profile, and measured outdoor campaign."
    ],
    "workflow": [
      {
        "text": "Collect panel Voc, Isc, Vmpp, Impp versus temperature/irradiance and define bus, battery, or load voltage/current limits.",
        "title": "Define source and load envelopes"
      },
      {
        "text": "Compare buck, boost, or buck–boost coverage, efficiency, isolation need, reverse-current path, control range, and component stress.",
        "title": "Select converter topology"
      },
      {
        "text": "Calculate duty range, ripple, peak/RMS currents, voltage margin, inductor saturation, capacitor ripple rating, and semiconductor losses.",
        "title": "Size switching components"
      },
      {
        "text": "Set voltage/current/temperature scaling, ADC filtering, overvoltage, overcurrent, reverse polarity/current, fuse, and safe shutdown behavior.",
        "title": "Design measurement and protection"
      },
      {
        "text": "Estimate power from synchronized samples, update duty slowly enough for settling, and prioritize protection over tracking.",
        "title": "Implement MPPT with limits"
      },
      {
        "text": "Minimize high-di/dt loops, isolate switching nodes from sensing, manage ground returns, size copper, and provide thermal spreading.",
        "title": "Lay out the power path"
      },
      {
        "text": "Sweep source/load, irradiance proxies, startup, shading, temperature, faults, efficiency, tracking error, ripple, and accumulated energy.",
        "title": "Validate across profiles"
      }
    ]
  },
  "spectra-stm32": {
    "decisions": [
      {
        "decision": "Use separate Learning, Ready, and Frozen states",
        "rationale": "Baseline adaptation must be intentional and observable; otherwise a persistent emitter could gradually become normal.",
        "tradeoff": "State management adds operator and firmware complexity but protects the statistical reference."
      },
      {
        "decision": "Report score, class, reason, confidence, and health",
        "rationale": "These fields answer severity, pattern, cause, certainty, and system integrity separately.",
        "tradeoff": "The interface is richer than one alarm bit, but diagnosis and validation become far more precise."
      },
      {
        "decision": "Keep the monitor passive and non-identifying",
        "rationale": "Band-power evidence supports environment-change detection, not guaranteed emitter identity, content decoding, jamming, or geolocation.",
        "tradeoff": "The scope is narrower but matches what the sensors and algorithms can defensibly establish."
      }
    ],
    "theory": [
      {
        "equation": "μn = μn−1 + (x−μn−1)/n,   M2,n = M2,n−1 + (x−μn−1)(x−μn)",
        "explanation": "Welford's update calculates mean and variance without storing the full history and avoids subtracting two large nearly equal sums. A bounded or exponentially weighted variant can track slow environmental drift.",
        "title": "Online baseline statistics",
        "variables": "μn is running mean; M2 accumulates squared deviations; variance is M2/(n−1).",
        "why": "An embedded monitor needs numerically stable, constant-memory statistics at continuous sample rates."
      },
      {
        "equation": "Ti = μi + max(kσi, mmin)",
        "explanation": "The statistical term adapts to each band's variability while the fixed margin prevents an unrealistically tight threshold when the estimated variance is small.",
        "title": "Adaptive threshold",
        "variables": "μi and σi are learned baseline statistics for band i; k is a sigma multiplier; mmin is a minimum engineering margin.",
        "why": "One absolute threshold cannot handle different detector offsets, ambient levels, and noise across frequency bands."
      },
      {
        "equation": "Oi[n] = (1−α)Oi[n−1] + α·𝟙{xi[n] > Ti,occ}",
        "explanation": "Occupancy captures persistence rather than instantaneous height. A modest but sustained rise can therefore be distinguished from a single spike.",
        "title": "Occupancy estimate",
        "variables": "Oi is smoothed fraction of occupied samples; α sets memory; Ti,occ is the band occupancy threshold.",
        "why": "RF changes can appear as duty-cycle changes even when peak power is not extreme."
      },
      {
        "equation": "A = clip(Σj wj ej, 0, 100)",
        "explanation": "Each evidence term is independently bounded and linked to a reason code. The score summarizes severity, while the evidence vector retains the explanation.",
        "title": "Explainable anomaly score",
        "variables": "ej are normalized evidence terms such as power, step, occupancy, and broadband agreement; wj are documented weights.",
        "why": "A single opaque threshold is difficult to debug in the field. Explicit contributions support tuning, audit, and operator trust."
      },
      {
        "equation": "C = Cbase · qmaturity · qvalid · qhealth · qagreement",
        "explanation": "Confidence is reduced by missing or saturated channels, recent reset, immature learning, timing overrun, or storage/clock faults. Detection and confidence are therefore distinct outputs.",
        "title": "Confidence and state gating",
        "variables": "Each q is a [0,1] factor for baseline maturity, valid channels, subsystem health, and agreeing evidence.",
        "why": "The system must be allowed to say that an observation is uncertain or invalid rather than converting missing evidence into false assurance."
      }
    ],
    "workDone": [
      "SPECTRA-STM32 was designed as a passive four-band RF-environment monitor around the STM32H743. External detector/filter channels feed protected ADC inputs; firmware converts them into calibrated band-power observations, filters transient noise, and maintains a statistical baseline per channel. Learning, Ready, and Frozen states make it explicit when adaptation is allowed and prevent an anomaly from being immediately absorbed into the definition of normal.",
      "The detection layer separates evidence from classification. Baseline-relative power excess, rapid temporal change, occupancy change, noise-floor rise, narrowband dominance, and broadband agreement contribute individually traceable terms. A bounded composite score is accompanied by a class—None, Narrowband, Broadband, Temporal, Mixed, or Invalid—a reason bit mask, confidence, and health state. Invalid ADCs, saturation, immature baselines, storage faults, clock problems, resets, and missed deadlines reduce confidence rather than silently producing a normal result.",
      "Mission services include TFT status pages, RTC timestamps, microSD event records, UART telemetry, watchdog handling, reset-cause capture, CRC-protected configuration, and fault management. The source tree was built for STM32H743ZIT6 and produced valid ELF/HEX/BIN outputs with the archived footprint. Physical RF calibration, complete peripheral hardware, latency, EMC, and thermal validation remain hardware gates."
    ],
    "workflow": [
      {
        "text": "Map ADC counts to detector units, characterize offset/noise/saturation, and store calibration with CRC and version metadata.",
        "title": "Calibrate acquisition channels"
      },
      {
        "text": "Reject impossible readings, apply causal smoothing, track stale channels, and timestamp each processing cycle.",
        "title": "Filter and validate samples"
      },
      {
        "text": "Update mean, variance, noise floor, occupancy, and temporal descriptors only in authorized baseline states.",
        "title": "Learn the environment"
      },
      {
        "text": "Calculate normalized power excess, step, occupancy change, noise-floor rise, and cross-band pattern evidence.",
        "title": "Generate evidence terms"
      },
      {
        "text": "Map the evidence vector to anomaly class, score, reason mask, and confidence without discarding raw band measurements.",
        "title": "Classify with reasons"
      },
      {
        "text": "Update TFT, timestamp events, write structured microSD records, and transmit bounded UART telemetry.",
        "title": "Record and report"
      },
      {
        "text": "Inject saturation, channel loss, corrupt configuration, storage failure, clock/reset events, and deadline misses; verify safe states and watchdog recovery.",
        "title": "Exercise fault behavior"
      }
    ]
  },
  "vanta": {
    "decisions": [
      {
        "decision": "Preserve the linear capture as a reference",
        "rationale": "Nonlinear states should add observations, not erase the best conventional measurement.",
        "tradeoff": "The virtual aperture needs multiple captures or state transitions and therefore adds time and calibration burden."
      },
      {
        "decision": "Use center-frequency shifts as a control experiment",
        "rationale": "True RF features move predictably in baseband while DC/zero-IF artifacts remain tied to the receiver origin.",
        "tradeoff": "The scene must remain stable across captures for the comparison to be valid."
      },
      {
        "decision": "Require repeated-state statistics",
        "rationale": "A device imperfection is informative only when its signature is repeatable relative to drift and noise.",
        "tradeoff": "This narrows usable states but prevents random artifacts from being marketed as sensing dimensions."
      }
    ],
    "theory": [
      {
        "equation": "y = a1x + a3|x|²x + a5|x|⁴x + …",
        "explanation": "Odd-order complex-envelope terms place distortion near the desired band. Their coefficients change with RF/IF gain, device bias, and operating level, producing structured but non-ideal transfer behavior.",
        "title": "Complex memoryless nonlinearity",
        "variables": "x and y are complex baseband input/output; a1 is linear gain; higher odd-order terms create compression and intermodulation.",
        "why": "The polynomial is a compact first model for determining whether observed artifacts scale consistently enough to become features."
      },
      {
        "equation": "fIM3,L = 2f1−f2,   fIM3,U = 2f2−f1",
        "explanation": "Cubic terms mix the tones and create products close to the fundamentals, where ordinary filtering cannot remove them. Their amplitude rises approximately three decibels per one-decibel input increase in the weakly nonlinear region.",
        "title": "Third-order intermodulation",
        "variables": "f1 and f2 are the two input tones.",
        "why": "Known IM3 locations separate nonlinear artifacts from unrelated spectral peaks and provide a repeatable receiver-state indicator."
      },
      {
        "equation": "OIP3 ≈ Pout,tone + Δ/2,   IIP3 = OIP3 − G",
        "explanation": "Intercept points extrapolate linear fundamental and cubic-distortion slopes; they are figures of merit, not actual safe operating powers. Compression is measured directly when gain falls from its small-signal trend.",
        "title": "Compression and intercept interpretation",
        "variables": "Δ is the dB separation between a fundamental and its IM3 product; G is small-signal gain.",
        "why": "These metrics provide a common RF language for comparing gain states while avoiding the mistake of treating stronger distortion as extra calibrated signal power."
      },
      {
        "equation": "zk = [Pk(B1),…,Pk(Bq), IM3/fund, NF, Δf, DC, …]ᵀ",
        "explanation": "Absolute amplitudes can drift, so ratios and reference-normalized band energies are included alongside raw values. Features must be extracted with identical windows, FFT scaling, and capture duration.",
        "title": "State-feature vector",
        "variables": "zk describes receiver state k; band powers, spectral ratios, noise floor, frequency error, and DC features are calculated under common normalization.",
        "why": "A defined vector turns visual spectral changes into measurable, comparable observations suitable for clustering or estimation."
      },
      {
        "equation": "J = tr(Sbetween)/tr(Swithin),   Swithin = Σk Σi(zk,i−μk)(zk,i−μk)ᵀ",
        "explanation": "A useful virtual channel requires differences between gain/nonlinear states to exceed noise and drift within one state. A high ratio indicates separable, repeatable signatures.",
        "title": "Repeatability and separability",
        "variables": "Sbetween measures separation among state means; Swithin measures repeated-capture variation within each state.",
        "why": "One attractive spectrum is insufficient evidence. Repeatability statistics determine whether nonlinear artifacts can carry stable information."
      }
    ],
    "workDone": [
      "VANTA characterizes an RTL-SDR Blog V4 across controlled nonlinear operating states instead of treating every imperfection as unstructured error. In a two-tone campaign, known relative-frequency tones were captured with fixed sample rate and a 65,536-sample FFT record while input and tuner conditions were varied. Fundamental levels, third-order intermodulation products, compression behavior, harmonics, DC structure, and noise floor were extracted from consistently windowed spectra.",
      "A second campaign used broadcast-FM captures at 2.048 MSps across tuner gain states from 0 to 49.6 dB. Center-frequency shifts around the scene separated fixed RF content from zero-IF/DC artifacts. Spectral ratios, band energies, gain-dependent redistribution, frequency-error indicators, and repeated-capture statistics were assembled into a state signature while the least-distorted capture remained the reference observation.",
      "The virtual-aperture interpretation treats each repeatable receiver state as an additional measurement channel produced by the same physical front end. This interpretation is accepted only where repeated captures separate state-dependent structure from drift, quantization, AGC effects, temperature, and random noise. The results remain device- and configuration-specific until multi-unit calibration and blind-scene validation are completed."
    ],
    "workflow": [
      {
        "text": "Define two-tone spacing/power or broadcast scene, attenuation, center frequency, sample rate, bandwidth, and device serial/configuration.",
        "title": "Control the RF stimulus"
      },
      {
        "text": "Change one documented gain or tuning condition at a time and retain repeated captures after settling.",
        "title": "Sweep receiver states"
      },
      {
        "text": "Remove or report DC handling, apply a named window, correct coherent gain, scale FFT power, and preserve bin resolution.",
        "title": "Use consistent spectral estimation"
      },
      {
        "text": "Track fundamentals, IM2/IM3/harmonics, compression, image responses, spurs, and noise floor relative to expected frequency formulas.",
        "title": "Locate nonlinear products"
      },
      {
        "text": "Repeat with shifted center frequency; classify features that stay at RF versus those that remain at baseband zero or fixed digital bins.",
        "title": "Separate LO/DC artifacts"
      },
      {
        "text": "Calculate normalized feature vectors and within-state covariance across repeats, time, and temperature where available.",
        "title": "Build state signatures"
      },
      {
        "text": "Estimate state or input condition on held-out captures and compare with the conventional least-distorted observation channel.",
        "title": "Test blind separability"
      }
    ]
  },
  "vivaldi-antenna-balun": {
    "decisions": [
      {
        "decision": "Co-design the Vivaldi and balun",
        "rationale": "The radiator requires balanced excitation, and transition imbalance directly changes match, phase center, and pattern.",
        "tradeoff": "Optimization and measurement are more involved than treating the antenna as an isolated 100 Ω port."
      },
      {
        "decision": "Use 220 mm interferometer spacing",
        "rationale": "The separation increases phase sensitivity at the lower band and suits the physical apertures.",
        "tradeoff": "It exceeds λ/2 over much of 2–6 GHz, creating wrapped-angle ambiguities that require calibration and resolution logic."
      },
      {
        "decision": "Include tolerance and boundary studies",
        "rationale": "Feed gap, permittivity, loss, and open-space clearance can materially change a wideband result.",
        "tradeoff": "Simulation cost rises, but reported bandwidth is less dependent on one ideal mesh or material value."
      }
    ],
    "theory": [
      {
        "equation": "y(x) = c1 e^(Rx) + c2",
        "explanation": "The gradual taper transforms a confined slotline mode into a free-space end-fire wave over a broad band. Abrupt curvature creates reflection; an excessively long taper increases size and loss.",
        "title": "Exponential tapered slot",
        "variables": "R controls flare rate; constants c1 and c2 enforce the selected throat and aperture boundary points.",
        "why": "An analytic taper gives continuous geometry with a small set of interpretable optimization parameters."
      },
      {
        "equation": "S11 = b1/a1 |a2=0,   VSWR = (1+|S11|)/(1−|S11|)",
        "explanation": "The match includes the balun, throat, slot taper, substrate, and radiation transition. Port impedance or reference-plane changes can alter the displayed S11 without changing the physical antenna.",
        "title": "Broadband input match",
        "variables": "S11 is the complex reflected-wave ratio at the defined port reference plane.",
        "why": "A full-band criterion at the actual feed plane is necessary before gain or direction-finding results can be interpreted."
      },
      {
        "equation": "Vdiff = V+ − V−,   Vcm = (V+ + V−)/2,   CMRR = 20log10|Vdiff/Vcm|",
        "explanation": "Ideal balanced excitation has equal amplitudes and 180° phase difference, maximizing differential drive and minimizing common-mode current. Imbalance allows feedline and structure currents to radiate.",
        "title": "Differential and common mode",
        "variables": "V+ and V− are the two balanced-arm voltages.",
        "why": "The balun is part of the antenna. Quantifying common mode protects pattern symmetry and channel-to-channel phase calibration."
      },
      {
        "equation": "Δφ = (2πd/λ) sinθ + φcal  (mod 2π)",
        "explanation": "Path-length difference appears as inter-channel phase. When spacing exceeds λ/2, multiple angles can produce the same wrapped phase, requiring prior sector knowledge, multiple frequencies, or ambiguity resolution.",
        "title": "Phase interferometry",
        "variables": "d is antenna spacing; θ is arrival angle relative to broadside convention; φcal is residual channel phase offset.",
        "why": "The relation turns the two-antenna RF front end into an angle observable while explicitly revealing calibration and ambiguity limits."
      },
      {
        "equation": "Grealized = (4πAe/λ²)(1−|Γ|²),   Ae = ηap Aphys",
        "explanation": "Physical aperture, illumination, taper loss, conductor/dielectric loss, and mismatch jointly determine delivered gain. Increasing aperture can improve low-frequency directivity but enlarges the structure.",
        "title": "Aperture and realized gain",
        "variables": "Ae is effective aperture; ηap is aperture efficiency; Aphys is physical aperture area; Γ is input reflection coefficient.",
        "why": "This connects the large tapered opening to gain and explains why matching alone is not sufficient antenna evidence."
      }
    ],
    "workDone": [
      "The 2–6 GHz Vivaldi radiator and its feed transition were developed as one balanced RF front end. The tapered slot expands from a 0.50 mm feed region to a 122 mm aperture on a 155 × 215 mm RO4350B-like board. Taper rate, cavity geometry, feed position, aperture, board outline, conductor loss, dielectric loss, and open boundaries were included in the CST model.",
      "A dedicated balun transforms a conventional 50 Ω single-ended interface to the antenna's nominal 100 Ω differential feed. Differential amplitude/phase balance and common-mode suppression are treated as antenna-performance variables because feed current on the outside of a cable or an imbalanced arm can distort matching and radiation. Models and fabrication outputs were prepared for both the radiator and transition.",
      "Two complete antennas were then placed 220 mm apart for phase-interferometry analysis. Matching and mutual coupling were evaluated before applying the phase-to-angle relation. Reported simulation values include below −10 dB S11 over 2–6 GHz, representative directivity and efficiency, and very low modeled coupling; calibrated VNA, balun, cable, pattern, and two-channel receiver measurements remain the required hardware confirmation."
    ],
    "workflow": [
      {
        "text": "Set band, polarization, 50 Ω connector, 100 Ω differential target, board materials, antenna envelope, pair spacing, and angle sector.",
        "title": "Define the end-to-end interface"
      },
      {
        "text": "Choose throat, aperture, length, exponential rate, cavity, and feed position from wavelength and manufacturability constraints.",
        "title": "Synthesize the taper"
      },
      {
        "text": "Optimize impedance transformation, differential phase/amplitude balance, common-mode suppression, and transition loss across 2–6 GHz.",
        "title": "Design the balun concurrently"
      },
      {
        "text": "Include finite copper, dielectric loss, open-boundary sweeps, port-definition studies, adaptive mesh, and feed-gap/permittivity tolerances.",
        "title": "Run material-realistic EM analysis"
      },
      {
        "text": "Extract S11, surface currents, directivity, realized gain, efficiencies, patterns, beamwidth, and cross-polar behavior at representative frequencies.",
        "title": "Evaluate antenna evidence"
      },
      {
        "text": "Simulate both antennas with 220 mm spacing, inspect S11/S22/S21, phase-center behavior, and structural/cable coupling.",
        "title": "Evaluate the two-channel system"
      },
      {
        "text": "Measure antenna and balun S-parameters, common mode, gain/pattern, cable/receiver phase, coupling, and angle error over frequency.",
        "title": "Calibrate and verify hardware"
      }
    ]
  },
  "passbridge": {
  "decisions": [
    {
      "decision": "Choose a passive planar reflector",
      "rationale": "A metal surface redirects microwave energy without intermediate RF power or an amplifier.",
      "tradeoff": "The reflector cannot increase incident power and its usefulness depends on the geometry, alignment and polarization of both link segments."
    },
    {
      "decision": "Model finite steel and zinc conductivities",
      "rationale": "Surface currents and skin depths are important at 5.5 GHz; PEC alone would exclude modeled conductor losses.",
      "tradeoff": "Coating thickness, material properties and magnetic assumptions remain provisional rather than measured."
    },
    {
      "decision": "Transfer FEM-displaced surfaces to CST",
      "rationale": "Using actual numerical displacement tables preserves a traceable mechanical-to-EM calculation path.",
      "tradeoff": "Low-quality FEM elements and failure to achieve mesh convergence limit confidence in absolute deformation/stress."
    },
    {
      "decision": "Evaluate RCS toward the receiver",
      "rationale": "A peak-scattering direction cannot substitute for the specified receiver angle in a link budget.",
      "tradeoff": "Results represent modeled θ = 45°, φ = 0° geometry and do not guarantee performance elsewhere."
    }
  ],
  "theory": [
    {
      "title": "Electrically large metallic aperture",
      "equation": "λ₀ = c / f ≈ 54.51 mm at 5.5 GHz",
      "variables": "c is vacuum light speed; f is frequency; a 2 m panel is roughly 36.7 wavelengths wide.",
      "explanation": "An electrically large surface produces angle-sensitive coherent scattering.",
      "why": "Connects aperture size to the high-frequency SBR modeling approach and pointing resolution."
    },
    {
      "title": "Finite-conductor skin depth",
      "equation": "δ = 1 / √(π f μ σ)",
      "variables": "μ is permeability and σ is assumed conductivity; μr = 1 was used.",
      "explanation": "Provisional values yield about 1.65 µm for zinc and 2.77 µm for steel at 5.5 GHz.",
      "why": "Avoids assuming that a finite coated sheet has the same loss behavior as PEC."
    },
    {
      "title": "Bistatic radar cross section",
      "equation": "σᵦ = 4π (|Eφ|² + |Eθ|²)",
      "variables": "Eφ and Eθ are complex CST native far-field components under the project’s stated export normalization.",
      "explanation": "The field components at the fixed modeled receiving direction determine the calculated scattering cross section.",
      "why": "Receiver-direction RCS, not maximum angular-cut RCS, is the relevant input to a directional link budget."
    },
    {
      "title": "Two-segment bistatic link budget",
      "equation": "Pᵣ = EIRP Gᵣ λ₀² σᵦ / [(4π)³ R₁² R₂² Lₑₓₜ]",
      "variables": "EIRP 29 dBm, Gᵣ 23 dBi, R₁ = R₂ = 500 m and Lₑₓₜ = 6 dB in the stated scenario.",
      "explanation": "Scattered power is spread geometrically across both the incoming and outgoing legs.",
      "why": "Keeps passive redirection physically distinct from active relay amplification."
    },
    {
      "title": "Static wind pressure and surface interpolation",
      "equation": "p = ½ ρair Cf V²; û(x) = Σ(wᵢuᵢ) / Σwᵢ",
      "variables": "ρair = 1.225 kg/m³, Cf = 1.8; eight neighboring FEM samples define the inverse-distance weights.",
      "explanation": "Wind pressure produces a numerical displacement field, which is used to reconstruct the RF geometry.",
      "why": "Ensures electromechanical coupling is based on computed FEM output rather than arbitrary geometry deformation."
    },
    {
      "title": "OFDM nominal information rate",
      "equation": "R = Fs Ndata log₂M / (NFFT + NCP)",
      "variables": "Fs = 20 MHz, 52 data carriers, M = 4 QPSK, FFT length 64, cyclic prefix 16.",
      "explanation": "This configuration yields 26 Mbit/s before real PHY/MAC overhead and without field measurements.",
      "why": "Prevents treating a simplified packet simulation as commercial Wi-Fi throughput."
    }
  ],
  "workDone": [
    "The project specified an approximately 2 × 2 m flat galvanized-metal microwave reflector consisting of two 999 × 2000 mm sheets with a 2 mm seam, coating approximations, structural supports and fixed boundary conditions. The 5.5 GHz nominal path includes two 500 m unobstructed reflector legs, with direct line of sight blocked by assumption.",
    "COMSOL Multiphysics 6.4 was used to model 15/25/35 m/s simplified static wind pressures and export mechanical displacement fields. A Python process reconstructed the coated two-panel surface using inverse-distance interpolation. FEM displacement and mesh diagnostics, RF geometry manifests and native solver projects are archived.",
    "CST Studio Suite 2025 SBR evaluated a 5 × 5 X/Y pointing grid for each wind condition. The resulting 75 scattering cases provide 150 native TE/TM complex field exports. A Python postprocessor calculates receiver-direction bistatic RCS, received power and SNR from those native fields using the documented normalization.",
    "MATLAB R2025b uses the conditional link SNR in an uncoded 64-point QPSK-OFDM, 20 MHz, flat-AWGN packet simulation. Twelve reflected-link cases each have 200 finite packet trials and a model-derived rate. The study documents the missing full-wave, mesh convergence, structural, radio hardware and outdoor validation gates."
  ],
  "workflow": [
    {
      "title": "Freeze physical assumptions",
      "text": "Define 5.5 GHz, 500 + 500 m, 90° reflection, passive aperture dimensions, zinc/steel values and assumed radio parameters."
    },
    {
      "title": "Run COMSOL wind cases",
      "text": "Apply uniform idealized pressures for 15, 25 and 35 m/s; export displacement fields and evaluate numerical mesh sensitivity."
    },
    {
      "title": "Regenerate finite-thickness coated geometry",
      "text": "Interpolate the actual FEM front-surface deformation into metal solids and preserve provenance manifests."
    },
    {
      "title": "Compute polarization-resolved CST scattering",
      "text": "Sweep two ±0.2° pointing axes at five steps across three wind conditions; preserve 150 TE/TM native records."
    },
    {
      "title": "Reconstruct RCS and link power",
      "text": "Use CST’s native far-field convention at θ = 45°, φ = 0° to calculate bistatic RCS, power and conditional SNR."
    },
    {
      "title": "Run bounded OFDM simulation",
      "text": "Compare 12 reflected-link packet runs under flat AWGN and explicitly classify 26 Mbit/s as model-derived, not measured throughput."
    },
    {
      "title": "Define physical verification gates",
      "text": "Complete mesh convergence, assess joint stiffness, measure material properties and test calibrated reflector/link hardware."
    }
  ]
},
  "half-wave-dipole-antenna": {
  "workDone": [
    "Established the theoretical reference using the half-wave dipole model and defined an 850–950 MHz evaluation band.",
    "Created a full-wave model with finite-conductivity copper and nominal coaxial dielectric properties; archived the S11 response and mechanical CAD model.",
    "Documented the design, simulation evidence, potential applications and fabrication methodology in a technical report."
  ],
  "theory": [
    {
      "title": "Free-space wavelength",
      "equation": "λ₀ = c/f",
      "variables": "c is the speed of light; f is frequency.",
      "explanation": "The wavelength provides the fundamental electrical scale of a dipole.",
      "why": "It connects the design frequency with the ideal reference radiator."
    },
    {
      "title": "Input reflection",
      "equation": "Γ = (Zᵢₙ − Z₀)/(Zᵢₙ + Z₀), S11(dB) = 20 log₁₀|Γ|",
      "variables": "Zᵢₙ is complex input impedance and Z₀ is the port reference impedance.",
      "explanation": "The reflection coefficient quantifies mismatch at the defined reference plane.",
      "why": "It defines the impedance bandwidth using the −10 dB criterion."
    },
    {
      "title": "Standing-wave ratio",
      "equation": "VSWR = (1 + |Γ|)/(1 − |Γ|)",
      "variables": "Γ is the complex reflection coefficient.",
      "explanation": "VSWR is another representation of the port mismatch.",
      "why": "It provides an independent presentation of the same reflection data."
    },
    {
      "title": "Realized gain",
      "equation": "Gᵣ = D · ηₜ",
      "variables": "D is linear directivity and ηₜ is total efficiency.",
      "explanation": "Realized gain incorporates both dissipative and mismatch losses.",
      "why": "It distinguishes directional radiation from delivered-power performance."
    }
  ],
  "workflow": [
    {
      "title": "Define the reference",
      "text": "Establish nominal frequency, polarization and impedance bandwidth requirements."
    },
    {
      "title": "Model the assembly",
      "text": "Represent the radiators, feed and finite material properties in the electromagnetic model."
    },
    {
      "title": "Characterize numerical evidence",
      "text": "Record S11, VSWR and nominal-frequency radiation metrics."
    },
    {
      "title": "Archive the engineering record",
      "text": "Preserve the CAD model, simulation project, plot and technical report."
    }
  ],
  "decisions": [
    {
      "decision": "Use a tubular dipole",
      "rationale": "Evaluate a practical radiator rather than an idealized infinitesimal wire.",
      "tradeoff": "Finite dimensions and feed geometry affect the electromagnetic response."
    },
    {
      "decision": "Report impedance and radiation performance separately",
      "rationale": "An impedance match does not establish radiation efficiency or pattern quality.",
      "tradeoff": "Band-wide radiation and physical measurements remain separate verification tasks."
    }
  ]
},
"vhf-uhf-15w-pa": {
  "decisions": [
    {
      "decision": "Split 70–540 MHz into two cold-switched final PA paths",
      "rationale": "A single transformer-coupled 12.5 V MOSFET stage suffers from Bode-Fano matching degradation and severe leakage-inductance drain voltage spikes above 150 MHz.",
      "tradeoff": "Adds two cold-switched RF relays and band-select logic, but unlocks 10–13 W continuous coverage with safe Vdss margins and a 100% ferrite-free upper band."
    },
    {
      "decision": "Replace passive LC diplexer with cold-switched RF relays",
      "rationale": "Nonlinear ADS Harmonic Balance showed a 240 MHz Butterworth LC diplexer causing reactive load-pull at crossover (dropping power to 6.4 W and pushing peak drain voltage to 30.4 V).",
      "tradeoff": "Requires strict PTT=OFF cold-switching interlocks, but guarantees flat crossover power and disables DC bias on the inactive stage."
    },
    {
      "decision": "Select 0.8 mm 2-layer FR-4 (2 oz Cu) instead of 1.6 mm or 4-layer",
      "rationale": "Halves ground-via inductance at 540 MHz and yields a 1.48 mm 50 Ω microstrip width that mates cleanly with SMD RF pads at standard 2-layer fabrication cost.",
      "tradeoff": "Requires disciplined >99% continuous bottom GND plane routing and strict RF/DC zoning rather than relying on buried inner ground layers."
    }
  ],
  "theory": [
    {
      "equation": "Gp = Pout/Pin,   PAE = (Pout − Pin)/PDC × 100%",
      "explanation": "Total system PAE accounts for all three active stages—pre-driver, 1 W driver, and active final MOSFET—connecting RF output directly to DC current draw and thermal dissipation.",
      "title": "Cascade gain and system PAE",
      "variables": "Pin is 0 to +5 dBm SDR drive; Pout is 10.2–13.0 W CW output; PDC is total DC input power across all active rails.",
      "why": "High cascade gain (41.8–46.6 dB) must be paired with verified nonlinear efficiency so thermal dissipation remains within safe heatsink limits."
    },
    {
      "equation": "K = (1 − |S11|² − |S22|² + |Δ|²) / (2|S12 S21|) > 1,   |Δ| < 1",
      "explanation": "A 45 dB wideband cascade can easily self-oscillate if reverse isolation, interstage attenuation, or drain-to-gate feedback is neglected. Unconditional stability is verified across the full band.",
      "title": "Unconditional cascade stability",
      "variables": "Sij are two-port S-parameters of the full 3-stage cascade; Δ = S11 S22 − S12 S21.",
      "why": "Achieving K >= 11.16 with S11 <= -23 dB ensures stable operation prior to large-signal Harmonic Balance and bench power bring-up."
    },
    {
      "equation": "Vd,peak < VDSS,max (30 V),   Id,peak < ID,max (4 A)",
      "explanation": "Low-voltage RF MOSFETs have tight drain breakdown ceilings. Nonlinear load-line verification under realistic finite-Q passives and transformer coupling checks both internal drain voltage and peak current.",
      "title": "Nonlinear safe operating area (SOA)",
      "variables": "Vd,peak and Id,peak are time-domain peak internal drain voltage and current from 5th-order Harmonic Balance.",
      "why": "Small-signal matching alone cannot detect harmonic drain voltage peaking that destroys RF MOSFETs on first power-up."
    },
    {
      "equation": "Tj = Ta + Pdiss(θJC + θCS + θSA)",
      "explanation": "Direct insulator-free mounting of grounded source tabs onto an aluminum heatsink minimizes case-to-sink thermal resistance, while cascaded DC regulation prevents linear regulator thermal runaway.",
      "title": "Thermal derating and heat path",
      "variables": "Tj and Ta are junction and ambient temperatures; θJC, θCS, and θSA form the series thermal resistance to ambient.",
      "why": "Continuous-wave 10–13 W operation requires both RF power devices and linear regulators to stay well within thermal derating margins."
    }
  ],
  "workDone": [
    "Analytical Bode-Fano, load-line, and ferrite flux-saturation studies established why forcing a single 12.5 V MOSFET transformer stage across 70–540 MHz is physically untenable, motivating a dual-band switched final stage paired with an integrated 2-stage SDR driver.",
    "The complete 3-stage cascade was synthesized and verified in Keysight ADS 2025 using finite-Q passive models, S-parameter stability sweeps, and 6-point 5th-order Harmonic Balance simulations across 70–520 MHz, confirming 10.2–13.0 W output, 45.8–66.5% PAE, K >= 11.16, and full semiconductor SOA compliance.",
    "Following independent PDR and CDR Red-Team audits, the hardware was implemented on a 145 × 90 mm, 2-layer 0.8 mm FR-4 (2 oz Cu) PCB in KiCad 9 with controlled 1.48 mm 50 Ω microstrip routing, >99% continuous bottom GND plane, 291 stitching vias, self-contained local CAD libraries, 0 ERC/DRC errors and warnings, and a 7-step ATP."
  ],
  "workflow": [
    { "title": "Define wideband & budget bounds", "text": "Establish 70–540 MHz coverage, 0 to +5 dBm SDR drive, 10–15 W CW output, and 2-layer FR-4 cost constraints." },
    { "title": "Verify full cascade in ADS 2025", "text": "Run S-parameter stability sweeps and 5th-order Harmonic Balance across 70, 144, 240, 350, 433, and 520 MHz." },
    { "title": "Conduct Red-Team PDR/CDR audits", "text": "Enforce Vdss/Id margins, C0G RF-path dielectrics, cascaded LDO derating, fail-safe pull-down bias, and cold-switching interlocks." },
    { "title": "Execute 2-layer RF PCB & 0-defect gate", "text": "Complete linear 50 Ω microstrip layout, continuous bottom GND stitching, 0-error/0-warning ERC & DRC, and 7-step ATP." }
  ]
},
"minibda-rf-r2": {
  "decisions": [
    {
      "decision": "Six independent wideband RF paths instead of integrated duplexers on R2",
      "rationale": "Decouples active RF chain bring-up and PA matching validation from obsolete/high-loss duplexer parts (e.g., Qorvo 856979 EOL, CTS UPD028A insertion loss > 2.2 dB).",
      "tradeoff": "Requires external band-selective duplexers/diplexers and shielding before any live antenna connection."
    },
    {
      "decision": "6-layer 1.6 mm ENIG stackup with dedicated L2/L5 ground planes",
      "rationale": "Separates L1 50 Ω RF traces from L3 control/detection and L4 split power while giving QFN/SOT-89 thermal pads short return paths.",
      "tradeoff": "Higher fabrication cost than 2-layer FR-4 and requires filled/capped via-in-pad confirmation from the PCB house."
    }
  ],
  "theory": [
    {
      "equation": "F_total = F1 + (F2 − 1)/G1 + (F3 − 1)/(G1 G2) + …",
      "explanation": "The first active stage and any loss ahead of it dominate total receiver noise figure. Three cascaded ADL5611 gain blocks add ~66.6 dB nominal small-signal gain before the TQP7M9104 PA.",
      "title": "Cascaded gain and Friis noise figure",
      "variables": "Fi and Gi are linear stage noise factors and gains across the PE43711B-Z + 3× ADL5611 + TQP7M9104 chain.",
      "why": "Front-end loss directly degrades uplink sensitivity and cell-edge SNR."
    },
    {
      "equation": "P_PA,peak ≈ P_out,avg + L_output + PAPR",
      "explanation": "High-PAPR OFDM/LTE signals drive the PA well above average output power on waveform peaks; +20 dBm avg + 3 dB output loss + 10 dB PAPR implies +33 dBm (~2 W) peak at the PA.",
      "title": "Linearity and PAPR peak-power headroom",
      "variables": "P_out,avg is average output power; L_output is post-PA loss; PAPR is peak-to-average power ratio.",
      "why": "Peak compression causes spectral regrowth, degraded EVM, and ACLR mask violations."
    },
    {
      "equation": "L_iso > G_BDA + M_stability",
      "explanation": "Donor and service antennas form a closed air-gap feedback loop. If active gain exceeds isolation at any 360° phase frequency, the repeater self-oscillates.",
      "title": "Feedback stability and antenna isolation",
      "variables": "L_iso is antenna-to-antenna isolation (dB); G_BDA is active gain (dB); M_stability is safety margin (10–15 dB).",
      "why": "Prevents spurious oscillation and network interference."
    },
    {
      "equation": "W = 0.35 mm, gap = 0.23 mm, H = 0.20 mm (L1–L2)",
      "explanation": "Starting GCPW/microstrip geometry on L1 over continuous L2 GND provides a controlled 50 Ω environment that the fabricator tunes to the actual production stackup.",
      "title": "GCPW transmission-line & grounding physics",
      "variables": "W is trace width, gap is coplanar clearance, and H is L1–L2 dielectric thickness.",
      "why": "Minimizes impedance mismatch, parasitic ground inductance, and inter-stage coupling."
    }
  ],
  "workDone": [
    "Completed the 6-layer, 142 × 192 mm KiCad 9.0.7 PCB layout containing six independent wideband RF paths (PE43711B-Z, 3× ADL5611, TQP7M9104, BAT15-03W), 74HC4052 telemetry mux, and four TSR 2-2450 5 V / 2 A supply modules.",
    "Verified 0 DRC violations, 0 unconnected pads, 0 footprint errors, and 0 ERC errors/warnings via kicad-cli with --severity-all and --schematic-parity.",
    "Published the complete public GitHub repository (csondurr/MiniBDA_RF_R2) with KiCad sources, BOM, Placement.csv, Assembly.pdf, CAM review archive, four CST Studio Suite antenna models, and full theory-of-operation README."
  ],
  "workflow": [
    { "title": "Define 6-path wideband platform", "text": "Assign three DL/UL pairs (J104→J115) sharing a common wideband evaluation chain." },
    { "title": "Implement 6-layer RF PCB", "text": "Route controlled-impedance L1 RF paths over continuous L2/L5 GND planes with L3 control and L4 split power." },
    { "title": "Verify DRC / ERC & CAM package", "text": "Run kicad-cli sign-off (0/0) and export 12 review Gerbers, Excellon drills, BOM, and centroid files." },
    { "title": "Publish review archive & CST models", "text": "Share full hardware package and four CST antenna simulations on GitHub with open engineering blockers documented." }
  ]
},
"uwb-drgh-218": {
  "decisions": [
    {
      "decision": "Replace rectangular back-short with X-axis cylindrical back-cavity (R_cav = 6.00 mm)",
      "rationale": "A conventional rectangular back-cavity produces sharp λg/2 short-circuit notches across a 9:1 band; the curved cylindrical wall distributes reflection phase and eliminates mid-band nulls.",
      "tradeoff": "Requires precision CNC milling or split-block machining of the cylindrical rear cavity."
    },
    {
      "decision": "Enclose Ø4.25 mm PTFE coaxial bore completely inside s_ridge = 4.41 mm bottom ridge",
      "rationale": "When s_ridge < D_out, the coaxial bore breaks through the lateral walls of the ridge, creating twin side slots that excite an 8 GHz cavity resonance. Increasing s_ridge to 4.41 mm sealed the slots and jumped ≤ −10 dB coverage from 46.2% to 96.0%.",
      "tradeoff": "Requires tight ±0.03 mm CNC tolerance on the 0.08 mm lateral ridge walls around the bore."
    },
    {
      "decision": "100% real lossy metals (Aluminum 6061-T6, Brass, Annealed Copper, PTFE) — zero PEC, zero absorber",
      "rationale": "Idealized PEC hides ohmic/skin-effect losses at 18 GHz (δ = 0.63 µm in Al 6061), while cavity absorbers degrade 18 GHz efficiency to ~46%. Pure lossy-metal optimization preserved 90.2%–100% radiation efficiency.",
      "tradeoff": "Requires multi-variable full-wave optimization rather than absorber damping to suppress cavity modes."
    }
  ],
  "theory": [
    {
      "title": "Transverse Resonance Method (TRM)",
      "equation": "cot(kc(a−s)/2) − (b/d)tan(kc s/2) − Bc/Y01 = 0",
      "variables": "a = 30 mm, b = 15 mm, s = 4.41 mm, d = 0.75 mm, kc = 2πfc/c, Bc/Y01 = Cohn step susceptance.",
      "explanation": "Ridge loading concentrates E-field capacitance at the center of the waveguide, lowering TE10 cutoff below 1.8 GHz while pushing TE30 upward.",
      "why": "Establishes the fundamental 9:1 single-mode bandwidth limit before 3D EM simulation."
    },
    {
      "title": "Exact 50.0 Ω Coaxial Launcher & TE11 Cutoff",
      "equation": "Z_coax = (60/√εr) ln(D_out/d_in) = 50.01 Ω,   fc,TE11 = 23.85 GHz",
      "variables": "εr = 2.1 (PTFE), d_in = 1.27 mm (Cu), D_out = 4.25 mm.",
      "explanation": "Guarantees exact 50 Ω reference impedance and pure single-mode TEM excitation well above 18 GHz.",
      "why": "Prevents coaxial port mismatch and higher-order feed distortion at Ku-band."
    },
    {
      "title": "Exponential + Linear Ridge Impedance Taper",
      "equation": "y(z) = d/2 + a1(e^(R z) − 1) + a2 z",
      "variables": "d = 0.75 mm, R = 0.040 mm⁻¹, a2 = 0.025, a1 = 0.3125 mm, L_flare = 120 mm.",
      "explanation": "Smoothly transforms the 50 Ω ridged waveguide throat to the 377 Ω free-space aperture (110 × 82 mm).",
      "why": "Provides broadband impedance matching with minimal reflection ripples."
    },
    {
      "title": "Power-Balance & Realized Gain",
      "equation": "G_realized = D · η_rad · (1 − |S11|²)",
      "variables": "D = directivity, η_rad = radiation efficiency, |S11| = input reflection magnitude.",
      "explanation": "Links 3D aperture directivity, finite-conductivity metal losses, and port mismatch into delivered farfield gain.",
      "why": "Verified to 0.01% across all five CST farfield monitor frequencies (2, 6, 10, 14, 18 GHz)."
    },
    {
      "title": "Hammerstad–Bekkadal Surface Roughness",
      "equation": "Rs,eff = √(π f μ0 / σ) · [1 + (2/π) arctan(1.4 (Ra/δ)²)]",
      "variables": "σ = 3.56×10⁷ S/m (Al 6061), δ = 0.63 µm @ 18 GHz, Ra ≤ 0.8 µm.",
      "explanation": "Quantifies additional ohmic loss when CNC surface roughness approaches the 18 GHz skin depth.",
      "why": "Directly sets the Ra ≤ 0.8 µm internal finish specification on the CNC manufacturing drawing."
    }
  ],
  "workDone": [
    "Derived the 2–18 GHz double-ridged waveguide cutoffs, Cohn step susceptance, power-voltage characteristic impedance, and exact 50.01 Ω PTFE SMA coaxial launcher (D_out = 4.25 mm, fc,TE11 = 23.85 GHz) from first principles in Python.",
    "Built a 100% parametric, real lossy-metal (Aluminum 6061-T6, Brass, Annealed Copper, PTFE — zero PEC) 3D Burns–Leuchtmann–Vahldieck cylindrical back-cavity DRGH in CST Studio Suite 2025 with YZ magnetic symmetry.",
    "Executed 5-variable Nelder–Mead full-wave optimization (R_cav, z_cav, d_gap, s_ridge, z_pin), discovering the side-slot enclosure condition (s_ridge = 4.41 mm > D_out = 4.25 mm) that raised ≤ −10 dB coverage to 96.0% (2.65–18.00 GHz continuous, −19.87 dB @ 18 GHz) with 4.78–17.97 dBi realized gain and 90.2%–100% radiation efficiency.",
    "Generated and published the complete CNC manufacturing package (3D STEP solid, 4-view ISO A3 AutoCAD DWG with 4-hole 4× M2.5 SMA flange detail, and 101-point Wire-EDM ridge contour CSV) alongside the CST project and verified plots on GitHub."
  ],
  "workflow": [
    { "title": "First-principles RF synthesis", "text": "Compute TRM cutoffs, Z_∞, 50.0 Ω SMA coax dimensions, and exponential+linear flare profile." },
    { "title": "Lossy-metal 3D CST modeling", "text": "Build parametric cylindrical back-cavity DRGH with Al 6061, Brass, Annealed Cu, and PTFE (zero PEC)." },
    { "title": "5-variable full-wave optimization", "text": "Optimize feed/cavity geometry for S11 ≤ −10 dB across 2–18 GHz with YZ magnetic symmetry." },
    { "title": "3D farfield & power-balance audit", "text": "Verify Directivity, Realized Gain (4.78–17.97 dBi), η_tot = η_rad(1−|S11|²), Smith Chart, and Group Delay." },
    { "title": "CNC CAD production release", "text": "Export 3D STEP, 4-view ISO AutoCAD DWG, and 101-point Wire-EDM CSV to GitHub." }
  ]
},
"openvnf-18g": {
  "decisions": [
    {
      "decision": "Two-port differential shielded stripline H-loop (D = 0.85 mm) instead of planar Marchand balun",
      "rationale": "A planar λg/4 balun exceeds 3.7 m at 10 MHz on FR4. Differential excitation creates a midpoint virtual electric wall, doubling SRF to ~22.0 GHz while stacking physical Faraday shielding with differential CMRR.",
      "tradeoff": "Requires 2-port VNA virtual-balun subtraction (via 2x-Thru de-embedding) for full 18 GHz CMRR; 1-port SA users are served via the onboard TC1-1-13MA+ low-band option."
    },
    {
      "decision": "Relocate Ez monopole to x = 15.05 mm behind a 12-via ground isolation fence (x = 14.30 mm)",
      "rationale": "Placing Ez between H+ and H− yielded −8.43 dB mutual coupling at 18 GHz. Moving Ez behind a 0.70 mm-pitch GND isolation wall suppressed worst-case |S_Ez,Hd| to −60.98 dB across 0.1–18 GHz.",
      "tradeoff": "Widens the probe nose slightly from 5.0 mm to 5.6 mm while preserving sub-millimeter spatial registration."
    },
    {
      "decision": "Strictly OSP surface finish + 0.80 mm 18 GHz SMAs (Amphenol 132432 / Cinch 142-0701-881)",
      "rationale": "At 18 GHz (δ_Cu = 0.49 µm), ENIG's 3–6 µm ferromagnetic nickel adds 20–40% conductor loss; standard 1.60 mm SMAs leave a 0.80 mm air gap on 0.80 mm FR4.",
      "tradeoff": "OSP requires clean soldering and 50–75 µm UV-epoxy tip encapsulation for long-term oxidation and ESD protection."
    }
  ],
  "theory": [
    {
      "title": "Differential Virtual-Ground Self-Resonant Frequency",
      "equation": "f_SRF,diff = 2 f_SRF,SE ≈ c0 / (2π D √ε_eff) ≈ 22.0 GHz",
      "variables": "D = 0.85 mm, ε_eff = 4.11 (JLC04081H-3313), c0 = 2.998×10⁸ m/s.",
      "explanation": "Differential symmetry forces a virtual ground at the loop midpoint, cutting resonant electrical length in half.",
      "why": "Keeps the entire 100 MHz–18 GHz band strictly below loop self-resonance."
    },
    {
      "title": "Hammerstad–Bekkadal Copper Roughness (Rq = 0.80 µm @ 18 GHz)",
      "equation": "kr = 1 + (2/π) arctan(1.4 (Rq/δ_Cu)²) = 1.8333,   σ_eff = σ_Cu / kr² = 1.726×10⁷ S/m",
      "variables": "δ_Cu = 0.49 µm @ 18 GHz, σ_Cu = 5.8×10⁷ S/m, Rq = 0.80 µm.",
      "explanation": "Accounts for excess ohmic loss when copper surface roughness exceeds the 18 GHz skin depth.",
      "why": "Directly applied to all copper conductors in the converged 5-port CST Studio 2025 model."
    },
    {
      "title": "Mixed-Mode Coupling & Ez–H Differential Isolation",
      "equation": "Sd1 = (S31 − S41)/√2,   S_Ez,Hd = (S53 − S54)/√2 ≤ −60.98 dB",
      "variables": "Ports 1–2 = CalLine, Ports 3–4 = H+/H−, Port 5 = Ez.",
      "explanation": "Extracts pure antisymmetric magnetic flux linkage while verifying < −60 dB crosstalk from the electric channel.",
      "why": "Guarantees decoupled simultaneous (Hy, Ez) reconstruction."
    },
    {
      "title": "2×2 Complex Calibration Matrix & GUM Uncertainty",
      "equation": "‖δx‖/‖x‖ ≤ κ(C) ‖δV‖/‖V‖ (κ = 1.0592),   U(k=2) = ±1.31 / ±2.37 dB",
      "variables": "κ(C) = matrix condition number, uc = RSS standard uncertainty.",
      "explanation": "Bounds field-inversion error amplification and quantifies full JCGM 100:2008 calibration uncertainty.",
      "why": "Provides IEC TS 61967-3 and IEEE Std 1309 metrological traceability."
    }
  ],
  "workDone": [
    "Derived the differential shielded stripline loop SRF, causal Djordjevic–Sarkar FR4 dispersion, Hammerstad rough-copper conductivity (kr = 1.8333, σ_eff = 1.726×10⁷ S/m), and asymmetric JLC04081H-3313 50-Ω geometry (W50 = 0.139 mm stripline, W50 = 1.136 mm L1→L3 CalLine).",
    "Verified the full 5-port model in CST Studio Suite 2025 (ZERO PEC, Solid.Insert copper preservation) with 0.019 dB mesh convergence at 18 GHz, −60.98 dB Ez–H isolation, 0.99064 passivity, 0.00380 reciprocity, and 0.036 dB insertion-loss agreement with Keysight ADS 2025.",
    "Built and DRC-verified two standalone 4-layer KiCad 9.0 PCBs (0 errors, 0 unconnected), exported 10-layer JLCPCB Gerber ZIPs + cropped vector Gerber PDFs, designed the 3D-printable OpenSCAD ferrite handle, and wrote a realistic VNA de-embedding script.",
    "Authored and published a complete 2-column IEEE Transactions manuscript (DOCX + PDF with 14 native OMML/MathType equations) alongside all open-source files under CERN-OHL-S-2.0 and MIT licenses."
  ],
  "workflow": [
    { "title": "First-principles EM & FR4 synthesis", "text": "Compute differential SRF, causal FR4 dispersion, Hammerstad roughness, and 50-Ω 3313 dimensions." },
    { "title": "Converged 5-port CST & ADS co-verification", "text": "Verify 0.019 dB mesh convergence, −60.98 dB Ez–H isolation, passivity, reciprocity, and 0.036 dB ADS agreement." },
    { "title": "0-DRC KiCad 9.0 PCB & Gerber release", "text": "Generate 4-layer JLC04081H-3313 OSP Gerbers, cropped vector PDFs, and 3D-printable ferrite handle." },
    { "title": "Calibration, de-embedding & IEEE paper", "text": "Deliver 2x-Thru VNA de-embedding, GUM uncertainty budget, 5×5 .s5p, and full IEEE DOCX/PDF manuscript." }
  ]
},
"lband-antenna": {
  "decisions": [
    {
      "decision": "Air-cavity 6×6 via-less AMC (9.0 mm air + 0.8 mm FR-4) instead of solid 1.6 mm FR-4 AMC",
      "rationale": "Solid 1.6 mm FR-4 limits ±90° phase bandwidth to 5.4% and absorbs ~75% of power (−6 dB). Suspending thin FR-4 patches 9 mm over ground stores >90% of magnetic energy in air, delivering 32.4% phase bandwidth and 90.6–94.2% radiation efficiency.",
      "tradeoff": "Requires 4 non-metallic M3×9.0 mm Nylon PA66 standoffs instead of a single monolithic substrate."
    },
    {
      "decision": "Shallow copper-lined FR-4 perimeter cavity (168×168×18.0 mm) with 8 mm via stitching",
      "rationale": "Suppresses edge diffraction and back-lobe spillover, lifting F/B ratio above 21 dB and pushing realized RHCP gain to 8.92–9.99 dBic.",
      "tradeoff": "Adds 4 inexpensive 0.8 mm FR-4 wall strips soldered around the bottom ground PCB."
    },
    {
      "decision": "SMD TTM/Anaren X3C14F1-03S 90° hybrid + 2× Johanson 1720BL15B0050 baluns instead of planar FR-4 BLC",
      "rationale": "Eliminates common-mode imbalance and FR-4 branch-line losses while keeping full-system worst-case AR ≤ 1.30 dB and gain at 7.59–8.66 dBic.",
      "tradeoff": "Adds ~$5 in off-the-shelf SMD components on the underside of the bottom ground PCB."
    }
  ],
  "theory": [
    {
      "title": "Air-Cavity AMC Resonance & Phase Bandwidth",
      "equation": "L_amc = μ0 h_amc,   FBW_±90° ≈ 2π h_amc / λ0 = 32.4% (1.385–1.912 GHz)",
      "variables": "h_amc = 9.8 mm (9.0 mm air + 0.8 mm FR-4), λ0 = 185.6 mm @ 1.615 GHz.",
      "explanation": "Air-gap inductance dominates over thin FR-4 dielectric loss, widening in-phase reflection across all L-band satellite channels.",
      "why": "Makes the antenna naturally immune to ±5% FR-4 permittivity batch variations."
    },
    {
      "title": "Aperture Directivity Limit & Cavity Enhancement",
      "equation": "D_max = 4π A / λ0² = 10.13 dBi @ 1.615 GHz",
      "variables": "A = 168 × 168 mm² = 0.028224 m².",
      "explanation": "Shallow copper walls suppress back radiation and edge fringing losses, achieving >90% aperture illumination efficiency.",
      "why": "Confirms that 8.92–9.99 dBic realized gain is physically consistent with the 168×168 mm aperture."
    },
    {
      "title": "IEEE Std 145 RHCP Projection & Axial Ratio",
      "equation": "E_RHCP = (E_θ + j E_φ)/√2,   AR = 20 log10((|E_R|+|E_L|)/||E_R|−|E_L||)",
      "variables": "Quadrature 0° / −90° excitation of orthogonal X and Y bowtie dipoles.",
      "explanation": "Balanced symmetric arms yield 0.14–0.93 dB core AR and 0.92–1.30 dB worst-case full-system AR.",
      "why": "Minimizes polarization mismatch loss for Inmarsat, GPS L1, Iridium, and NOAA HRPT downlinks."
    }
  ],
  "workDone": [
    "Designed and verified the 6×6 air-cavity via-less AMC unit cell in CST Studio 2025 (f0 = 1.626 GHz, 32.4% ±90° phase bandwidth, −0.64 dB loss on real lossy FR-4, 0 PEC).",
    "Simulated the full 3D shallow-cavity crossed-bowtie antenna across 3 FR-4 tolerance corners (εr = 4.20, 4.35, 4.60) and a Gerber-synced 0.035 mm (1 oz) copper model with all 8 Nylon PA66 standoffs, achieving 8.92–9.99 dBic gain, 90.6–94.2% radiation efficiency, and >99.92% closed power balance.",
    "Performed full-system RF cascade co-simulation with datasheet TTM/Anaren X3C14F1-03S and Johanson 1720BL15B0050 losses/imbalances (7.59–8.66 dBic, 0.92–1.30 dB AR).",
    "Generated 4 Red Team audited, JLCPCB-ready 2-layer RS-274X Gerber+Drill ZIP packages, a 5-page Gerber-parsed vector PDF, BOM, RHCP assembly polarity guide, and VNA/Spinning-Linear measurement procedure."
  ],
  "workflow": [
    { "title": "AMC unit-cell synthesis", "text": "Tune 25.44 mm square patch over 9.0 mm air gap to center 0° reflection phase at 1.62 GHz." },
    { "title": "3D cavity & 3-corner FR-4 verification", "text": "Verify 0-PEC 0.035 mm copper model, ±76.5/±38 mm Nylon standoffs, and >99.92% power balance." },
    { "title": "Full-system SMD feed co-simulation", "text": "Cascade X3C14F1-03S + 2× 1720BL15B0050 losses and worst-case amplitude/phase imbalance." },
    { "title": "3-round Red Team Gerber release", "text": "Export 4 JLCPCB 2-layer ZIPs, 5-page vector PDF, BOM, and RHCP assembly/test documentation." }
  ]
},
"quad-port-multi-band-rhcp-gnss-antenna": {
  "decisions": [
    {
      "decision": "Frequency-independent 4-arm 64° bowtie (h = 42 mm) instead of stacked dual-band circular patches",
      "rationale": "Stacked patches suffer from narrow bandwidth, probe-inductance bottlenecks, and 8–10 mm inter-band ΔPCO. A single-plane 64° bowtie delivers flat ~105 Ω resistance and 666 MHz continuous −15 dB bandwidth (1.134–1.800 GHz) with 95.6–96.7% radiation efficiency on lossy FR-4.",
      "tradeoff": "Increases overall height to 43.7 mm (still more compact and 10× lighter than 60–90 mm CNC aluminum choke rings)."
    },
    {
      "decision": "4× 42 mm 75 Ω RG-179 coax feeds as native λg/4 impedance transformers instead of 50 Ω RG-405",
      "rationale": "At 1.227 GHz, 42 mm of 50 Ω RG-405 (VF = 0.695) inverts 114 Ω down to 21.9 Ω. Using 75 Ω RG-179 turns the vertical feed cable itself into a built-in quarter-wave transformer (75²/105–114 ≈ 49.3–53.6 Ω), delivering a direct 50 Ω interface at the bottom PCB.",
      "tradeoff": "Requires phase-matched (±0.5 mm) 75 Ω RG-179 PTFE miniature coax assemblies."
    },
    {
      "decision": "Air-suspended dual-band concentric EBG choke-ring (h = 10 mm, 16× M3 brass standoffs)",
      "rationale": "Thin 1.6 mm FR-4 mushroom EBG yields <1.5% stopband width at L-band. Raising two concentric copper rings 10 mm on M3 brass vias yields L = 12.57 nH and >25% fractional TM0 surface-wave stopbands for both L1 and L2/L5.",
      "tradeoff": "Requires 16× M3×10 mm brass standoffs with mask-opened copper pads on PCB-1 and PCB-2."
    }
  ],
  "theory": [
    {
      "title": "Quad-Port C4 Active Reflection & Sequential Phase",
      "equation": "S_act,1(f) = S11 − j S21 − S31 + j S41 ≤ −17.81 dB",
      "variables": "Fourfold 0° / −90° / −180° / −270° excitation across 1.164–1.610 GHz (VSWR 1.088–1.295).",
      "explanation": "Sequential phase excitation cancels asymmetric higher-order modes and locks broadband active match across all GNSS constellations.",
      "why": "Delivers 666 MHz continuous −15 dB bandwidth (1.1344–1.8000 GHz) from a single planar FR-4 radiator."
    },
    {
      "title": "Native Quarter-Wave Coaxial Impedance Transformation",
      "equation": "Z_bottom = Z0² / Z_ant = 75² / (105–114 Ω) = 49.3–53.6 Ω",
      "variables": "42 mm 75 Ω RG-179 PTFE coax (VF ≈ 0.70, electrical length ≈ λg/4 at L2).",
      "explanation": "Converts the native 105–114 Ω bowtie impedance directly to 50 Ω at the bottom ground plane without extra matching networks.",
      "why": "Eliminates the 21.9 Ω mismatch caused by 50 Ω RG-405 vertical feed cables."
    }
  ],
  "workDone": [
    "Engineered and simulated the 3-PCB air-gap 4-arm 64° bowtie + dual-band EBG choke-ring in CST Studio Suite 2025 with zero PEC (1 oz annealed copper, lossy FR-4 tan δ = 0.02, lossy 2.1 pF Rs = 0.7 Ω 0603 SMD capacitors).",
    "Verified 666 MHz continuous −15 dB active RHCP bandwidth (1.1344–1.8000 GHz), −17.81 to −30.47 dB active S11, 1.088–1.295 VSWR, and 95.6–96.7% radiation efficiency.",
    "Passed an independent Red-Team Gerber audit (adding Ø3.2 mm RF antipads, Ø6.2 mm brass standoff solder mask openings, rotated bridged 0603 pads, and PTH/NPTH separation) and published 3 FREKDAL JLCPCB Gerber ZIPs, BOM, and assembly/test guide."
  ],
  "workflow": [
    { "title": "Frequency-independent radiator synthesis", "text": "Replace narrowband stacked patches with a 4-arm 64° bowtie at h = 42 mm + 4× 2.1 pF 0603 series capacitors." },
    { "title": "Zero-PEC 4-port CST verification", "text": "Verify active S11 < −17.8 dB, VSWR < 1.30, and 95.6–96.7% efficiency across L5/L2/E6/L1/G1." },
    { "title": "Red-Team Gerber & feed-line audit", "text": "Release 3 FREKDAL Gerber ZIPs and specify 42 mm 75 Ω RG-179 native λg/4 coaxial feeds." }
  ]
},
"serrated-yagi-uda": {
  "decisions": [
    {
      "decision": "Comb-loaded corrugated slow-wave 146 MHz elements instead of meander-line or full-size aluminum rods",
      "rationale": "Meander lines fold currents antiparallel and collapse efficiency. A 6 mm central copper spine with periodic 18 mm perpendicular teeth and 6 mm air slots (>> 1.6 mm FR-4) cuts wingspan by ~23% (74.2 cm) while preserving 92.54% radiation efficiency.",
      "tradeoff": "Requires 46 mm wide FR-4 wing strips with triangular root gussets and Ø4 mm fiberglass spar sockets for wind rigidity."
    },
    {
      "decision": "90° orthogonal Cross-PCB 146/435 MHz layout + integrated 10 W+ Butterworth diplexer",
      "rationale": "Eliminates 3rd-harmonic (435/145 = 3.00) cross-band interference (−77.9 dB / −74.4 dB isolation), mitigates LEO Faraday fading, and replaces bulky $50 external diplexer boxes with a single 50 Ω SMA port.",
      "tradeoff": "Uses slot-and-tab interlocking orthogonal FR-4 panels."
    }
  ],
  "theory": [
    {
      "title": "Corrugated Slow-Wave Phase Velocity Reduction",
      "equation": "β L = (ω / v_p) L,   g_slot = 6.0 mm >> h_FR4 = 1.6 mm",
      "variables": "6.0 mm central spine, 18.0 mm teeth, 12.0 mm pitch on 1.6 mm FR-4.",
      "explanation": "Periodic comb loading increases effective electrical length while keeping >94% of the electric field in air (<0.20 dB dielectric loss).",
      "why": "Shortens the 146 MHz driven element from 96.5 cm to 74.2 cm (−23%) with 8.33 dBi directivity and 92.54% radiation efficiency."
    },
    {
      "title": "Orthogonal Cross-PCB Polarization Isolation",
      "equation": "|S21|_146 = −77.9 dB,   |S21|_435 = −74.4 dB",
      "variables": "90° orthogonal 146 MHz and 435 MHz Yagi planes sharing a common boom.",
      "explanation": "Geometric orthogonality suppresses 3rd-harmonic cross-coupling by >74 dB without complex trap networks.",
      "why": "Enables simultaneous full-duplex LEO satellite uplink/downlink through a single integrated diplexer."
    }
  ],
  "workDone": [
    "Designed and verified the 146/435 MHz corrugated slow-wave Cross-PCB Yagi-Uda in CST Studio Suite 2025 with zero PEC and lossy 1.6 mm FR-4 (8.33 dBi / 6.34 dBi gain, −20.31 dB S11, 92.54% efficiency, −77.9 / −74.4 dB isolation).",
    "Integrated printed Hairpin matches and a 10 W+ 4-component Butterworth diplexer directly on the boom behind a single 50 Ω SMA connector ($5.78 unit BOM at 100 pcs).",
    "Designed a 220×220 mm 3D-printable IP65 weatherproof hub & CG-balanced pistol grip (~0.1 N·m wrist torque, ~415 g, 35 cm flat-pack) and published Gerbers, vector technical drawing PDF, and IEEE Std 149-2021 NanoVNA test guide."
  ],
  "workflow": [
    { "title": "Slow-wave comb synthesis", "text": "Tune periodic 18 mm comb teeth on 1.6 mm FR-4 for −23% wingspan and 92.54% efficiency at 146 MHz." },
    { "title": "Orthogonal Cross-PCB & diplexer integration", "text": "Combine 90° 435 MHz OWA array (−77.9 dB isolation) with printed Hairpin matches and 10 W+ Butterworth diplexer." },
    { "title": "Ergonomic IP65 CAD & Gerber release", "text": "Release Red-Team verified Gerbers, vector PDF, CG pistol grip CAD, and NanoVNA acceptance procedure." }
  ]
}
};
