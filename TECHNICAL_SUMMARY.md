# Technical Summary: AI Company Builder Architecture

## 1. Primary AI Workflow

**Autonomous multi-agent loop** with the following characteristics:

- **Executor** (`src/ai_company/executor/loop.py`): Polls `inbox.json` via `MessageBus` (GAP-001), processes tasks through a **multi-turn agentic loop** (`AgentLoop`), with configurable max iterations (default 5, env `AI_COMPANY_MAX_ITERS`).
- **Concurrency**: Atomic task claiming (`bus.claim_task()`) with lease-based worker isolation (default 1800s lease, heartbeat refresh). Multiple executors can run independently; a daemon heartbeat prevents stale-detection of live work.
- **Average context depth**:
  - Memory recall before execution (`recall_context`, top-5 similar memories with task-type-aware filtering)
  - Multi-turn LLM loop (up to 5-10 iterations per task)
  - Tool delegation creating subtasks (nested task execution)
  - HITL approval parking (`WAITING_APPROVAL` status) with suspended state persistence
- **Task lifecycle**: `tick()` → stale task detection → HITL resume → atomic claiming → memory recall → agent loop → tool execution → post-task knowledge extraction → completion/failure/timeout tracking.

## 2. Model Routing & Providers

**Configuration sources**: `opencode.json` (gateway), `company/models.yaml` (routing policy), `company/agent-registry.json` (per-agent overrides), `.env` keys.

### LLM Providers (from `opencode.json` / `models.yaml`):

| Tier | Providers | Notes |
|------|-----------|-------|
| **fast** | `llamacpp` (mistral-7b), `ollama` (mistral-7b), `gemini` (gemini-3.5-flash), `omniroute` (auto) | Low-latency, low-cost |
| **standard** | `llamacpp` (llama3.1-8b), `llamacpp` (gemma2-9b), `opencode` (big-pickle), `ollama` (qwen2.5-coder, llama3.1), `gemini` (flash), `omniroute` (auto), `mimo` (v2.5) | Balanced capability |
| **premium** | `llamacpp` (deepseek-r1), `opencode` (big-pickle), `ollama` (deepseek-r1, gemma4-12b), `gemini` (gpt-4o-mini equiv), `omniroute` (auto), `mimo` (v2.5-pro) | Max reasoning |
| **free** | Dynamic catalog from Opencode Zen API (Big Pickle, GPT-5 Nano, Kimi K2.5, Qwen 3.6 Plus, MiniMax M2.5, GLM-4.7) + Ollama fallback | Zero-cost tier |

### Per-Agent Model Tiers (from `agent-registry.json`):

- `human_ceo`: `premium` (Big Pickle / opencode)
- `financial-analyst`: `premium` (big-pickle)
- All other executives/specialists: `standard`

### Routing Layers (priority order):

1. Per-agent override in registry (`model` field → tier "override")
2. Explicit context string (escalation/approval → premium)
3. Domain-aware detection (finance→standard, legal→security→premium, code_review→premium, etc.)
4. Task-type routing (read_only→fast, architecture→premium, debugging→standard, etc.)
5. Agent type + priority rules (Executive/high/critical→premium, Specialist/high/critical→premium)
6. Fallback to `standard`

### Budget Degradation (from `models.yaml`):

- Warning at 80% daily pressure → prefer cheaper tier
- Force `fast` tier at 90% pressure (non-critical)
- Force `free` tier at 95% pressure (non-critical)
- Hard stop at 100% → executor auto-suspends

### OAuth2 providers (opt-in):

- `enterprise-llm` with client-credentials flow

## 3. Prompt Caching & Context Optimization

### Response Cache (`src/ai_company/llm/response_cache.py`):

- **File-based**, keyed by SHA-256 of `(system_prompt, user_prompt, model, temperature)`
- **TTL**: 3600 seconds (1 hour)
- **Max size**: 100 MB
- **Only caches** deterministic queries (`temperature=0`)
- **Saves**: tokens and cost on cache hits; stores `tokens_saved` and `cost_saved` metadata
- **Path**: `.cache/llm/`

### Prompt Compressor (`src/ai_company/llm/prompt_compressor.py`):

- **Rules-based** (no external tokenizer dependency)
- **Target**: ~30% token reduction
- **Techniques**:
  - Filler phrase removal (`"Please note that"`, `"It is important to"`, etc.)
  - Instruction deduplication
  - Whitespace normalization
  - Estimate: `len(text) // 4` tokens (heuristic)
- **Applied** in `LLMClient.execute_task()` and `execute_task_stream()` before LLM calls

### Memory Engine (`src/ai_company/memory/engine.py`):

- **6 memory types**: episodic, semantic, procedural, relational, temporal, aggregate
- **File-backed** (JSON files in `memory/` directory)
- **Vector search** optionally enabled via `VectorStore` (cosine similarity)
- **Pruning/consolidation**: age-based TTL, per-type entry caps, semantic deduplication, episodic→semantic digestion (30-day window)
- **Recall before execution**: `recall_context()` retrieves top-5 similar memories, task-type-aware (debug/edit/read_only/architecture)
- **Enforcement**: governance veto/supersede flags; encryption support

### Context Optimization Summary:

| Technique | Status | Details |
|-----------|--------|---------|
| File-based response cache | ✅ Active | TTL=1h, size-limited, temp=0 only |
| Prompt compression | ✅ Active | ~30% reduction target, rules-based |
| Vector search (semantic memory) | ⚠️ Conditional | Optional via `enable_vector_search()` |
| Memory consolidation/pruning | ✅ Active | Periodic scheduler, TTL-based, deduplication |
| Task-type routing | ✅ Active | Directs to appropriate tier |
| Budget degradation | ✅ Active | Forces cheaper tiers under pressure |

## 4. Estimated Token Ratio (per run)

Based on architecture analysis:

| Category | Estimate | Rationale |
|----------|----------|-----------|
| **Cached input** | ~10-15% | Response cache hits for deterministic, repeated queries (temperature=0). Savings depend on task repeat rate. |
| **Uncached input** | ~50-60% | Typical task instruction + system prompt after compression. Base prompt ~4 chars/token; compression removes ~30%. Memory recall adds 5-10 entries (~200-400 tokens) but is task-dependent. |
| **Output** | ~30-40% | LLM completion tokens. Variable by tier: fast models produce shorter outputs; premium models may produce longer reasoning traces. Token caps per model: fast ~4K, standard ~8K, premium ~16K+ (big-pickle: 200K context but typical output 1-4K). |

**Typical breakdown per task execution**:
- **System prompt**: ~800-1200 tokens (compressed)
- **User task instruction**: ~500-800 tokens (compressed)
- **Memory recall context**: ~200-500 tokens (5 entries, variable)
- **Total input**: ~1.5-2.5K tokens (after compression, would be ~30-40% less raw)
- **Output**: ~500-2000 tokens depending on task complexity and tier
- **Ratio**: Roughly **40% cached/pruned / 45% uncached input / 15% output** for typical mixed-task workloads, but highly task-dependent.

## Architecture Flow Summary

```
Task Inbox → MessageBus (atomic claiming) → Stale/DLQ cleanup →
Memory Recall (top-5, task-type-aware) → Agent Loop (max 5-10 iters) →
  • LLM call (provider/model via ModelRouter) →
  • Prompt compression + optional caching →
  • Tool execution (ToolRunner) →
  • HITL parking if needed →
  • Post-task knowledge extraction →
  • Completion marking + metrics recording
```
