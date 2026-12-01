# Progress and roadmap

## Milestones

1. Establish a complete gear workbench with an analytical model, controls, a live sectional diagram, guided comparisons and reference cases.
2. Extend the same workbench across mechanical, electrical, optical, thermal and information exhibits.
3. Connect the sourced catalog, timeline, concept index and typed relationship graph.
4. Review the product from the architecture, science, code, QA, design and first-visit perspectives. Verify the production build on GitHub Pages.

The release history in Git records reproducible checkpoints. Priorities after the initial release are recorded here as review findings arrive.

### First working exhibit

The gear workbench passed three analytical reference cases and a Chromium test covering stepping, prediction, comparison and reset. The production copy build succeeded. The next priority is completing the other fourteen labs.

### Full collection

Fifteen working exhibits, thirty guided comparisons and 48 sourced records now share one static application. Twenty Node tests passed, including large-angle period validation against an independent elliptic-integral calculation. The catalog, timeline, concept index and evidence-linked graph are integrated. The next priority is a browser pass across every control, all comparisons and both screen sizes.

### Review and interaction hardening

- Architecture review bounded the gear geometry cache, avoided repeated measurement DOM writes, and let analytical models advance without numerical substeps.
- Domain review corrected the governor gain units, the DC motor's finite stopping time under overload, and generator coil orientation. Signal travel on the telegraph wire now uses delayed pulse timing at each position.
- Code and QA review fixed a static-exhibit reset/prediction exception and Enter-key search focus. Added parameter sensitivity, corner combinations, all record routes, manual comparisons and part-inspection checks.
- Product and first-visit review corrected clipping of the steam plate on mobile, added a scrollable enlarged diagram, and made suggested and self-chosen experiments available side by side.
- The release candidate passed 22 Node tests, 15 reference configurations and 21 Chromium tests. A desktop gear run observed a 16.8 ms 95th-percentile display-frame interval over 73 samples. This is one local measurement.

The next release priority is the newly requested Persian visitor experience, followed by RTL browser verification and GitHub Pages deployment.
