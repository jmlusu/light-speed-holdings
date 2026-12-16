# Architecture Decision Record (ADR) Template

*Template for documenting architecture decisions per the Africa-Ready AI Engineering Standards' Mandatory Design Decision Framework (A01 §2) and the five-quality-gate framework (A03 §4)*

**ADR-<NNN>: <Title>**

*Status*: Proposed | Approved | Deprecated | Superseded
*Date*: YYYY-MM-DD
*Author*: <name/role>
*A01 Principle(s) affected*: <1-14>
*A02 Readiness Req.<sup>\*</sup>*: <reference or "inferred from governance">
*A03 Eng. Std. Ref.<sup>\*\*</sup>*: <deliverable 5/6/11 reference>

---

## 1. Context

*What is the problem being solved? What is the current situation?*

**Relevant A01 design principle(s)**: <briefly list which of the 14 principles apply>

**Current state**: <description of current architecture/deployment, per A01 Design Decision Framework "Deployment Decision" (§3.1)>

---

## 2. Decision Drivers

*Forces acting on this decision. Relevant A01 principles with brief rationale.*

| Driver | A01 Principle | Rationale |
|--------|--------------|-----------|
| ... | ... | ... |

---

## 3. Considered Options

| Option | Description | A01 Principle Compliance | Trade-offs | A02 Readiness Impact | A03 Eng. Std. Impact |
|--------|-------------|-------------------------|-----------|----------------------|---------------------|
| A | <Option A description> | <which principles it satisfies/compromises> | <e.g., "Better performance but higher LLM cost; violates P10 guardrail without mitigation"> | <e.g., "Requires HITL-Approved tier per P10; env-aware tier assignment changes"> | <e.g., "Gate 3 test protocol P10-G1; Gate 4 cost monitoring config"> |
| B | <Option B description> | ... | ... | ... | ... |
| C | <Option C description> | ... | ... | ... | ... |

---

## 4. Decision

*Option selected: <A / B / C (or other)>*

**Rationale**: <why this option over others, with A01 principle reference>

**A01 Design Decision Framework mapping**:
- **Design decision**: <best-in-class target description per A01 §2.2 — what is the best solution for the problem?>
- **Deployment decision**: <current readiness state per A01 §3.1 — what can safely be deployed under current conditions?>
- **Investment decision**: <what must change to achieve the full solution per A01 §3.2 — required investments, dependencies, roadmap, success criteria>

**Five-tier approval tier**: <Autonomous / HITL-Approved / Reviewed / Snoozed / Cleared per A01 §6 environment-aware assignments>

---

## 5. Consequences

*What becomes easier/harder after this decision? A01 principle impacts?*

| Impact area | Effect | A01 principle reference |
|-------------|--------|------------------------|
| Performance | ... | ... |
| Cost | ... | ... (P10 guardrail: LLM cost ≤10% revenue for Malawi) |
| Security | ... | ... (P6 threat model) |
| User experience | ... | ... (P1 digital inclusion) |
| Compliance | ... | ... (P9 regulatory) |
| ... | ... | ... |

---

## 6. Implementation

*Steps to implement the decision.*

| Step | Description | Owner | Due | A01 Design Decision Framework mapping |
|------|-------------|-------|-----|--------------------------------------|
| 1 | ... | ... | ... | Design/Deployment/Investment |
| 2 | ... | ... | ... | ... |
| 3 | ... | ... | ... | ... |

---

## 7. References

*Related A01 principles, A02 readiness assessment elements, A03 engineering standards, other ADRs.*

| Reference | Type | Notes |
|-----------|------|-------|
| A01 Principle ... | Design principle | ... |
| A02 ... | Readiness assessment | ... |
| ADR-<MMM> | Related decision | ... |
| ... | ... | ... |

---

## 8. Version History

| Version | Date | Change | Author |
|---------|------|--------|--------|
| 1.0 | YYYY-MM-DD | Initial ADR | <name> |
| ... | ... | ... | ... |

---

<sup>\*</sup> A02 Readiness Req.: Reference to the LightSpeed AI Solution Readiness Assessment requirement this decision satisfies, as documented in the traceability matrix (deliverable 11). May be "inferred from governance" where the A02 methodology is represented by the existing five-tier approval model, HAOMTGV framework, agent registry, seven-tool sandbox, task queue orchestration, audit logs, and review cadence documented alongside A01.

<sup>\*\*</sup> A03 Eng. Std. Ref.: Reference to the Africa-Ready AI Engineering Standards deliverable(s) that implement this decision — typically deliverable 5 (ADR template), deliverable 6 (security/testing requirements), or deliverable 11 (traceability matrix).
