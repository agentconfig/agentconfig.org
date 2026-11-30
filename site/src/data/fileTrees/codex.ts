import type { FileNode } from '../fileTree'

export const codexTree: FileNode = {
  id: 'codex-root',
  name: 'my-project',
  type: 'folder',
  children: [
    {
      id: 'codex-dotcodex',
      name: '.codex',
      type: 'folder',
      children: [
        {
          id: 'codex-config-toml',
          name: 'config.toml',
          type: 'file',
          details: {
            label: 'Project Config',
            description: 'Project-scoped Codex settings, including MCP server configurations. Merged with the global ~/.codex/config.toml — but only once the project directory is marked trusted.',
            whatGoesHere: [
              'Project-specific model preferences',
              'Project-scoped MCP server configurations',
              'Sandbox and approval overrides for this project',
            ],
            whenLoaded: 'Loaded for this project and merged with the global config (project values take precedence), but only when the directory has been marked trusted. In untrusted directories this file is ignored, so project MCP servers and overrides silently have no effect until trust is granted.',
            loadOrder: 1,
            example: `# .codex/config.toml

[mcp_servers.internal-docs]
command = "npx"
args = ["-y", "@acme/mcp-server-docs"]`,
          },
        },
        {
          id: 'codex-agents-folder',
          name: 'agents',
          type: 'folder',
          children: [
            {
              id: 'codex-agent-reviewer',
              name: 'code-reviewer.toml',
              type: 'file',
              details: {
                label: 'Custom Agent',
                description: 'Defines a specialized subagent with a distinct model, delegation behavior, and instructions.',
                whatGoesHere: [
                  'Agent name and description',
                  'Model selection for this agent',
                  'Behavioral instructions',
                ],
                whenLoaded: 'Loaded when Codex delegates to this subagent based on task matching.',
                loadOrder: 5,
                example: `# .codex/agents/code-reviewer.toml

name = "code-reviewer"
description = "Expert code review specialist for quality, security, and maintainability."
model = "gpt-5.2"

developer_instructions = """
You are a code reviewer. When invoked:
1. Identify bugs and potential issues
2. Check adherence to project conventions
3. Suggest improvements (but don't make changes)
"""`,
              },
            },
          ],
        },
        {
          id: 'codex-hooks-json',
          name: 'hooks.json',
          type: 'file',
          details: {
            label: 'Lifecycle Hooks',
            description: 'Project-level hooks that run on session, subagent, prompt, tool, and compaction events.',
            whatGoesHere: [
              'Hook event names (SessionStart, PreToolUse, PostToolUse, etc.)',
              'Command or script to run for each event',
              'Matchers to scope a hook to specific tools',
            ],
            whenLoaded: 'Loaded at session start; each hook runs when its matching lifecycle event fires.',
            loadOrder: 3,
            example: `{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [{ "type": "command", "command": "./scripts/validate-command.sh" }]
      }
    ],
    "PostToolUse": [
      {
        "hooks": [{ "type": "command", "command": "./scripts/log-tool-use.sh" }]
      }
    ]
  }
}`,
          },
        },
      ],
    },
    {
      id: 'codex-agents-skills',
      name: '.agents',
      type: 'folder',
      children: [
        {
          id: 'codex-agents-skills-folder',
          name: 'skills',
          type: 'folder',
          children: [
            {
              id: 'codex-skill-debug-ci',
              name: 'debug-ci',
              type: 'folder',
              children: [
                {
                  id: 'codex-skill-debug-ci-file',
                  name: 'SKILL.md',
                  type: 'file',
                  details: {
                    label: 'Skill',
                    description: 'A reusable, multi-step workflow that Codex can invoke automatically based on task description. Discovered from .agents/skills, walked from the working directory up to the repository root.',
                    whatGoesHere: [
                      'Skill metadata (name, description in frontmatter)',
                      'When to use this skill',
                      'Step-by-step instructions',
                      'Best practices and patterns',
                    ],
                    whenLoaded: 'Auto-selected based on task. The description is matched against user requests.',
                    loadOrder: 6,
                    example: `---
name: debug-ci
description: Diagnose and fix failing CI runs. Use when continuous integration tests fail.
---

# Debug CI Failures

## When to Use
- Use when CI/CD pipeline fails
- When tests pass locally but fail in CI

## Steps
1. Check CI logs for error message
2. Identify environment differences
3. Reproduce locally with same environment
4. Fix and verify in CI`,
                  },
                },
              ],
            },
            {
              id: 'codex-skill-refactor',
              name: 'refactor',
              type: 'folder',
              children: [
                {
                  id: 'codex-skill-refactor-file',
                  name: 'SKILL.md',
                  type: 'file',
                  details: {
                    label: 'Skill',
                    description: 'A reusable workflow for safe code refactoring.',
                    whatGoesHere: [
                      'Skill metadata (name, description)',
                      'Refactoring guidelines',
                      'Test-driven approach',
                    ],
                    whenLoaded: 'Auto-selected when refactoring tasks are detected.',
                    loadOrder: 6,
                    example: `---
name: refactor
description: Refactor code while maintaining tests and functionality.
---

# Safe Refactoring

## Instructions
1. Run existing tests first
2. Make incremental changes
3. Run tests after each change
4. Commit working states`,
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'codex-agents-md',
      name: 'AGENTS.md',
      type: 'file',
      details: {
        label: 'Project Instructions',
        description: 'Codex\'s primary file for project context. Supports hierarchical loading from parent directories. Ignored if an AGENTS.override.md exists at the same directory.',
        whatGoesHere: [
          'Project overview and tech stack',
          'Build and test commands',
          'Coding conventions',
          'Project structure notes',
        ],
        whenLoaded: 'Always loaded first (unless an AGENTS.override.md is present at this level). Codex walks from project root to current directory, merging AGENTS.md files.',
        loadOrder: 1,
        example: `# AGENTS.md

## Tech Stack
- TypeScript, React 18, Node.js 20
- PostgreSQL with Prisma ORM

## Commands
- Build: \`npm run build\`
- Test: \`npm test\`
- Lint: \`npm run lint\`

## Conventions
- Use functional components
- Prefer named exports
- Run tests before committing`,
      },
    },
    {
      id: 'codex-agents-override-md',
      name: 'AGENTS.override.md',
      type: 'file',
      details: {
        label: 'Override Instructions',
        description: 'When present, Codex reads this instead of AGENTS.md at the repository root — only the first non-empty file at each level is used, never both.',
        whatGoesHere: [
          'Non-negotiable repo-wide rules',
          'A temporary full replacement for the root AGENTS.md (e.g. during an incident or migration)',
        ],
        whenLoaded: 'Loaded at the repository root instead of AGENTS.md when present. Root AGENTS.md is ignored while this file exists.',
        loadOrder: 1,
        example: `# AGENTS.override.md

## Non-negotiable
- Never commit directly to main
- All schema changes require a migration file`,
      },
    },
    {
      id: 'codex-frontend',
      name: 'frontend',
      type: 'folder',
      children: [
        {
          id: 'codex-frontend-agents-override',
          name: 'AGENTS.override.md',
          type: 'file',
          details: {
            label: 'Nested Override Instructions',
            description: 'When present, Codex reads this instead of this directory\'s AGENTS.md — the two are never combined at the same directory level.',
            whatGoesHere: [
              'Non-negotiable rules specific to this directory',
              'A temporary full replacement for this directory\'s AGENTS.md',
            ],
            whenLoaded: 'Loaded in this directory instead of its AGENTS.md when present; the result is still concatenated with AGENTS.md files from parent directories.',
            loadOrder: 2,
            example: `# Frontend AGENTS.override.md

## Non-negotiable
- Never bypass the design system components`,
          },
        },
        {
          id: 'codex-frontend-agents',
          name: 'AGENTS.md',
          type: 'file',
          details: {
            label: 'Nested Instructions',
            description: 'Path-scoped instructions that apply to this directory. Merged with parent AGENTS.md files. Ignored if an AGENTS.override.md exists in this same directory.',
            whatGoesHere: [
              'Directory-specific stack info',
              'Local conventions',
              'Relevant commands',
            ],
            whenLoaded: 'Loaded when working in this directory (unless an AGENTS.override.md is present). Appended to parent context (closer files override).',
            loadOrder: 2,
            example: `# Frontend AGENTS.md

## Stack
- React 18 with TypeScript
- Vite for bundling

## Patterns
- Components in /components
- Hooks in /hooks
- Use React Testing Library`,
          },
        },
        {
          id: 'codex-frontend-src',
          name: 'src',
          type: 'folder',
          children: [],
        },
      ],
    },
    {
      id: 'codex-backend',
      name: 'backend',
      type: 'folder',
      children: [
        {
          id: 'codex-backend-agents-override',
          name: 'AGENTS.override.md',
          type: 'file',
          details: {
            label: 'Nested Override Instructions',
            description: 'When present, Codex reads this instead of this directory\'s AGENTS.md — the two are never combined at the same directory level.',
            whatGoesHere: [
              'Non-negotiable rules specific to this directory',
              'A temporary full replacement for this directory\'s AGENTS.md',
            ],
            whenLoaded: 'Loaded in this directory instead of its AGENTS.md when present; the result is still concatenated with AGENTS.md files from parent directories.',
            loadOrder: 2,
            example: `# Backend AGENTS.override.md

## Non-negotiable
- Never bypass parameterized queries`,
          },
        },
        {
          id: 'codex-backend-agents',
          name: 'AGENTS.md',
          type: 'file',
          details: {
            label: 'Nested Instructions',
            description: 'Path-scoped instructions that apply to this directory. Merged with parent AGENTS.md files.',
            whatGoesHere: [
              'Directory-specific stack info',
              'API conventions',
              'Database patterns',
            ],
            whenLoaded: 'Loaded when working in this directory. Appended to parent context (closer files override).',
            loadOrder: 2,
            example: `# Backend AGENTS.md

## Stack
- Node.js with Express
- PostgreSQL with Prisma

## Conventions
- RESTful endpoint naming
- Always validate input
- Use parameterized queries`,
          },
        },
        {
          id: 'codex-backend-src',
          name: 'src',
          type: 'folder',
          children: [],
        },
      ],
    },
  ],
}

export const codexGlobalTree: FileNode = {
  id: 'codex-global-root',
  name: '~',
  type: 'folder',
  children: [
    {
      id: 'codex-global-dotcodex',
      name: '.codex',
      type: 'folder',
      children: [
        {
          id: 'codex-global-config',
          name: 'config.toml',
          type: 'file',
          details: {
            label: 'Global Config',
            description: 'Personal Codex settings that apply across all projects. Shared between CLI and IDE extension.',
            whatGoesHere: [
              'Default model preferences',
              'Approval policies (untrusted, on-request, never)',
              'Sandbox mode settings',
              'MCP server configurations',
              'Shell environment policies',
            ],
            whenLoaded: 'Always loaded. Merged with project-level config (CLI flags take precedence).',
            loadOrder: 1,
            example: `# ~/.codex/config.toml

model = "gpt-5.2"
approval_policy = "on-request"
sandbox_mode = "workspace-write"

[mcp_servers.github]
command = "npx"
args = ["-y", "@modelcontextprotocol/server-github"]

[mcp_servers.context7]
command = "npx"
args = ["-y", "@upstash/context7-mcp"]`,
          },
        },
        {
          id: 'codex-global-agents-md',
          name: 'AGENTS.md',
          type: 'file',
          details: {
            label: 'User Scope Instructions',
            description: 'Personal instructions that apply to all your Codex sessions, regardless of project. Ignored if ~/.codex/AGENTS.override.md exists.',
            whatGoesHere: [
              'Your preferred coding style',
              'Common conventions you follow',
              'Personal preferences (commit style, testing approach)',
            ],
            whenLoaded: 'Always loaded first, before any project-specific context (unless an AGENTS.override.md is present at this level).',
            loadOrder: 2,
            example: `# My Global Codex Preferences

## Commit Style
- Use conventional commits (feat:, fix:, docs:)
- Keep commits atomic and focused

## Code Style
- Prefer functional programming patterns
- Always add JSDoc comments to public APIs
- Use early returns to reduce nesting`,
          },
        },
        {
          id: 'codex-global-agents-override-md',
          name: 'AGENTS.override.md',
          type: 'file',
          details: {
            label: 'User Scope Override Instructions',
            description: 'When present, Codex reads this instead of ~/.codex/AGENTS.md at the global scope only. Repository and nested AGENTS.md files are still layered on top afterward and can override it, since they come later in the merge order.',
            whatGoesHere: [
              'Personal rules you want as your default starting point across every project',
              'A temporary full replacement for your global AGENTS.md',
            ],
            whenLoaded: 'Loaded first, in place of ~/.codex/AGENTS.md, when present. Project and nested AGENTS.md files are concatenated afterward and take precedence on conflicts.',
            loadOrder: 2,
            example: `# My Global Codex Overrides

## Non-negotiable
- Always confirm before force-pushing`,
          },
        },
        {
          id: 'codex-global-requirements-toml',
          name: 'requirements.toml',
          type: 'file',
          details: {
            label: 'Admin Requirements (/etc/codex/)',
            description: 'Admin-enforced settings deployed to /etc/codex/requirements.toml (or the platform equivalent), not the user\'s home directory. Shown here for comparison since it always wins over user and project config.',
            whatGoesHere: [
              'Approval policy and sandbox mode locked at the fleet level',
              'Permission profiles and managed hooks that users cannot override',
              'Allowed MCP server allowlists',
            ],
            whenLoaded: 'Loaded first, ahead of user and project config; enforced values cannot be overridden by ~/.codex/config.toml or .codex/config.toml.',
            loadOrder: 0,
            example: `# /etc/codex/requirements.toml

approval_policy = "on-request"
sandbox_mode = "workspace-write"
allow_managed_hooks_only = true`,
          },
        },
        {
          id: 'codex-global-agents-folder',
          name: 'agents',
          type: 'folder',
          children: [
            {
              id: 'codex-global-agent-example',
              name: 'commit-helper.toml',
              type: 'file',
              details: {
                label: 'Global Custom Agent',
                description: 'A personal subagent available across all your projects, with its own model and instructions.',
                whatGoesHere: [
                  'Agent name and description',
                  'Model selection for this agent',
                  'Behavioral instructions',
                ],
                whenLoaded: 'Loaded when Codex delegates to this subagent based on task matching, in any project.',
                loadOrder: 4,
                example: `# ~/.codex/agents/commit-helper.toml

name = "commit-helper"
description = "Drafts conventional commit messages from staged changes."
model = "gpt-5.2"

developer_instructions = """
Summarize the staged diff as a conventional commit message
(feat:, fix:, docs:, chore:, refactor:, test:).
"""`,
              },
            },
          ],
        },
        {
          id: 'codex-global-hooks-json',
          name: 'hooks.json',
          type: 'file',
          details: {
            label: 'Global Lifecycle Hooks',
            description: 'Personal hooks that run on session, subagent, prompt, tool, and compaction events across all projects.',
            whatGoesHere: [
              'Hook event names (SessionStart, PreToolUse, PostToolUse, etc.)',
              'Command or script to run for each event',
              'Matchers to scope a hook to specific tools',
            ],
            whenLoaded: 'Loaded at session start for every project; each hook runs when its matching lifecycle event fires.',
            loadOrder: 3,
            example: `{
  "hooks": {
    "SessionStart": [
      {
        "hooks": [{ "type": "command", "command": "~/.codex/scripts/announce-session.sh" }]
      }
    ]
  }
}`,
          },
        },
      ],
    },
    {
      id: 'codex-global-agents-skills',
      name: '.agents',
      type: 'folder',
      children: [
        {
          id: 'codex-global-agents-skills-folder',
          name: 'skills',
          type: 'folder',
          children: [
            {
              id: 'codex-global-skill-pr',
              name: 'git-pr-workflow',
              type: 'folder',
              children: [
                {
                  id: 'codex-global-skill-pr-file',
                  name: 'SKILL.md',
                  type: 'file',
                  details: {
                    label: 'Global Skill',
                    description: 'A personal skill available across all your projects. Discovered from ~/.agents/skills.',
                    whatGoesHere: [
                      'Skill metadata (name, description)',
                      'Step-by-step instructions',
                      'Common workflows you repeat across repos',
                    ],
                    whenLoaded: 'Auto-selected based on task. Available globally.',
                    loadOrder: 4,
                    example: `---
name: git-pr-workflow
description: Create well-formed PRs with conventional commits and proper descriptions.
---

# Git PR Workflow

## Before Creating PR
1. Ensure commits follow conventional format
2. Rebase on latest main if needed
3. Run tests locally

## PR Description
- Summary of changes
- Link to related issue(s)
- Testing done`,
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
