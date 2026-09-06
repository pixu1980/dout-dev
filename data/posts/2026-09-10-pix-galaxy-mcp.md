---
title: 'Deterministic LLM Code with pix-galaxy-mcp'
date: '2026-09-10'
author: 'Emiliano "pixu1980" Pisu'
author_link: "https://pixu.dev"
published: false
tags: ['ai', 'mcp', 'llm', 'developer-experience', 'software-engineering']
series: false
description: 'An MCP knowledge layer that selects the right rules, validates generated code, preserves continuity across sessions, and avoids unnecessary model calls.'
canonical_url: false
---

A coding agent may know your framework, write a correct function, and suggest a plausible architecture. That does not mean it will produce the right code for your project.

Every repository has conventions, architectural boundaries, previous decisions, mandatory practices, and compromises that only make sense within that specific context. We can collect everything in a massive prompt, hope the model does not lose important details along the way, and repeat the same instructions in every session. Or we can turn that knowledge into an operational, selective, and verifiable system.

That is the problem **pix-galaxy-mcp** solves.

## An MCP server as a quality gate

An MCP server usually gives a model access to data, resources, and tools. pix-galaxy-mcp uses the same protocol to add a governance layer between a coding agent and the code it produces.

Its knowledge base is made of skills. Each skill describes rules, practices, preferences, and constraints for a specific area of software development. The server exposes them as MCP tools, finds the ones relevant to the prompt and repository context, then uses them both to guide the model and validate its response.

The loop works like this:

1. the coding agent receives the prompt and inspects the repository context;
2. pix-galaxy-mcp searches its skills using BM25;
3. only the tools relevant to the current task are queried;
4. the model generates a solution;
5. guardrails derived from the selected skills validate the output;
6. when validation fails, the violations are sent back to the model;
7. generation continues until the code complies with the applicable rules.

The goal is not to politely ask the model to remember your conventions. The goal is to check what it actually produced.

By "deterministic LLM code", I do not mean that the same prompt will always produce byte-for-byte identical output. Generation remains probabilistic. The deterministic part is the acceptance process: the same applicable rules produce the same validation criteria, and non-compliant code cannot pass the gate.

## Ninety skills, without dragging all of them into context

The current knowledge base contains around 90 skills covering best practices, guidelines, clean code, Lean, frameworks, toolchains, and development processes.

Loading all of them into the context window for every request would be expensive and counterproductive. It would increase noise, waste tokens, and make it harder for the model to distinguish rules that matter from rules that have nothing to do with the task.

pix-galaxy-mcp registers the skills as tools and indexes them for BM25 full-text search. A request about an accessible component does not need the entire Git strategy of the project. A database migration does not need the interface typography guidelines. The server selects only the knowledge that is relevant to the prompt and the repository.

This makes a large knowledge base practical without turning it into a gigantic system prompt.

## The knowledge base can be yours

The skills are neither closed nor limited to those distributed with the project. You can add as many as you need and turn knowledge currently scattered across internal documents, company wikis, pull request checklists, review comments, or the heads of senior team members into tools the agent can use.

You can describe what you want to see in the code:

- architectural standards;
- security requirements;
- accessibility requirements;
- testing and documentation conventions;
- framework and toolchain decisions;
- naming and repository organization rules;
- approved patterns;
- forbidden dependencies and antipatterns.

A skill does more than inform the model. It also generates the guardrails used to validate the response. The same rule becomes both searchable knowledge and an acceptance criterion.

This is particularly useful for company knowledge bases. Instead of maintaining documentation that people and agents may or may not read, a team can make its engineering rules part of the generation and validation loop.

## Audits and reviews with an actual point of view

pix-galaxy-mcp also includes a collection of prompts for audits, reviews, and planning. Each prompt is tied to a persona with a specific level of experience, set of priorities, and professional specialization.

You can ask for a review from a software architect with 30 years of experience and a strong security background. You can have an interface inspected by an accessibility expert with 15 years of experience and an almost obsessive focus on UI and UX.

The persona is not just decorative role-playing added to the beginning of a prompt. It defines the perspective of the analysis, while the selected tools provide the concrete rules used to inspect the repository, identify problems, and propose solutions.

The same code can therefore be reviewed from different professional perspectives without losing the shared knowledge base behind them.

## A local cache that avoids unnecessary model calls

There are answers we ask LLMs to generate over and over again: the skeleton of a component, a recurring query, a configuration block, or a snippet repeatedly adapted to the same kind of problem.

pix-galaxy-mcp maintains a local cache of LLM responses, categorizes them, and reduces them to reusable templates and snippets. When it finds a cached answer that is compatible with a new prompt, the server can respond directly without calling the model at all.

This is not about collecting entire conversations and replaying them blindly. The purpose is to extract reusable shapes from responses that have already been validated and apply them when the problem allows it. Fewer model calls mean lower latency, fewer tokens, and more consistency across repetitive tasks.

Think about the components, queries, configuration fragments, and utility functions you generate constantly. Once the useful structure has been extracted and validated, paying a model to rediscover it every time makes very little sense.

## The flight recorder

An infrastructure like this needs measurements. The flight recorder is the black box of pix-galaxy-mcp. It records compressed session data, tracks token usage, and calculates how much of the context window is consumed by the MCP server itself.

I use these measurements to study how the system performs and to keep optimizing it. In current sessions, pix-galaxy-mcp accounts for between 1% and 6% of the total context window.

That number matters because the server is supposed to provide more control without suffocating the model under the weight of its knowledge base. The flight recorder makes that tradeoff measurable. If the cost of a skill, retrieval strategy, or compression format grows faster than the value it provides, I can see it and change it.

It turns optimization into an engineering problem instead of a feeling.

## Handoff, handon, and ADRs

A coding agent session does not necessarily end when the work is complete. Quite often, it ends when the context window is full.

pix-galaxy-mcp handles this transition through two manual slash commands: `/handoff` and `/handon`.

At the end of a session, `/handoff` organizes the changes into atomic Conventional Commits, derives Architecture Decision Records from the decisions made during the work, and writes a handoff document. That document contains a Caveman-compressed summary of the entire session, dense enough to preserve decisions, current state, and next steps without carrying the whole conversation forward.

The session can later be resumed from the terminal with:

```shell
pi resume
```

or

```shell
claude resume
```

The operational context can then be restored with:

```text
/handon
```

The next agent does not need to reconstruct the project through guesswork, random file reads, and questions that were already answered. It starts from documented decisions, atomic commits, and a handoff designed to be consumed by another model.

Context stops being something that disappears at the end of a chat and becomes a project artifact.

## The model can change, the rules remain

A larger model may reason better, but it will not automatically know the rules of your team. A longer prompt may provide more context, but it cannot guarantee that every constraint will be followed. Human review remains essential, but people should not have to flag the same antipattern for the hundredth time.

pix-galaxy-mcp moves those rules out of the individual prompt and makes them reusable, searchable, and enforceable.

The model remains replaceable. The knowledge base belongs to the project. Guardrails turn conventions into checks. The flight recorder measures the cost of the system. The local cache avoids work that has already been done. Handoffs, ADRs, and atomic commits preserve continuity when a session ends.

It does not make the underlying LLM deterministic, and it does not remove the need to design clear, testable rules. It makes compliance deterministic: generated code either satisfies the applicable guardrails or returns to the model with the violations that must be fixed.

That is the principle behind pix-galaxy-mcp: do not ask the model to be disciplined. Build the system that reins it in.
