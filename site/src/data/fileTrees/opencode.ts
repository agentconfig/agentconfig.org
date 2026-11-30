import type { FileNode } from '../fileTree'
import { instructionStarterExamples, mcpStarterExamples, skillStarterExamples } from '../starterExamples'

function instructionsFile(prefix: string, scope: 'project' | 'user'): FileNode {
  return {
    id: `${prefix}-agents-md`,
    name: 'AGENTS.md',
    type: 'file',
    details: {
      label: scope === 'project' ? 'Project Instructions' : 'User Instructions',
      description: scope === 'project' ? 'Persistent guidance for this project.' : 'Persistent guidance across projects.',
      whatGoesHere: ['Coding conventions', 'Verification requirements'],
      whenLoaded: scope === 'project'
        ? 'Initially discovered project AGENTS.md files load after the global file and before configured instructions. Reading a file or listing a directory below the workspace discovers nested AGENTS.md files between that target and the workspace.'
        : 'Loaded before project AGENTS.md files.',
      loadOrder: scope === 'project' ? 2 : 1,
      example: scope === 'project'
        ? instructionStarterExamples.opencode.code
        : '# User instructions\n\nExplain which checks you ran and what they found.',
    },
  }
}

function configFile(prefix: string, scope: 'project' | 'user'): FileNode {
  return {
    id: `${prefix}-config`,
    name: 'opencode.json',
    type: 'file',
    details: {
      label: scope === 'project' ? 'Project Settings' : 'User Settings',
      description: 'OpenCode settings in JSON. Use opencode.jsonc if you need comments.',
      whatGoesHere: ['MCP servers under mcp.servers', 'Tool permission rules', 'Default agent'],
      whenLoaded: scope === 'project'
        ? 'Matching project settings override user settings.'
        : 'Loaded for all projects before project configuration.',
      loadOrder: scope === 'project' ? 2 : 1,
      example: mcpStarterExamples.opencode.code,
    },
  }
}

function discoveryFolders(prefix: string, scope: 'project' | 'user'): FileNode[] {
  return [
    {
      id: `${prefix}-commands`,
      name: 'commands',
      type: 'folder',
      children: [
        {
          id: `${prefix}-summarize-command`,
          name: 'summarize.md',
          type: 'file',
          details: {
            label: 'Slash Command',
            description: 'A reusable prompt invoked as /summarize.',
            whatGoesHere: ['Prompt template in the Markdown body', 'Optional frontmatter'],
            whenLoaded: 'Discovered as a command. A project command replaces a global command with the same name.',
            loadOrder: scope === 'project' ? 2 : 1,
            example: 'Summarize the changes in $ARGUMENTS and explain why they matter.',
          },
        },
      ],
    },
    {
      id: `${prefix}-agents`,
      name: 'agents',
      type: 'folder',
      children: [
        {
          id: `${prefix}-explainer-agent`,
          name: 'explainer.md',
          type: 'file',
          details: {
            label: 'Custom Agent',
            description: 'A named agent with its own system prompt.',
            whatGoesHere: ['Settings such as mode in frontmatter', 'System prompt in the Markdown body'],
            whenLoaded: scope === 'project'
              ? 'Discovered from project .opencode directories.'
              : 'Discovered from the global OpenCode configuration directory.',
            loadOrder: 1,
            example: '---\ndescription: Explains recent changes\nmode: subagent\n---\n\nExplain what changed and why.',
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
                description: 'Reusable instructions for explaining a failing test.',
                whatGoesHere: ['Description for discovery', 'Task instructions in the Markdown body'],
                whenLoaded: 'The skill tool loads the body when the skill is requested by ID.',
                loadOrder: 1,
                example: skillStarterExamples.opencode.code,
              },
            },
          ],
        },
      ],
    },
  ]
}

export const opencodeTree: FileNode = {
  id: 'opencode-root',
  name: 'my-project',
  type: 'folder',
  children: [
    instructionsFile('opencode', 'project'),
    configFile('opencode', 'project'),
    {
      id: 'opencode-dotopencode',
      name: '.opencode',
      type: 'folder',
      children: discoveryFolders('opencode', 'project'),
    },
  ],
}

export const opencodeGlobalTree: FileNode = {
  id: 'opencode-global-root',
  name: '~',
  type: 'folder',
  children: [
    {
      id: 'opencode-global-config-dir',
      name: '.config',
      type: 'folder',
      children: [
        {
          id: 'opencode-global-opencode-dir',
          name: 'opencode',
          type: 'folder',
          children: [
            instructionsFile('opencode-global', 'user'),
            configFile('opencode-global', 'user'),
            ...discoveryFolders('opencode-global', 'user'),
          ],
        },
      ],
    },
  ],
}
