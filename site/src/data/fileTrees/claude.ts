import type { FileNode } from '../fileTree'

export const claudeTree: FileNode = {
  id: 'claude-root',
  name: 'my-project',
  type: 'folder',
  children: [
    {
      id: 'claude-dotclaude',
      name: '.claude',
      type: 'folder',
      children: [
        {
          id: 'claude-settings',
          name: 'settings.json',
          type: 'file',
          details: {
            label: 'Claude Settings',
            description: 'Configuration for Claude Code behavior including model selection and tool permissions.',
            whatGoesHere: [
              'Model preferences',
              'Tool permissions (allow/deny lists)',
              'Lifecycle hook definitions',
              'Sandbox settings',
            ],
            whenLoaded: 'Always loaded. Configures Claude\'s capabilities.',
            loadOrder: 3,
            example: `{
  "model": "claude-sonnet-4-20250514",
  "permissions": {
    "allow": ["Read", "Edit", "Bash(npm test)", "Bash(git commit:*)"],
    "deny": ["Bash(rm -rf /*)"]
  },
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "\\"$CLAUDE_PROJECT_DIR\\"/.claude/hooks/validate-edit.sh"
          }
        ]
      }
    ]
  }
}`,
          },
        },
        {
          id: 'claude-settings-local',
          name: 'settings.local.json',
          type: 'file',
          details: {
            label: 'Local Settings',
            description: 'Personal, per-checkout overrides for Claude Code settings. Not shared with the team; typically gitignored.',
            whatGoesHere: [
              'Personal permission overrides',
              'Local-only tool allow/deny entries',
            ],
            whenLoaded: 'Merged on top of .claude/settings.json for this checkout only.',
            loadOrder: 3,
            example: `{
  "permissions": {
    "allow": ["Bash(npm run dev:*)"]
  }
}`,
          },
        },
        {
          id: 'claude-dotclaude-claudemd',
          name: 'CLAUDE.md',
          type: 'file',
          details: {
            label: 'Project Memory (alternate location)',
            description: 'Equivalent to the root CLAUDE.md; Claude Code loads either location. Some teams prefer keeping it alongside other .claude/ config.',
            whatGoesHere: [
              'Project overview and conventions',
              'Key commands (build, test, run)',
              'Architecture notes',
              '@path/to/file imports for additional context',
            ],
            whenLoaded: 'Loaded as the shared project instruction file, same as ./CLAUDE.md.',
            loadOrder: 1,
            example: `# .claude/CLAUDE.md

## Project Overview
A web application built with React and Node.js.

## Commands
- \`npm run dev\` — Start development
- \`npm test\` — Run tests`,
          },
        },
        {
          id: 'claude-agents-folder',
          name: 'agents',
          type: 'folder',
          children: [
            {
              id: 'claude-agent-reviewer',
              name: 'code-reviewer.md',
              type: 'file',
              details: {
                label: 'Custom Agent',
                description: 'Defines a specialized subagent with specific roles, behaviors, and tool permissions.',
                whatGoesHere: [
                  'Agent name and description (in frontmatter)',
                  'Allowed tools (comma-separated, optional - inherits all if omitted)',
                  'Behavioral instructions in body',
                ],
                whenLoaded: 'Loaded when Claude delegates to this subagent based on task matching.',
                loadOrder: 5,
                example: `---
name: code-reviewer
description: Expert code review specialist. Proactively reviews code for quality, security, and maintainability.
tools: Read, Grep, Glob, Bash
---

You are a code reviewer. When invoked:
1. Identify bugs and potential issues
2. Check adherence to project conventions
3. Suggest improvements (but don't make changes)`,
              },
            },
          ],
        },
        {
          id: 'claude-commands-folder',
          name: 'commands',
          type: 'folder',
          children: [
            {
              id: 'claude-command-commit',
              name: 'commit.md',
              type: 'file',
              details: {
                label: 'Slash Command',
                description: 'Custom slash command invoked with /commit. Supports arguments, bash execution, and file references.',
                whatGoesHere: [
                  'Command frontmatter (allowed-tools, description, model)',
                  'Bash commands with ! prefix',
                  'File references with @ prefix',
                  '$ARGUMENTS or $1, $2 for arguments',
                ],
                whenLoaded: 'User-invoked with /commit. Not automatically loaded.',
                loadOrder: 7,
                example: `---
allowed-tools: Bash(git add:*), Bash(git status:*), Bash(git commit:*)
description: Create a git commit with conventional format
---

## Context
- Current git status: !\`git status\`

## Your task
Based on the staged changes, create a commit with conventional commit format.`,
              },
            },
          ],
        },
        {
          id: 'claude-rules-folder',
          name: 'rules',
          type: 'folder',
          children: [
            {
              id: 'claude-rule-api',
              name: 'api-guidelines.md',
              type: 'file',
              details: {
                label: 'Modular Rule',
                description: 'Topic-specific instructions that can be scoped to specific paths using glob patterns.',
                whatGoesHere: [
                  'Glob patterns in frontmatter (optional)',
                  'Focused, topic-specific instructions',
                  'Rules that apply to matching files only',
                ],
                whenLoaded: 'Loaded when working on files matching the globs pattern, or always if no globs specified.',
                loadOrder: 4,
                example: `---
globs:
  - "src/api/**/*.ts"
---

# API Development Rules

- All API endpoints must include input validation
- Use the standard error response format
- Document endpoints with JSDoc comments`,
              },
            },
          ],
        },
        {
          id: 'claude-skills-folder',
          name: 'skills',
          type: 'folder',
          children: [
            {
              id: 'claude-skill-refactor',
              name: 'refactor',
              type: 'folder',
              children: [
                {
                  id: 'claude-skill-refactor-file',
                  name: 'SKILL.md',
                  type: 'file',
                  details: {
                    label: 'Skill',
                    description: 'Reusable workflows Claude can invoke. Same concept as Copilot skills.',
                    whatGoesHere: [
                      'Skill metadata (name, description)',
                      'Step-by-step instructions',
                      'Tool usage patterns',
                    ],
                    whenLoaded: 'Auto-selected based on task matching.',
                    loadOrder: 6,
                    example: `---
name: "Safe Refactor"
description: "Refactor code while maintaining tests"
---

# Safe Refactoring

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
        {
          id: 'claude-hooks-folder',
          name: 'hooks',
          type: 'folder',
          children: [
            {
              id: 'claude-hook-script',
              name: 'validate-edit.sh',
              type: 'file',
              details: {
                label: 'Hook Script',
                description: 'Optional script invoked by a lifecycle hook configured in .claude/settings.json.',
                whatGoesHere: [
                  'Deterministic validation or automation logic',
                  'JSON input parsing',
                  'Structured allow, deny, or feedback output',
                ],
                whenLoaded: 'Executed when a matching hook in settings.json fires.',
                loadOrder: 0,
                example: `#!/bin/bash
input=$(cat)
file_path=$(echo "$input" | jq -r '.tool_input.file_path // empty')

case "$file_path" in
  *.env)
    echo "Protected file" >&2
    exit 2
    ;;
esac`,
              },
            },
          ],
        },
      ],
    },
    {
      id: 'claude-project-mcp',
      name: '.mcp.json',
      type: 'file',
      details: {
        label: 'Project MCP Config',
        description: 'Team-shared MCP server definitions for Claude Code.',
        whatGoesHere: [
          'MCP server names and transport types',
          'Commands and arguments for stdio servers',
          'URLs and headers for remote servers',
        ],
        whenLoaded: 'Discovered at project scope and activated after workspace trust and server approval.',
        loadOrder: 0,
        example: `{
  "mcpServers": {
    "example": {
      "type": "http",
      "url": "https://mcp.example.com/mcp"
    }
  }
}`,
      },
    },
    {
      id: 'claude-md',
      name: 'CLAUDE.md',
      type: 'file',
      details: {
        label: 'Project Memory',
        description: 'Claude\'s primary file for project context. Supports @path imports for modular organization.',
        whatGoesHere: [
          'Project overview and conventions',
          'Key commands (build, test, run)',
          'Architecture notes',
          '@path/to/file imports for additional context',
        ],
        whenLoaded: 'Loaded as the shared project instruction file after managed and user instructions.',
        loadOrder: 1,
        example: `# CLAUDE.md

## Project Overview
A web application built with React and Node.js.

## Commands
- \`npm run dev\` — Start development
- \`npm test\` — Run tests
- \`npm run build\` — Production build

## Conventions
- Use TypeScript strict mode
- Prefer functional patterns

@.claude/rules/api-guidelines.md`,
      },
    },
    {
      id: 'claude-local-md',
      name: 'CLAUDE.local.md',
      type: 'file',
      details: {
        label: 'Local Memory (Deprecated)',
        description: 'Personal project-specific preferences. Deprecated in favor of hierarchical CLAUDE.md loading from parent directories.',
        whatGoesHere: [
          'Your sandbox/dev environment URLs',
          'Personal testing preferences',
          'Local-only conventions',
        ],
        whenLoaded: 'Always loaded if present. Consider using parent directory CLAUDE.md files instead.',
        loadOrder: 2,
        example: `# My Local Preferences (Deprecated)

# Prefer using ~/.claude/CLAUDE.md for personal global preferences
# or CLAUDE.md in parent directories for hierarchical config.

## Dev Environment
- Local API: http://localhost:3000
- Test database: my_dev_db`,
      },
    },
    {
      id: 'claude-frontend',
      name: 'frontend',
      type: 'folder',
      children: [
        {
          id: 'claude-frontend-md',
          name: 'CLAUDE.md',
          type: 'file',
          details: {
            label: 'Nested Memory',
            description: 'Additional context for this directory. Claude reads this when working in this area.',
            whatGoesHere: [
              'Directory-specific stack info',
              'Local conventions',
              'Relevant commands',
            ],
            whenLoaded: 'Loaded when working in this directory. Adds to root context.',
            loadOrder: 2,
            example: `# Frontend CLAUDE.md

## Stack
- React 18 with hooks
- TanStack Query for data fetching

## Patterns
- Components in /components
- Hooks in /hooks`,
          },
        },
        {
          id: 'claude-frontend-src',
          name: 'src',
          type: 'folder',
          children: [],
        },
      ],
    },
    {
      id: 'claude-backend',
      name: 'backend',
      type: 'folder',
      children: [
        {
          id: 'claude-backend-md',
          name: 'CLAUDE.md',
          type: 'file',
          details: {
            label: 'Nested Memory',
            description: 'Additional context for this directory. Claude reads this when working in this area.',
            whatGoesHere: [
              'Directory-specific stack info',
              'Local conventions',
              'Relevant commands',
            ],
            whenLoaded: 'Loaded when working in this directory. Adds to root context.',
            loadOrder: 2,
            example: `# Backend CLAUDE.md

## Stack
- Express.js API
- Prisma ORM

## Patterns
- Routes in /routes
- Services in /services`,
          },
        },
        {
          id: 'claude-backend-src',
          name: 'src',
          type: 'folder',
          children: [],
        },
      ],
    },
  ],
}

export const claudeGlobalTree: FileNode = {
  id: 'claude-global-root',
  name: '~',
  type: 'folder',
  children: [
    {
      id: 'claude-global-dotclaude',
      name: '.claude',
      type: 'folder',
      children: [
        {
          id: 'claude-global-settings',
          name: 'settings.json',
          type: 'file',
          details: {
            label: 'Global Settings',
            description: 'Personal Claude Code settings that apply across all projects.',
            whatGoesHere: [
              'Default model preferences',
              'Global tool permissions',
              'Personal behavioral preferences',
            ],
            whenLoaded: 'Always loaded. Merged with project-level settings (project takes precedence).',
            loadOrder: 1,
            example: `{
  "permissions": {
    "allow": ["Read", "Edit", "Bash(git:*)"],
    "deny": ["Bash(rm -rf *)"]
  }
}`,
          },
        },
        {
          id: 'claude-global-claudemd',
          name: 'CLAUDE.md',
          type: 'file',
          details: {
            label: 'Global Memory',
            description: 'Personal instructions that apply to all your Claude Code sessions, regardless of project.',
            whatGoesHere: [
              'Your preferred coding style',
              'Common conventions you follow',
              'Personal preferences (commit style, testing approach, etc.)',
            ],
            whenLoaded: 'Always loaded first, before any project-specific context.',
            loadOrder: 2,
            example: `# My Global Claude Preferences

## Commit Style
- Use conventional commits (feat:, fix:, docs:, etc.)
- Keep commits atomic and focused

## Code Style
- Prefer functional programming patterns
- Always add JSDoc comments to public APIs
- Use early returns to reduce nesting`,
          },
        },
        {
          id: 'claude-global-agents',
          name: 'agents',
          type: 'folder',
          children: [
            {
              id: 'claude-global-agent-planner',
              name: 'planner.md',
              type: 'file',
              details: {
                label: 'Global Agent',
                description: 'A personal subagent available across all your projects.',
                whatGoesHere: [
                  'Agent name and description',
                  'Allowed tools (comma-separated, optional)',
                  'Behavioral instructions',
                ],
                whenLoaded: 'Loaded when Claude delegates to this subagent.',
                loadOrder: 3,
                example: `---
name: planner
description: Plans implementation approach before coding. Use proactively before starting complex tasks.
tools: Read, Grep, Glob
---

# Implementation Planner

Before writing any code, help the user:
1. Break down the task into steps
2. Identify potential challenges
3. Suggest the best approach`,
              },
            },
          ],
        },
        {
          id: 'claude-global-commands',
          name: 'commands',
          type: 'folder',
          children: [
            {
              id: 'claude-global-command-pr',
              name: 'pr.md',
              type: 'file',
              details: {
                label: 'Global Command',
                description: 'A personal slash command available in all projects. Invoke with /pr in Claude Code.',
                whatGoesHere: [
                  'Command instructions',
                  'Steps Claude should follow',
                  'Output format preferences',
                ],
                whenLoaded: 'User-invoked with /pr. Available globally.',
                loadOrder: 4,
                example: `# Create Pull Request

Create a well-formed pull request:

1. Summarize all changes since branching from main
2. Generate a conventional PR title
3. Write a description with:
   - Summary of changes
   - Testing done
   - Any breaking changes
4. Create the PR using gh cli`,
              },
            },
          ],
        },
        {
          id: 'claude-global-rules',
          name: 'rules',
          type: 'folder',
          children: [
            {
              id: 'claude-global-rule-security',
              name: 'security.md',
              type: 'file',
              details: {
                label: 'Global Rule',
                description: 'Personal rules that apply across all your projects.',
                whatGoesHere: [
                  'Security best practices',
                  'Personal coding standards',
                  'Common patterns to follow',
                ],
                whenLoaded: 'Always loaded with global context.',
                loadOrder: 3,
                example: `# Security Rules

- Never commit secrets or credentials
- Always validate user input
- Use parameterized queries for databases
- Sanitize output to prevent XSS`,
              },
            },
          ],
        },
        {
          id: 'claude-global-skills',
          name: 'skills',
          type: 'folder',
          children: [
            {
              id: 'claude-global-skill-review',
              name: 'code-review',
              type: 'folder',
              children: [
                {
                  id: 'claude-global-skill-review-file',
                  name: 'SKILL.md',
                  type: 'file',
                  details: {
                    label: 'Global Skill',
                    description: 'A personal skill available across all your projects.',
                    whatGoesHere: [
                      'Skill metadata (name, description)',
                      'Review criteria and checklist',
                      'Common patterns to look for',
                    ],
                    whenLoaded: 'Auto-selected when code review tasks are detected.',
                    loadOrder: 5,
                    example: `---
name: "code-review"
description: "Thorough code review following best practices. Use when reviewing code changes, PRs, or asking for feedback on implementations."
---

# Code Review Skill

## Review Checklist
1. **Correctness** - Does it do what it's supposed to?
2. **Security** - Any vulnerabilities? Input validation?
3. **Performance** - Any obvious inefficiencies?
4. **Readability** - Clear naming? Good structure?
5. **Testing** - Adequate test coverage?

## Common Issues to Flag
- Hardcoded secrets or credentials
- Missing error handling
- N+1 query patterns
- Unused imports/variables`,
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'claude-global-claudejson',
      name: '.claude.json',
      type: 'file',
      details: {
        label: 'User Config',
        description: 'Claude Code preferences, OAuth session, MCP server configs, and caches.',
        whatGoesHere: [
          'MCP server configurations',
          'OAuth/authentication state',
          'Per-project state and caches',
        ],
        whenLoaded: 'Always loaded. Manages authentication and MCP connections.',
        loadOrder: 1,
        example: `{
  "mcpServers": {
    "github": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"]
    }
  }
}`,
      },
    },
  ],
}
