import type { FileNode } from '../fileTree'
import { instructionStarterExamples, mcpStarterExamples, skillStarterExamples } from '../starterExamples'

function commandsFolder(id: string, scope: 'project' | 'user'): FileNode {
  return {
    id,
    name: 'commands',
    type: 'folder',
    children: [
      {
        id: `${id}-summarize`,
        name: 'summarize.toml',
        type: 'file',
        details: {
          label: 'Custom Command',
          description: 'Saves a reusable prompt that you can run as /summarize.',
          whatGoesHere: ['A required prompt string', 'An optional description shown in /help'],
          whenLoaded: scope === 'project'
            ? 'Discovered for this project. A project command overrides a user command with the same name.'
            : 'Discovered as a command available across projects unless a project command has the same name.',
          loadOrder: scope === 'project' ? 2 : 1,
          example: `description = "Summarize the current changes."
prompt = "Summarize the current changes and explain their purpose."`,
        },
      },
    ],
  }
}

function skillsFolder(id: string, scope: 'workspace' | 'user', location: '.gemini' | '.agents'): FileNode {
  const alias = location === '.agents'
  const home = scope === 'user' ? '~/' : ''
  return {
    id,
    name: 'skills',
    type: 'folder',
    children: [
      {
        id: `${id}-explain-failure`,
        name: 'explain-failure',
        type: 'folder',
        children: [
          {
            id: `${id}-explain-failure-file`,
            name: 'SKILL.md',
            type: 'file',
            details: {
              label: alias ? 'Skill Alias' : 'Skill',
              description: alias
                ? `A ${scope} skill in the interoperable alias, which takes precedence over same-named skills in ${home}.gemini/skills/ within this tier.`
                : `A reusable ${scope} skill. A same-named skill in ${home}.agents/skills/ takes precedence within this tier.`,
              whatGoesHere: ['Skill name and description', 'Instructions for carrying out the task'],
              whenLoaded: 'At session start, Gemini CLI loads the names and descriptions of enabled skills. It adds the SKILL.md body to the conversation only after you approve activation.',
              loadOrder: 1,
              example: skillStarterExamples.gemini.code,
            },
          },
        ],
      },
    ],
  }
}

export const geminiTree: FileNode = {
  id: 'gemini-root',
  name: 'my-project',
  type: 'folder',
  children: [
    {
      id: 'gemini-gemini-md',
      name: 'GEMINI.md',
      type: 'file',
      details: {
        label: 'Project Context',
        description: 'GEMINI.md is the default context filename for instructions provided to the model.',
        whatGoesHere: ['Project-specific instructions', 'Coding style guidance'],
        whenLoaded: 'Gemini CLI searches configured workspace directories and their parents after loading global context, then includes the combined context with each prompt.',
        loadOrder: 2,
        example: '# Project instructions\n\nFollow the existing TypeScript style.',
      },
    },
    {
      id: 'gemini-agents-md',
      name: 'AGENTS.md',
      type: 'file',
      details: {
        label: 'Shared Project Context',
        description: 'Use AGENTS.md for shared instructions by listing it in context.fileName in .gemini/settings.json.',
        whatGoesHere: ['Project-specific instructions', 'Coding conventions'],
        whenLoaded: 'Read as workspace context when AGENTS.md is included in the configured context filenames.',
        loadOrder: 2,
        example: '# Project instructions\n\nUse strict TypeScript.',
      },
    },
    {
      id: 'gemini-dotgemini',
      name: '.gemini',
      type: 'folder',
      children: [
        {
          id: 'gemini-settings',
          name: 'settings.json',
          type: 'file',
          details: {
            label: 'Project Settings',
            description: 'Settings for this project, including context filenames and MCP server connections.',
            whatGoesHere: ['Context filenames in context.fileName', 'MCP servers in mcpServers'],
            whenLoaded: 'Applies when running Gemini CLI from this project. Overrides user settings and system defaults.',
            loadOrder: 1,
            example: instructionStarterExamples.gemini.code,
          },
        },
        commandsFolder('gemini-commands', 'project'),
        skillsFolder('gemini-skills', 'workspace', '.gemini'),
      ],
    },
    {
      id: 'gemini-dotagents',
      name: '.agents',
      type: 'folder',
      children: [skillsFolder('gemini-alias-skills', 'workspace', '.agents')],
    },
  ],
}

export const geminiGlobalTree: FileNode = {
  id: 'gemini-global-root',
  name: '~',
  type: 'folder',
  children: [
    {
      id: 'gemini-global-dotgemini',
      name: '.gemini',
      type: 'folder',
      children: [
        {
          id: 'gemini-global-gemini-md',
          name: 'GEMINI.md',
          type: 'file',
          details: {
            label: 'User Context',
            description: 'Default instructions for all your projects.',
            whatGoesHere: ['General instructions', 'Preferred coding style'],
            whenLoaded: 'Loaded before workspace context and included in the combined context sent with each prompt.',
            loadOrder: 1,
            example: '# Default instructions\n\nFollow the existing coding style.',
          },
        },
        {
          id: 'gemini-global-settings',
          name: 'settings.json',
          type: 'file',
          details: {
            label: 'User Settings',
            description: 'Settings that apply to all Gemini CLI sessions for the current user.',
            whatGoesHere: ['Context filenames in context.fileName', 'MCP servers in mcpServers'],
            whenLoaded: 'User settings override system defaults and can be overridden by project settings.',
            loadOrder: 1,
            example: mcpStarterExamples.gemini.code,
          },
        },
        commandsFolder('gemini-global-commands', 'user'),
        skillsFolder('gemini-global-skills', 'user', '.gemini'),
      ],
    },
    {
      id: 'gemini-global-dotagents',
      name: '.agents',
      type: 'folder',
      children: [skillsFolder('gemini-global-alias-skills', 'user', '.agents')],
    },
  ],
}
