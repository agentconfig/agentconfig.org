import type { FileDetails, FileNode } from '../fileTree'
import { instructionStarterExamples, mcpStarterExamples, skillStarterExamples } from '../starterExamples'

function folder(id: string, name: string, children: FileNode[]): FileNode {
  return { id, name, type: 'folder', children }
}

function file(id: string, name: string, details: FileDetails): FileNode {
  return { id, name, type: 'file', details }
}

function instructionsFile(prefix: string, scope: 'root' | 'project' | 'user'): FileNode {
  const whenLoaded = {
    root: 'Used with .junie/playbook.md and .junie/rules/*.md, if present, when .junie/AGENTS.md is absent.',
    project: 'Checked first for project guidelines. The legacy .junie/guidelines.md and .junie/guidelines/ locations are checked after the current locations.',
    user: 'Included across projects. Project guidelines take precedence if they conflict.',
  }
  return file(`${prefix}-agents-md`, 'AGENTS.md', {
    label: scope === 'user' ? 'User Guidelines' : 'Project Guidelines',
    description: 'Persistent Markdown guidance for Junie CLI tasks.',
    whatGoesHere: ['Coding conventions', 'Verification requirements'],
    whenLoaded: whenLoaded[scope],
    loadOrder: scope === 'root' ? 2 : 1,
    example: scope === 'user'
      ? '# User guidelines\n\nExplain which checks you ran and what they found.'
      : instructionStarterExamples.junie.code,
  })
}

function discoveryFolders(prefix: string, scope: 'project' | 'user'): FileNode[] {
  return [
    folder(`${prefix}-commands`, 'commands', [
      file(`${prefix}-summarize-command`, 'summarize.md', {
        label: 'Slash Command',
        description: 'A reusable prompt invoked as /summarize.',
        whatGoesHere: ['Markdown prompt', 'Optional YAML frontmatter', 'Named arguments such as $file'],
        whenLoaded: 'Discovered as a custom slash command.',
        loadOrder: 1,
        example: 'Summarize the changes in $file and explain why they matter.',
      }),
    ]),
    folder(`${prefix}-agents`, 'agents', [
      file(`${prefix}-explainer-agent`, 'explainer.md', {
        label: 'Custom Subagent',
        description: 'A subagent with a task-specific prompt.',
        whatGoesHere: ['Markdown prompt', 'Optional YAML metadata for model and tools'],
        whenLoaded: 'Junie CLI delegates tasks matching the subagent name and description.',
        loadOrder: 1,
        example: '---\ndescription: Explains recent changes\n---\n\nExplain what changed and why.',
      }),
    ]),
    folder(`${prefix}-skills`, 'skills', [
      folder(`${prefix}-explain-failure`, 'explain-failure', [
        file(`${prefix}-explain-failure-file`, 'SKILL.md', {
          label: 'Skill',
          description: 'Reusable instructions for explaining a failing test.',
          whatGoesHere: ['YAML name and description', 'Task instructions in the Markdown body'],
          whenLoaded: 'Junie CLI loads the body when the skill is relevant or explicitly invoked. A project skill takes precedence over a user skill with the same name.',
          loadOrder: 1,
          example: skillStarterExamples.junie.code,
        }),
      ]),
    ]),
    folder(`${prefix}-mcp`, 'mcp', [
      file(`${prefix}-mcp-json`, 'mcp.json', {
        label: scope === 'project' ? 'Project MCP Servers' : 'User MCP Servers',
        description: 'Junie-only MCP server configuration.',
        whatGoesHere: ['Named servers in mcpServers', 'Local command or remote url'],
        whenLoaded: scope === 'project' ? 'Available to Junie in this project.' : 'Available to Junie across your projects.',
        loadOrder: 1,
        example: mcpStarterExamples.junie.code,
      }),
    ]),
  ]
}

function extensionsFile(prefix: string, scope: 'project' | 'user'): FileNode {
  return file(`${prefix}-extensions-json`, 'extensions.json', {
    label: scope === 'project' ? 'Project Extensions' : 'User Extensions',
    description: 'Records extensions enabled at this scope.',
    whatGoesHere: ['Marketplace identifiers and installed extension names'],
    whenLoaded: scope === 'project' ? 'Extensions are enabled for this project.' : 'Extensions are enabled across your projects.',
    loadOrder: 1,
    example: '{\n  "github-JetBrains-junie-extensions": { "extensions": ["context7"] }\n}',
  })
}

export const junieTree: FileNode = folder('junie-root', 'my-project', [
  instructionsFile('junie-root', 'root'),
  file('junie-aiignore', '.aiignore', {
    label: 'File Access Restrictions',
    description: 'Restricts Junie from accessing listed files and folders.',
    whatGoesHere: ['File and folder names', 'Ignore patterns'],
    whenLoaded: 'Used to restrict access within the project.',
    loadOrder: 1,
    example: '.env',
  }),
  folder('junie-dotjunie', '.junie', [
    instructionsFile('junie', 'project'),
    ...discoveryFolders('junie', 'project'),
    extensionsFile('junie', 'project'),
  ]),
])

export const junieGlobalTree: FileNode = folder('junie-global-root', '~', [
  folder('junie-global-dotjunie', '.junie', [
    instructionsFile('junie-global', 'user'),
    file('junie-global-config', 'config.json', {
      label: 'User Hook Configuration',
      description: 'Configures Early Access Junie CLI hooks.',
      whatGoesHere: ['Lifecycle events and lists of hooks to run'],
      whenLoaded: 'User hooks run when their configured events and matchers apply. Hooks in project-local config.json are ignored by default.',
      loadOrder: 1,
      example: '{\n  "hooks": {\n    "Stop": [{ "hooks": [{ "type": "command", "command": "bun test", "blockOnError": true }] }]\n  }\n}',
    }),
    ...discoveryFolders('junie-global', 'user'),
    folder('junie-global-extensions', 'extensions', [
      extensionsFile('junie-global', 'user'),
    ]),
  ]),
])
