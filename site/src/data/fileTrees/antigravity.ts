import type { FileNode } from '../fileTree'
import { instructionStarterExamples, mcpStarterExamples, skillStarterExamples } from '../starterExamples'

function instructionsFile(prefix: string, scope: 'workspace' | 'global'): FileNode {
  return {
    id: `${prefix}-agents-md`,
    name: 'AGENTS.md',
    type: 'file',
    details: {
      label: scope === 'workspace' ? 'Workspace Instructions' : 'Global Instructions',
      description: 'Always-on instructions in plain Markdown, without frontmatter.',
      whatGoesHere: ['Coding conventions', 'Verification requirements'],
      whenLoaded: scope === 'workspace'
        ? 'Discovered in the workspace and parent directories up to the repository root.'
        : 'Applies across projects and combines with workspace rules.',
      loadOrder: 1,
      example: scope === 'workspace'
        ? instructionStarterExamples.antigravity.code
        : '# User instructions\n\nExplain which checks you ran and what they found.',
    },
  }
}

function customizations(prefix: string, scope: 'workspace' | 'global'): FileNode[] {
  return [
    {
      id: `${prefix}-rules`,
      name: 'rules',
      type: 'folder',
      children: [
        {
          id: `${prefix}-typescript-rule`,
          name: 'typescript.md',
          type: 'file',
          details: {
            label: 'Rule',
            description: scope === 'workspace'
              ? 'A modular rule in .agents/rules/ (legacy: .agent/rules/).'
              : 'A modular rule available across projects.',
            whatGoesHere: ['YAML frontmatter with a trigger', 'Rule text in Markdown'],
            whenLoaded: 'With trigger: glob, activates when the agent interacts with matching files.',
            loadOrder: 1,
            example: '---\ntrigger: glob\nglobs: "*.ts, *.tsx"\n---\n\nUse TypeScript strict mode.',
          },
        },
      ],
    },
    {
      id: `${prefix}-skills`,
      name: 'skills',
      type: 'folder',
      children: [
        {
          id: `${prefix}-explain-failure`,
          name: 'explain-failure',
          type: 'folder',
          children: [
            {
              id: `${prefix}-explain-failure-file`,
              name: 'SKILL.md',
              type: 'file',
              details: {
                label: 'Skill',
                description: scope === 'workspace'
                  ? 'A reusable procedure in .agents/skills/ (legacy: .agent/skills/).'
                  : 'A reusable procedure available across projects.',
                whatGoesHere: ['YAML description for discovery', 'Task instructions in Markdown'],
                whenLoaded: 'The agent loads the instructions on demand, or you can invoke /explain-failure directly.',
                loadOrder: 1,
                example: skillStarterExamples.antigravity.code,
              },
            },
          ],
        },
      ],
    },
    {
      id: `${prefix}-agents`,
      name: 'agents',
      type: 'folder',
      children: [
        {
          id: `${prefix}-code-reviewer`,
          name: 'code-reviewer',
          type: 'folder',
          children: [
            {
              id: `${prefix}-code-reviewer-file`,
              name: 'agent.md',
              type: 'file',
              details: {
                label: 'Custom Agent',
                description: 'A named agent with specialized instructions.',
                whatGoesHere: ['Name and description in YAML frontmatter', 'System instructions in Markdown'],
                whenLoaded: 'Discovered by Antigravity CLI and listed in /agents.',
                loadOrder: 1,
                example: '---\nname: code-reviewer\ndescription: Reviews changes for correctness.\n---\n\nReview changes and report correctness issues.',
              },
            },
          ],
        },
      ],
    },
    {
      id: `${prefix}-mcp`,
      name: 'mcp_config.json',
      type: 'file',
      details: {
        label: 'MCP Configuration',
        description: 'Local stdio or remote Streamable HTTP server definitions.',
        whatGoesHere: ['Named server entries under mcpServers', 'command or serverUrl for the transport'],
        whenLoaded: scope === 'workspace'
          ? 'Applies only to this workspace.'
          : 'Applies to all projects.',
        loadOrder: 1,
        example: mcpStarterExamples.antigravity.code,
      },
    },
    {
      id: `${prefix}-hooks`,
      name: 'hooks.json',
      type: 'file',
      details: {
        label: 'Lifecycle Hooks',
        description: 'Commands that run at specific points in agent execution.',
        whatGoesHere: ['Named hook groups', 'Event handlers and tool matchers'],
        whenLoaded: 'Handlers run on their configured events, such as PostToolUse.',
        loadOrder: 1,
        example: `{
  "lint": {
    "PostToolUse": [
      {
        "matcher": "run_command",
        "hooks": [{ "command": "./scripts/lint.sh", "timeout": 10 }]
      }
    ]
  }
}`,
      },
    },
  ]
}

export const antigravityTree: FileNode = {
  id: 'antigravity-root',
  name: 'my-project',
  type: 'folder',
  children: [
    instructionsFile('antigravity', 'workspace'),
    {
      id: 'antigravity-dotagents',
      name: '.agents',
      type: 'folder',
      children: customizations('antigravity', 'workspace'),
    },
  ],
}

export const antigravityGlobalTree: FileNode = {
  id: 'antigravity-global-root',
  name: '~',
  type: 'folder',
  children: [
    {
      id: 'antigravity-global-dotgemini',
      name: '.gemini',
      type: 'folder',
      children: [
        {
          id: 'antigravity-global-config',
          name: 'config',
          type: 'folder',
          children: [
            instructionsFile('antigravity-global', 'global'),
            ...customizations('antigravity-global', 'global'),
          ],
        },
        {
          id: 'antigravity-global-cli',
          name: 'antigravity-cli',
          type: 'folder',
          children: [
            {
              id: 'antigravity-global-cli-settings',
              name: 'settings.json',
              type: 'file',
              details: {
                label: 'CLI Settings',
                description: 'Agent execution and permission settings for Antigravity CLI.',
                whatGoesHere: ['Agent mode', 'Tool permission policy', 'Terminal sandbox setting'],
                whenLoaded: 'Used by Antigravity CLI to configure how the agent runs.',
                loadOrder: 1,
                example: '{\n  "agentMode": "accept-edits",\n  "toolPermission": "request-review"\n}',
              },
            },
          ],
        },
      ],
    },
  ],
}
