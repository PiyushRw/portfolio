# Engineering Field Notes

**Surface:** The portfolio is an editorial index for readers assessing Piyush Rawat’s applied AI/ML work. The masthead names the publication and its author; the numbered index puts the original projects ahead of candidate information. Each note presents the problem, workflow, engineering decision, and source. Numbers denote reading order, not performance metrics.

- **Palette:** Warm ink, muted paper text, and copper for labels, links’ directional marks, and focus. Use thin rules instead of cards or glow. `app/globals.css` defines the tokens alongside their states.
- **Type:** Georgia for the masthead and headings, system sans for reading and controls, monospace for annotation. Fonts are local system defaults; content does not wait on a font provider.
- **Layout:** Asymmetric masthead and case-note margins on wide screens; one reading column and a native-button navigation disclosure on narrow screens. The existing robot illustration is decorative and appears only in the candidate record.
- **Interaction:** Native, linkable anchors for notes and sections; keyboard-visible focus and a skip link. No entrance animations, smooth scrolling, or JavaScript dependency for reading. When scripts are disabled, show navigation and direct email instead of the form. Contact keeps its existing validation and provider handling.
- **Provenance:** Case notes reference the three original public projects (Agentic RAG graph and retriever, Smart File Manager documentation, and Network Monitor architecture). Candidate summaries use the incumbent portfolio record and retain its existing résumé destination. Do not introduce unverified benchmarks.
