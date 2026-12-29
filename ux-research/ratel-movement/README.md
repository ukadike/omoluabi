# UX–001: The Ratel Movement — distributed citizen reporting

**Research-informed speculative scenario · December 29, 2026**

[**Read the illustrated case study**](https://ukadike.github.io/omoluabi/ux-research/ratel-movement/) · [**Try the field-device simulation**](https://ukadike.github.io/omoluabi/ux-research/ratel-movement/#prototype) · [UX research index](../)

![Six illustrated scenes: a Nigerian community reporter observes a flooded street, requests consent, documents drainage infrastructure, preserves records, collaborates with a remote editor, and revisits the site.](storyboard.jpg)

*Generated storyboard of fictional people and events, not images of actual Ratel members or finalized hardware.*

## Design question

How might geographically distributed community contributors use affordable, accessible field equipment to document local public-interest issues, preserve testimony and share permitted records with local and diaspora editors, without relying on one centralized publishing account?

Public reporting in September 2025 described a Ratel Movement community-service announcement by Nigerian activist VeryDarkMan (Martin Vincent Otse). The announcement provides context, not evidence of the movement's actual editorial arrangements or technology needs. No relationship, endorsement, participant data or field testing is claimed.

## Fictional user personas

| User | Role and location | Access or workflow need |
| --- | --- | --- |
| Amara | Field contributor, Lagos | Offline capture, obvious consent state, ability to revisit a case |
| Ibrahim | Accessibility advocate, Abuja | Large low-force controls, one-handed or external-switch operation, redundant confirmation |
| Chinedu | Community witness, Enugu | Original-language testimony, offline records, reviewed translations |
| Temitope | Remote editorial collaborator, London | Permitted records only, provenance, accessible transcripts, local ownership |

## User journey: Amara

Amara observes recurrent flooding on a fictional Lagos street and wants to understand the conditions without identifying or blaming a person without evidence.

1. **Observe:** Prepare for rapid field capture while staying on safe ground.
2. **Establish consent:** Explain recording and potential uses; obtain explicit permission before collecting testimony.
3. **Document:** Capture a site photo and permitted testimony as distinct records. Preserve provenance, timestamp confidence and protected location.
4. **Preserve:** Save locally and queue only permitted material for editorial review when connectivity is available.
5. **Review:** Local and diaspora collaborators distinguish evidence from unverified claims, review risk, and prepare accessible outputs. Human reviewers decide what can be published.
6. **Return:** Revisit the site later and add a separate dated observation, preserving the earlier record and any corrections.

## What the physical device must support

- Offline rapid capture and durable, recoverable local storage.
- Large tactile, low-force controls and researched alternatives for one-handed and nonvisual use.
- Redundant visual, audio and haptic status confirmation; explicit consent-state feedback.
- Original media, timestamp confidence, protected location and versioned consent.
- Separate consent and publication states; no automatic direct-to-public release.
- A follow-up workflow that preserves the original observation and links new evidence.

[Field Companion workflow](../../device/field-companion-workflow.md) · [Hardware accessibility](../../device/accessibility-hardware.md) · [Consent model](../../governance/consent-model.md) · [Federation research](../../architecture/sync-and-federation.md)

## Working browser demonstration

The simulation implements a fictional in-memory session: capture, permission acknowledgment, local save, connection status, permitted-record handoff, editorial checks and simulated approval. It captures no real media, stores no permanent data and transmits nothing. Private records remain outside editorial review; consented records are internal, and only review-public records with completed human review can become eligible for simulated public release.

[Source code](simulation.js) · [HTML interface](index.html) · [Machine-readable case card and source ledger](case-card.json)

## Evaluation plan

Compare the proposed device and web workflow against a smartphone with existing accessible camera, recording, note and sharing tools. Recruit and compensate consenting participants, including disabled contributors; provide accommodations and withdrawal options. Use fictional records in formative studies. Measure independent task completion, time, effort, errors, consent integrity, archive retrieval, accessibility and user preference.

Test offline recovery, nonvisual and nonaudio interaction, motor access, language provenance and consent changes; publish only appropriately authorized, anonymized findings. Hardware selection, firmware, production sync/federation and participant testing remain open work. The scenario does not establish device superiority, actual movement participation or accessibility certification.

## Public source context

- [Daily Post, September 24, 2025](https://dailypost.ng/2025/09/24/vdm-mobilises-ratel-movement-for-nationwide-community-service/) — reported community-service announcement.
- [New Telegraph, September 25, 2025](https://newtelegraphng.com/verydarkman-begins-nationwide-community-service-with-ratel-movement/) — reporting of the same announcement.
- [Leadership](https://leadership.ng/we-will-take-over-nigeria-from-november-verydarkman-unveils-nationwide-monthly-sanitation-others/) — reported civic-service objectives.

---

Omoluabi · Small Systems Lab · Adekemi Sijuwade-Ukadike
