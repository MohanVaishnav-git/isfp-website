(function () {
function getPrefix() {
const rawPath = window.location.pathname.replace(/\\/g, "/");
const knownSubfolderPattern =
/\/(Volume-(?:II|III|IV|V|VI|VII|VIII|IX|X|XI)|SF-predictions|SF-contributions|Web-interviews|Glossary-FAQ)\//i;

if (knownSubfolderPattern.test(rawPath)) {
return "../";
}

const segments = rawPath.split("/").filter(function (part) {
return part.length > 0;
});

if (segments.length >= 2) {
const lastSegment = segments[segments.length - 1];
const hasFileExtension = /\.[a-z0-9]+$/i.test(lastSegment);
const dirDepth = hasFileExtension ? segments.length - 1 : segments.length;
if (dirDepth > 1) {
return "../".repeat(dirDepth - 1);
}
}

return "";
}

function buildNavHTML(prefix) {
return `
<header class="portal-site-header">
<h1>Institute of Structural Foundations of Physics (ISFP), Ahmedabad, India</h1>

<nav class="main-nav">
<a href="${prefix}index.html">Home</a>
<a href="${prefix}about-synthesis-framework.html">About the<br> Synthesis<br>Framework</a>
<a href="${prefix}treaties-on-substrate-physics.html">Treatise on<br> Substrate<br>Physics</a>

<div class="dropdown">
<span class="dropbtn">Substrate Physics<br> Visualization<br> Interactive Lab ▾</span>
<div class="dropdown-content">

<div class="dropdown-sub">
<a href="#">Volume II - Quantum Physics in the Synthesis Framework ▸</a>
<div class="dropdown-content-sub">
<a href="${prefix}Volume-II/stage18 - substrate-information-layer.html">Substrate Information Hierarchy</a>
<a href="${prefix}Volume-II/stage21 - quantum-substrate-field-dynamics.html">Quantum Substrate Field Dynamics</a>
<a href="${prefix}Volume-II/stage27 - quantum-excitations-of-substrate.html">Quantum Excitations of the Substrate</a>
<a href="${prefix}Volume-II/stage32 - quantum–substrate-coupling.html">Quantum-Substrate Coupling</a>
<a href="${prefix}Volume-II/stage33 - matter–geometry-backreaction.html">Matter-Geometry Backreaction</a>
</div>
</div>

<div class="dropdown-sub">
<a href="#">Volume III - The First-Principles Recovery of Quantum Measurement from the Substrate ▸</a>
<div class="dropdown-content-sub">
<a href="${prefix}Volume-III/stage34 - quantum-state-formation.html">Quantum State Formation</a>
<a href="${prefix}Volume-III/stage35 - quantum-measurement-and-state-realization.html">Probability & Uncertainty</a>
<a href="${prefix}Volume-III/stage36 - pre-measurement-dynamics.html">Pre-Measurement Dynamics</a>
<a href="${prefix}Volume-III/stage37 - outcome-selection-mechanism.html">Outcome Selection Mechanism</a>
<a href="${prefix}Volume-III/stage38 - quantum-measurement-completion.html">Quantum Measurement Completion</a>
<a href="${prefix}Volume-III/stage39 - dynamical-realization-and-validation-of-born-rule.html">Deriving the Born Rule as a Dynamic Equilibrium</a>
</div>
</div>

<div class="dropdown-sub">
<a href="#">Volume IV - The First-Principle Unification of QM-GR from the Substrate ▸</a>
<div class="dropdown-content-sub">
<a href="${prefix}Volume-IV/stage40 - geometric-manifestation-of-born-rule.html">Geometric Manifestation of Born Rule</a>
<a href="${prefix}Volume-IV/stage41 - full-qm-gr-unification.html">Full QM-GR Unification</a>
<a href="${prefix}Volume-IV/stage42 - operator-level-completion.html">Operator-Level Completion of QM-GR Unification</a>
</div>
</div>

<div class="dropdown-sub">
<a href="#">Volume V - The First-Principles Derivation of Symmetry from the Substrate ▸</a>
<div class="dropdown-content-sub">
<a href="${prefix}Volume-V/stage43 - domain-of-symmetry-part-1.html">Origin of Symmetry</a>
<a href="${prefix}Volume-V/stage44 - symmetry-driven-interactions.html">Symmetry-Driven Interactions</a>
<a href="${prefix}Volume-V/stage45 - domain-of-gauge-dynamics.html">Gauge Dynamics</a>
<a href="${prefix}Volume-V/stage46 - domain-of-mass-and-symmetry-breaking.html">Symmetry Breaking & Mass Emergence</a>
<a href="${prefix}Volume-V/stage47 - domain-of-particles-excitations.html">The Emergence of Particles</a>
<a href="${prefix}Volume-V/stage48 - dmain-of-interaction-unification.html">Interaction Unification</a>
<a href="${prefix}Volume-V/stage49 - domain-of-observable.reality.html">Domain of Observable Reality</a>
</div>
</div>

<div class="dropdown-sub">
<a href="#">Volume VI - The First-Principles Realization of the Standard Model from the Substrate ▸</a>
<div class="dropdown-content-sub">
<a href="${prefix}Volume-VI/stage50 - sm-1-gauge-structure-of-reality.html">Gauge Structure of Reality</a>
<a href="${prefix}Volume-VI/stage51 - sm-2-matter-fields-fermions.html">Matter Fields (Fermions)</a>
<a href="${prefix}Volume-VI/stage52 - sm-3-gauge-bosons-interaction-carriers.html">Gauge Bosons - Interaction Carriers</a>
<a href="${prefix}Volume-VI/stage53 - sm-4- higgs-mechanism-mass-generation.html">Higgs Mechanism (Mass Generation)</a>
<a href="${prefix}Volume-VI/stage54 - sm-5-couplings-and-interaction-structure.html">Couplings & Interaction Structure</a>
<a href="${prefix}Volume-VI/stage55 - sm-6-observable.physics.html">Observable Physics</a>
</div>
</div>

<div class="dropdown-sub">
<a href="#">Volume VII - Substrate Realization, Dark Sector Resolution and Closure ▸</a>
<div class="dropdown-content-sub">
<a href="${prefix}Volume-VII/stage56 - dsr-1- parameter.origin.html">Parameter Origin</a>
<a href="${prefix}Volume-VII/stage57 - dsr-2- substrate-interpretation-of-interactions.html">Substrate Interpretation of Interactions</a>
<a href="${prefix}Volume-VII/stage58 - dsr-3 - cosmological-extension.html">Cosmological Extension</a>
<a href="${prefix}Volume-VII/stage59 - dsr-4 - dark-sector-reinterpretation-and-resolution.html">Dark Sector Reinterpretation and Resolution</a>
<a href="${prefix}Volume-VII/stage60 - dsr-5 - final-synthesis.html">Final Synthesis</a>
<a href="${prefix}Volume-VII/stage61 - dsr-6 - complete-structural-closure.html">Complete Structural Closure</a>
</div>
</div>

<div class="dropdown-sub">
<a href="#">Volume VIII - The First-Principles Standard Physics Recovery from the Substrate ▸</a>
<div class="dropdown-content-sub">
<a href="${prefix}Volume-VIII/stage62 - spr-1 - gr-reconstruction-formal-equivalence.html">Einstein Field Recovery</a>
<a href="${prefix}Volume-VIII/stage63 - spr-2 - quantum-mechanics-reconstruction.html">QM Reconstruction</a>
<a href="${prefix}Volume-VIII/stage64 - spr-3 - standard-model-reconstruction.html">Standard Model Reconstruction</a>
<a href="${prefix}Volume-VIII/stage65 - spr-4 - constants-and-units-closure.html">Numerical Inevitability</a>
<a href="${prefix}Volume-VIII/stage66 - spr-5 - invertibility-and-uniqueness.html">Structural Necessity Closure</a>
</div>
</div>

<div class="dropdown-sub">
<a href="#">Volume IX - The Dynamic Evolution of the Substrate and the P/K Ratio ▸</a>
<div class="dropdown-content-sub">
<a href="${prefix}Volume-IX/stage67 - pre-1 - substrate-evolution-reconstruction.html">The Breath of the Substrate</a>

</div>
</div>

<div class="dropdown-sub">
<a href="#">Volume X - Genesis of the Dimensionless Substrate Constants ▸</a>
<div class="dropdown-content-sub">
<a href="${prefix}Volume-X/stage70 - pre-3 - new-constant1-substrate-elasticity-threshold.html">Substrate Elasticity Threshold</a>
<a href="${prefix}Volume-X/stage71 - pre-4 - new-constant2-substrate-coupling-constant.html">Substrate Coupling Constant</a>

</div>
</div>

<div class="dropdown-sub">
<a href="#">Volume XI - Reconstruction of Physical Reality from the Eleven Substrate Constants ▸</a>
<div class="dropdown-content-sub">
<a href="${prefix}Volume-XI/stage72 - pre-5 - electron-manifestation-from-substrate-saturatio.html">Electron Manifestation from Substrate Saturation</a>
<a href="${prefix}Volume-XI/stage73 - pre-6 - volumetric-inversion-and-baryonic.manifestation.html">Volumetric Inversion & Baryonic Manifestation</a>
</div>
</div>

</div>
</div>

<div class="dropdown">
<span class="dropbtn">Falsifiable<br> Quantitative<br> Predictions ▾</span>
<div class="dropdown-content">

<a href="${prefix}SF-predictions/predictions-volume-I.html">Volume I - Gravity, Matter & Substrate Predictions (4)</a>
<a href="${prefix}SF-predictions/predictions-volume-II.html">Volume II - Quantum Physics Predictions (3)</a>
<a href="${prefix}SF-predictions/predictions-volume-III.html">Volume III - Quantum Measurement Predictions (3)</a>
<a href="${prefix}SF-predictions/predictions-volume-IV.html">Volume IV - Quantum–Geometric Unification Predictions (3)</a>
<a href="${prefix}SF-predictions/predictions-volume-V.html">Volume V - Symmetry, Mass & Interaction Predictions (6)</a>
<a href="${prefix}SF-predictions/predictions-volume-VI.html">Volume VI - Standard Model & Interaction Predictions (3)</a>
<a href="${prefix}SF-predictions/predictions-volume-VII.html">Volume VII - Dark Sector & Substrate Closure Predictions (3)</a>
<a href="${prefix}SF-predictions/predictions-volume-VIII.html">Volume VIII - Standard Physics & Constant Variation Predictions (2)</a>
<a href="${prefix}SF-predictions/predictions-volume-IX.html">Volume IX - Substrate & P/K Ratio Dynamics Predictions (4)</a>
<a href="${prefix}SF-predictions/predictions-volume-IX-astrophysical.html">Volume IX - Astrophysical: Universe Life-Cycle Predictions (4)</a>
<a href="${prefix}SF-predictions/predictions-volume-X.html">Volume X - Acceleration, Voids & Lensing Predictions (4)</a>
<a href="${prefix}SF-predictions/predictions-volume-XI.html">Volume XI - Environmental Coupling & Vacuum Elasticity Predictions (3)</a>
<a href="${prefix}SF-predictions/predictions-volume-XII-engineering.html">Volume XII - Engineering: Micro-Optical & Thermo-Lattice Predictions (2)</a>
<a href="${prefix}SF-predictions/predictions-volume-XIII.html">Volume XIII - Relativistic Kinematics & Energy Predictions (2)</a>
<a href="${prefix}SF-predictions/predictions-volume-XIV.html">Volume XIV - Strong Gravity & Singularity Resolution Predictions (4)</a>
<a href="${prefix}SF-predictions/predictions-volume-XV.html">Volume XV - Substrate Ontology & Emergent Physics Predictions (4)</a>
<a href="${prefix}SF-predictions/predictions-volume-XVI.html">Volume XVI - Critical Reynolds & Thermodynamics Predictions (2)</a>
<a href="${prefix}SF-predictions/predictions-volume-XVI-astrophysical.html">Volume XVI - Astrophysical: Galactic & Cosmic Core Predictions (4)</a>
</div>
</div>

<a href="${prefix}framework-signature-equations.html">Framework's<br> Signature<br> Equations</a>

<div class="dropdown">
<span class="dropbtn">Framework's<br> Original<br> Contributions ▾</span>
<div class="dropdown-content">

<a href="${prefix}SF-contributions/contribution-somt.html">Substrate Ontology Mathematical Theory of Physics</a>
<a href="${prefix}SF-contributions/contribution-sgt.html">Synthesis Gravitational Theory</a>
<a href="${prefix}SF-contributions/contribution-ssrt.html">Synthesis Singularity Resolution Theory</a>
<a href="${prefix}SF-contributions/contribution-domains-unification.html">Unification of Principal Domains of Physics Through Substrate Ontology</a>
<a href="${prefix}SF-contributions/contribution-qm-gr-unification.html">First-Principles Quantum–General Relativity Unification</a>
<a href="${prefix}SF-contributions/contribution-replacement-of-singularity.html">Replacement of Zero-Volume Singularity with Finite Synthesis Anchor Core</a>
<a href="${prefix}SF-contributions/contribution-vacuum-reclassifies-as-substrate.html">Reclassification of Vacuum as Physical Substrate</a>
<a href="${prefix}SF-contributions/contribution-dark-sector-resolution.html">The Dark Sector Resolution Through Vacuum Stiffness and Synthesis Pressure</a>
<a href="${prefix}SF-contributions/contribution-integrated-generation.html">From Isolated Forces to Integrated Mass–Energy Generation</a>
<a href="${prefix}SF-contributions/contribution-category-error-correction.html">Restoration of Causal Hierarchy : Correction of the Gravity Category Error</a>
<a href="${prefix}SF-contributions/contribution-synthesis-tensor-structural-source.html">The Synthesis Tensor as the Structural Source of Geometry</a>
<a href="${prefix}SF-contributions/contribution-resolution-of-4-problems.html">The Unified Resolution of Four Fundamental Problems of Physical Reality</a>
<a href="${prefix}SF-contributions/contribution-nonlinearity-extended-meaning.html">The Extended Meaning of Nonlinearity</a>
<a href="${prefix}SF-contributions/contribution-astrophysical-universe-life-cycle.html">Astrophysical Contribution : Derivation of Universe Life-Cycle</a>
<a href="${prefix}SF-contributions/contribution-astrophysical-core-periphery-structure.html">Astrophysical Contribution : Core–Periphery Structure</a>

</div>
</div>

<a href="${prefix}eleven-substrate-constants.html">Eleven<br> Substrate<br> Constants</a>

<div class="dropdown">
<span class="dropbtn">Research <br>Articles<br> Archive ▾</span>
<div class="dropdown-content" style="left: 50%; right: auto; transform: translateX(-50%);">
<a href="https://doi.org/10.5281/zenodo.24218337" target="_blank" >Singularity Resolution with Finite Synthesis Anchors </a>
<a href="https://doi.org/10.5281/zenodo.24048915" target="_blank" >First-Principles Derivation of Higgs Mechanism,<br> Yukawa Couplings, and
Ground-State Inertial Density</a>
<a href="https://doi.org/10.5281/zenodo.23833778" target="_blank" >First-Principles Derivation of Mass–Energy Equivalence</a>
<a href="https://doi.org/10.5281/zenodo.23634514" target="_blank" >Replacing Supermassive Black Holes<br> with Energetic Galactic Cores</a>
<a href="https://doi.org/10.5281/zenodo.23532861" target="_blank" >First-Principles Derivation of Universe's Life-Cycle<br> and Expansion Halt</a>
<a href="https://doi.org/10.5281/zenodo.23472863" target="_blank" >First-Principles Derivation of QM-GR Unification</a>
<a href="https://doi.org/10.5281/zenodo.18007437" target="_blank" >Triadic Genesis of Matter</a>
<a href="https://doi.org/10.5281/zenodo.18007590" target="_blank" >Conceptual Guide to Triadic Genesis of Matter</a>

</div>
</div>

<div class="dropdown">
<span class="dropbtn">Web<br> Interview<br>Series ▾</span>
<div class="dropdown-content" style="left: 50%; right: auto; transform: translateX(-50%);">

<a href="${prefix}Web-interviews/web-interview-press-brief.html">Press Brief & Media Overview</a>
<a href="${prefix}Web-interviews/web-interview-press-interview.html">Press Interview — Condensed Q&A</a>
<a href="${prefix}Web-interviews/web-interview-AI-capabilities-and-limitations.html">Current AI Structure, Capabilities & Limitations</a>
<a href="${prefix}Web-interviews/web-interview-singularity-resolution-with-finite-synthesis-anchor.html">Singularity Resolution with Finite Synthesis Anchors</a>
<a href="${prefix}Web-interviews/web-interview-inertial-density-higgs-yukawa.html">Derivation of Higgs Mechanism, Yukawa Couplings,
<br> and Ground-State Inertial Density from the Substrate</a>
<a href="${prefix}Web-interviews/web-interview-substrate-mass-energy-equivalence-equation.html">Deriving Mass–Energy Equivalence from the Substrate</a>
<a href="${prefix}Web-interviews/web-interview-QM-GR-Unification.html">Unification of QM and GR</a>
<a href="${prefix}Web-interviews/web-interview-replacing-supermassive-black-holes.html">Replacing Supermassive Black Holes with<br> Energetic Galactic Cores</a>
<a href="${prefix}Web-interviews/web-interview-universe-life-cycle.html">Universe’s Life-Cycle — <br>Mainstream vs Framework Prediction</a>

</div>
</div>

<div class="dropdown">
<span class="dropbtn">Other<br> Published<br> Works ▾</span>
<div class="dropdown-content" style="left: 80%; right: auto; transform: translateX(-50%);">
<a href="https://www.amazon.com/Organic-Whole-All-Everything-Spirituality/dp/1542493390/ref=tmm_pap_swatch_0?_encoding=UTF8&qid=1484898629&sr=8-1" target="_blank" >An Organic Whole of All & Everything</a>
<a href="https://www.amazon.com/dp/1717027687/ref=sr_1_2?ie=UTF8&qid=1524039368&sr=8-2&keywords=mohan+vaishnav" target="_blank" >(Italian Edition)<br> Un Insieme Organico di Tutto & Ogni Cosa</a>
<a href="https://www.amazon.com/All-Everything-Diagrams-Mohan-Vaishnav-ebook/dp/B01NAZ69RE/ref=tmm_kin_swatch_0?_encoding=UTF8&qid=1384155488&sr=8-1" target="_blank" >All & Everything in Diagrams</a>
<a href="https://www.amazon.com/Consciousness-Transforming-Suffering-Fourth-Approach/dp/1976257743/ref=tmm_pap_swatch_0?_encoding=UTF8&qid=1506055654&sr=1-5" target="_blank" >Consciousness and Transforming Suffering</a>
<a href="https://www.amazon.com/dp/1791692427" target="_blank" >(Italian Edition)<br> Coscienza e Trasformazione della Sofferenza</a>
<a href="https://www.gujaratibookshelf.com/index.php?route=product/product&product_id=14066&search=Mohan+Vaishnav&description=true" target="_blank" >(Gujarati Edition)<br> ચેતના અને દુ:ખોનું રૂપાંતરણ </a>
<a href="https://www.amazon.com/Sonnets-Shakespeare-Explained-Mohan-Vaishnav/dp/1500669806/ref=sr_1_7?s=books&ie=UTF8&qid=1524912306&sr=1-7&keywords=mohan+vaishnav" target="_blank" >Sonnets of Shakespeare Explained</a>
</div>
</div>

<div class="dropdown">
<span class="dropbtn">FAQs<br> &<br> Glossary ▾</span>
<div class="dropdown-content" style="left: 50%; right: auto; transform: translateX(-50%);">
<a href="${prefix}Glossary-FAQ/faq.html">Frequently Asked <br>Questions</a>
<a href="${prefix}Glossary-FAQ/glossary.html">Glossary</a>

</div>
</div>

<!-- <a href="glossary.html">Glossary</a> -->
<a href="${prefix}contact.html">Contact</a>
</nav>
</header>`;
}

function syncPortalHeaderVisibility() {
const header = document.querySelector("header.portal-site-header");
if (!header) return;
const isPortal = document.body.classList.contains("portal-mode");
header.style.display = isPortal ? "block" : "none";
}

function mountNav() {
const prefix = getPrefix();
const html = buildNavHTML(prefix);
const mount = document.getElementById("site-nav-mount");

if (mount) {
mount.outerHTML = html;
} else if (!document.querySelector("header.portal-site-header")) {
document.body.insertAdjacentHTML("afterbegin", html);
}

syncPortalHeaderVisibility();

const observer = new MutationObserver(syncPortalHeaderVisibility);
observer.observe(document.body, {
attributes: true,
attributeFilter: ["class"]
});
}

if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", mountNav);
} else {
mountNav();
}
})();
