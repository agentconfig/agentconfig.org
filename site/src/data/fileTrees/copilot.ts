import type { FileNode } from '../fileTree'

export const copilotGlobalTree: FileNode = {
  id: 'copilot-global-root',
  name: '~',
  type: 'folder',
  children: [
    {
      id: 'copilot-global-dotcopilot',
      name: '.copilot',
      type: 'folder',
      children: [
        {
          id: 'copilot-global-instructions',
          name: 'copilot-instructions.md',
          type: 'file',
          details: {
            label: 'User Instructions',
            description: 'Personal instructions applied across every repository you use with Copilot CLI, regardless of which project you\'re in.',
            whatGoesHere: [
              'Personal coding preferences and style',
              'Preferred tools and workflows',
              'Cross-repo conventions you always want applied',
            ],
            whenLoaded: 'Always loaded first for Copilot CLI sessions, before any repository-level instructions.',
            loadOrder: 1,
            example: `# My Copilot CLI Instructions

## Preferences
- Prefer TypeScript over JavaScript for new files
- Use conventional commits
- Always run tests before considering a task complete

## Tools
- Use \`gh\` CLI for GitHub operations
- Prefer ripgrep over grep for searches`,
          },
        },
        {
          id: 'copilot-global-instructions-folder',
          name: 'instructions',
          type: 'folder',
          children: [
            {
              id: 'copilot-global-instructions-file',
              name: 'shell.instructions.md',
              type: 'file',
              details: {
                label: 'User Path-Specific',
                description: 'Personal instructions that apply only to specific directories or file patterns, loaded across every repository.',
                whatGoesHere: [
                  'Personal conventions for a recurring directory pattern (e.g. scripts/)',
                  'Preferences that only make sense for certain file types',
                ],
                whenLoaded: 'Loaded when working on files matching the glob pattern in frontmatter, in any repository.',
                loadOrder: 2,
                example: `---
applyTo: "scripts/**"
---

# Shell Script Instructions

- Always add \`set -euo pipefail\` at the top
- Quote all variable expansions`,
              },
            },
          ],
        },
        {
          id: 'copilot-global-skills',
          name: 'skills',
          type: 'folder',
          children: [
            {
              id: 'copilot-global-skill-git-pr',
              name: 'git-pr-workflow',
              type: 'folder',
              children: [
                {
                  id: 'copilot-global-skill-git-pr-file',
                  name: 'SKILL.md',
                  type: 'file',
                  details: {
                    label: 'Global Skill',
                    description: 'A personal skill available across all your projects. Great for workflows you use everywhere.',
                    whatGoesHere: [
                      'Skill metadata (name, description)',
                      'Step-by-step instructions',
                      'Tool usage patterns',
                      'Common workflows you repeat across repos',
                    ],
                    whenLoaded: 'Auto-selected based on task. Available globally regardless of which project you\'re in.',
                    loadOrder: 1,
                    example: `---
name: "git-pr-workflow"
description: "Create well-formed PRs with conventional commits, proper descriptions, and linked issues. Use when creating or preparing pull requests."
---

# Git PR Workflow

## Before Creating PR
1. Ensure all commits follow conventional commit format
2. Rebase on latest main if needed
3. Run tests locally

## PR Description Template
- Summary of changes
- Link to related issue(s)
- Testing done
- Screenshots if UI changes

## Checklist
- [ ] Tests pass
- [ ] No console.log statements
- [ ] Documentation updated if needed`,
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

export const copilotTree: FileNode = {
  id: 'copilot-root',
  name: 'my-project',
  type: 'folder',
  children: [
    {
      id: 'copilot-github',
      name: '.github',
      type: 'folder',
      children: [
        {
          id: 'copilot-instructions',
          name: 'copilot-instructions.md',
          type: 'file',
          details: {
            label: 'Repo Instructions',
            description: 'The primary file for repo-wide behavioral guidance. Copilot reads this automatically for every interaction.',
            whatGoesHere: [
              'Project overview and tech stack',
              'Coding conventions (naming, formatting, patterns)',
              'Testing requirements and how to run tests',
              'Build/deploy commands',
              'Security constraints',
            ],
            whenLoaded: 'Always loaded first. Forms the baseline context for all Copilot interactions.',
            loadOrder: 1,
            example: `# Copilot Instructions

## Tech Stack
- TypeScript, React 18, Node.js 20
- PostgreSQL with Prisma ORM

## Conventions
- Use functional components with hooks
- Prefer named exports
- All API endpoints return { data, error } shape

## Testing
- Run tests: \`npm test\`
- All PRs must have tests for new functionality`,
          },
        },
        {
          id: 'copilot-agents',
          name: 'agents',
          type: 'folder',
          children: [
            {
              id: 'copilot-agent-reviewer',
              name: 'reviewer.agent.md',
              type: 'file',
              details: {
                label: 'Custom Agent',
                description: 'Defines a specialized agent persona with specific roles, behaviors, and tool permissions.',
                whatGoesHere: [
                  'Agent name and description',
                  'Role definition (what it focuses on)',
                  'Allowed/disallowed tools',
                  'Specific instructions for behavior',
                ],
                whenLoaded: 'Loaded when you explicitly select this agent in Copilot Chat.',
                loadOrder: 5,
                example: `---
name: "Code Reviewer"
description: "Reviews code for correctness and style"
tools:
  - read_file
  - grep_search
---

# Code Reviewer Agent

You are a senior code reviewer. Your job is to:
1. Identify bugs and potential issues
2. Check adherence to project conventions
3. Suggest improvements (but don't make changes)`,
              },
            },
            {
              id: 'copilot-agent-planner',
              name: 'planner.agent.md',
              type: 'file',
              details: {
                label: 'Custom Agent',
                description: 'Defines a specialized agent persona with specific roles, behaviors, and tool permissions.',
                whatGoesHere: [
                  'Agent name and description',
                  'Role definition (what it focuses on)',
                  'Allowed/disallowed tools',
                  'Specific instructions for behavior',
                ],
                whenLoaded: 'Loaded when you explicitly select this agent in Copilot Chat.',
                loadOrder: 5,
                example: `---
name: "Implementation Planner"
description: "Plans implementation approach before coding"
---

# Implementation Planner Agent

Before writing any code, help the user:
1. Break down the task into steps
2. Identify potential challenges
3. Suggest the best approach`,
              },
            },
          ],
        },
        {
          id: 'copilot-skills',
          name: 'skills',
          type: 'folder',
          children: [
            {
              id: 'copilot-skill-debug-ci',
              name: 'debug-ci',
              type: 'folder',
              children: [
                {
                  id: 'copilot-skill-debug-ci-file',
                  name: 'SKILL.md',
                  type: 'file',
                  details: {
                    label: 'Skill',
                    description: 'A reusable, multi-step workflow that Copilot can invoke automatically based on the task.',
                    whatGoesHere: [
                      'Skill metadata (name, description)',
                      'Step-by-step instructions',
                      'Tool usage patterns',
                      'Example inputs/outputs',
                    ],
                    whenLoaded: 'Auto-selected based on task. The skill description is matched against user requests.',
                    loadOrder: 6,
                    example: `---
name: "Debug CI Failures"
description: "Diagnose and fix failing CI runs"
---

# Debug CI Failures

## Steps
1. Check CI logs for error message
2. Reproduce locally
3. Identify common causes
4. Fix and verify`,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'copilot-instructions-folder',
          name: 'instructions',
          type: 'folder',
          children: [
            {
              id: 'copilot-instructions-frontend',
              name: 'frontend.instructions.md',
              type: 'file',
              details: {
                label: 'Path-Specific',
                description: 'Instructions that apply only to specific directories or file patterns using glob patterns.',
                whatGoesHere: [
                  'Directory-specific conventions',
                  'Framework-specific guidance',
                  'Different rules for frontend vs backend',
                ],
                whenLoaded: 'Loaded when working on files matching the glob pattern in frontmatter.',
                loadOrder: 4,
                example: `---
applyTo: "frontend/**"
---

# Frontend Instructions

## React Conventions
- Use functional components only
- Extract reusable logic into custom hooks

## Testing
- Use React Testing Library
- Test behavior, not implementation`,
              },
            },
            {
              id: 'copilot-instructions-backend',
              name: 'backend.instructions.md',
              type: 'file',
              details: {
                label: 'Path-Specific',
                description: 'Instructions that apply only to specific directories or file patterns using glob patterns.',
                whatGoesHere: [
                  'Directory-specific conventions',
                  'Framework-specific guidance',
                  'API design patterns',
                ],
                whenLoaded: 'Loaded when working on files matching the glob pattern in frontmatter.',
                loadOrder: 4,
                example: `---
applyTo: "backend/**"
---

# Backend Instructions

## API Conventions
- RESTful endpoint naming
- Always validate input
- Return consistent error shapes`,
              },
            },
          ],
        },
        {
          id: 'copilot-prompts',
          name: 'prompts',
          type: 'folder',
          children: [
            {
              id: 'copilot-prompt-write-tests',
              name: 'write-tests.prompt.md',
              type: 'file',
              details: {
                label: 'Prompt Template',
                description: 'Reusable prompt templates for common tasks. Invoke via / commands in Copilot Chat.',
                whatGoesHere: [
                  'A well-crafted prompt for a repeatable task',
                  'File references with #file:',
                  'Variables like ${SELECTION}',
                ],
                whenLoaded: 'User-invoked only. Not automatically loaded.',
                loadOrder: 7,
                example: `---
name: "Write Tests"
description: "Generate unit tests for selected code"
---

Write comprehensive unit tests for:

#file:\${SELECTION}

Requirements:
- Cover happy path and edge cases
- Include at least one error case
- Follow AAA pattern (Arrange, Act, Assert)`,
              },
            },
            {
              id: 'copilot-prompt-review-pr',
              name: 'review-pr.prompt.md',
              type: 'file',
              details: {
                label: 'Prompt Template',
                description: 'Reusable prompt templates for common tasks. Invoke via / commands in Copilot Chat.',
                whatGoesHere: [
                  'A well-crafted prompt for a repeatable task',
                  'File references with #file:',
                  'Variables like ${SELECTION}',
                ],
                whenLoaded: 'User-invoked only. Not automatically loaded.',
                loadOrder: 7,
                example: `---
name: "Review PR"
description: "Generate a PR review checklist"
---

Review this PR for:
- [ ] Logic correctness
- [ ] Error handling
- [ ] Test coverage
- [ ] Security considerations`,
              },
            },
          ],
        },
      ],
    },
    {
      id: 'copilot-vscode',
      name: '.vscode',
      type: 'folder',
      children: [
        {
          id: 'copilot-vscode-mcp',
          name: 'mcp.json',
          type: 'file',
          details: {
            label: 'MCP Servers',
            description: 'Configures MCP servers available to Copilot Chat in VS Code. Can also be set in workspace settings.json.',
            whatGoesHere: [
              'MCP server command and args, or a remote server URL',
              'Input variables for secrets (API keys, tokens)',
              'Server-specific environment variables',
            ],
            whenLoaded: 'Loaded when the workspace opens. Servers appear as available tools in Copilot Chat.',
            loadOrder: 7,
            example: `{
  "servers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/"
    },
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp"]
    }
  }
}`,
          },
        },
      ],
    },
    {
      id: 'copilot-agents-md',
      name: 'AGENTS.md',
      type: 'file',
      details: {
        label: 'Cross-Tool Context',
        description: 'An open standard for AI agents. Works with Copilot, Cursor, Claude, and other tools.',
        whatGoesHere: [
          'How to build and run the project',
          'How to run tests',
          'Project structure overview',
          'Key conventions and commands',
        ],
        whenLoaded: 'Read by Copilot agent mode and other compatible tools. Loaded alongside repo instructions.',
        loadOrder: 2,
        example: `# AGENTS.md

## Setup
\`\`\`bash
npm install
npm run dev
\`\`\`

## Testing
\`\`\`bash
npm test
\`\`\`

## Project Structure
- \`/src\` — Source code
- \`/tests\` — Test files`,
      },
    },
    {
      id: 'copilot-frontend',
      name: 'frontend',
      type: 'folder',
      children: [
        {
          id: 'copilot-frontend-agents',
          name: 'AGENTS.md',
          type: 'file',
          details: {
            label: 'Nested Context',
            description: 'Same as root AGENTS.md but scoped to this subdirectory. Provides additional context specific to this area.',
            whatGoesHere: [
              'Directory-specific stack info',
              'Local conventions',
              'Relevant commands',
            ],
            whenLoaded: 'Loaded when working in this directory. Adds to (doesn\'t replace) root context.',
            loadOrder: 3,
            example: `# Frontend AGENTS.md

## Stack
- React 18 with TypeScript
- Vite for bundling

## Key Directories
- \`/src/components\` — UI components
- \`/src/hooks\` — Custom hooks`,
          },
        },
        {
          id: 'copilot-frontend-src',
          name: 'src',
          type: 'folder',
          children: [],
        },
      ],
    },
    {
      id: 'copilot-backend',
      name: 'backend',
      type: 'folder',
      children: [
        {
          id: 'copilot-backend-agents',
          name: 'AGENTS.md',
          type: 'file',
          details: {
            label: 'Nested Context',
            description: 'Same as root AGENTS.md but scoped to this subdirectory. Provides additional context specific to this area.',
            whatGoesHere: [
              'Directory-specific stack info',
              'Local conventions',
              'Relevant commands',
            ],
            whenLoaded: 'Loaded when working in this directory. Adds to (doesn\'t replace) root context.',
            loadOrder: 3,
            example: `# Backend AGENTS.md

## Stack
- Node.js with Express
- PostgreSQL with Prisma

## Key Directories
- \`/src/routes\` — API routes
- \`/src/services\` — Business logic`,
          },
        },
        {
          id: 'copilot-backend-src',
          name: 'src',
          type: 'folder',
          children: [],
        },
      ],
    },
  ],
}
