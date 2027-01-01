# UX–007: Communication under duress

**Adekemi Sijuwade-Ukadike · Small Systems Lab · January 1, 2027**

[Read the illustrated case](https://ukadike.github.io/omoluabi/ux-research/communication-under-duress/) · [Case card](case-card.json)

![Conceptual tactile device and externally agreed check-in feed into private welfare review by a trusted contact; publishing remains separate.](communication-graphic.svg)

## Scenario and research question
A fictional civilian travelling between Nigerian states is abducted. Their phone is unavailable; speech and movement are constrained, network access is uncertain, and their captors may not recognize the Omoluabi field device. How might trusted people assess their welfare when the freedom to communicate is restricted?

**Research status:** proposed, speculative, untested. Not a historical incident, emergency service or operational safety advice. Hardware and communication capabilities have not been field validated.

## Proposed requirements
- Consent-based external check-ins and a designated, authorized human contact.
- Accessible non-speech inputs, tactile feedback and minimal emergency information when safe to use; support no interaction.
- Distinguish attempted, pending, received and acknowledged reports. Mark last-known location with timestamp and uncertainty.
- Evaluate connectivity, power, location availability, false alarms and loss of the device.
- Separate private welfare records from editorial publishing. No covert recording by default, unauthorized tracking, or automatic public disclosure.
- Human assessment of welfare concerns; silence is not proof of kidnapping.

## Proposed reasoning layer: survival and duress intelligence
Expected contact → unreachable or welfare concern → distress reported (if received) → unresolved until independently confirmed → resolved. This is a conceptual state vocabulary, not deployed logic or an automatic diagnosis.

## Evaluation
Controlled, synthetic tabletop simulations; compensated accessibility co-design; comparative evaluation against existing phone-based check-in tools; security, privacy and emergency-response expert review in Nigeria. Assess accessibility, uncertainty, false alerts, delivery status, consent integrity and data protection. No live abduction reenactments, participant findings or partnerships claimed.

**Communication must remain possible even when the freedom to communicate has been taken away.**

## Sources
- [Committee to Protect Journalists: Basic preparedness — risk assessment](https://cpj.org/2018/09/basic-preparedness-risk-assessment/) — supports advance check-in planning and designated contacts in high-risk journalism, not Omoluabi validation.
- [CPJ Risk Assessment Template](https://cpj.org/wp-content/uploads/2020/08/CPJ-Emergencies_Risk-Assessment-Template-2.pdf) — risk assessment and contingency planning.
- [Omoluabi device design](../../device/) and [accessibility baseline](../../accessibility/baseline.md).
