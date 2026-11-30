export type Provider = 'copilot' | 'claude' | 'cursor' | 'codex' | 'gemini' | 'opencode' | 'junie' | 'antigravity'
export type SupportLevel = 'full' | 'partial' | 'diy'
export type LayerId =
  | 'instructions'
  | 'procedures'
  | 'tools-context'
  | 'delegation'
  | 'control-approval'
  | 'memory-state'
  | 'distribution'
  | 'verification-observability'

export interface ProviderImplementation {
  /** Provider name */
  provider: Provider
  /** How this primitive is implemented */
  implementation: string
  /** File location or feature name */
  location: string
  /** Support level */
  support: SupportLevel
  /** Primary provider documentation */
  sourceUrl?: string
  /** Documented configuration scopes when the primitive supports them */
  scopes?: ProviderScope[]
}

export interface ProviderScope {
  scope: string
  location: string
  visibility: string
}

export interface Primitive {
  /** Unique identifier */
  id: string
  /** Display name */
  name: string
  /** Short description */
  description: string
  /** Detailed explanation */
  whatItIs: string
  /** When to use this primitive */
  useWhen: string[]
  /** What failure mode it prevents */
  prevents: string
  /** What to combine it with */
  combineWith: string[]
  /** Provider-specific implementations */
  implementations: ProviderImplementation[]
  /** Layer for filtering */
  category: LayerId
}

export const primitives: Primitive[] = [
  // === CAPABILITY: Here's what it can do ===
  {
    id: 'agent-mode',
    name: 'Agent Mode',
    description: 'Multi-step execution with planning and tool use.',
    whatItIs: 'A mode where the AI can plan and execute over multiple steps, often with tools (file edits, searches, running tests). Works until done, not just answers.',
    useWhen: [
      'The task spans multiple files',
      'You need iterative debugging',
      'You want the system to keep working until done',
    ],
    prevents: '"One-shot" incomplete solutions that require manual follow-up',
    combineWith: ['Skills', 'Tools', 'Verification'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'Agent mode in Copilot Chat',
        location: 'agent mode in your IDE',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent',
      },
      {
        provider: 'claude',
        implementation: 'Agentic workflows in Claude Code',
        location: 'Claude Code',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/sub-agents',
      },
      {
        provider: 'cursor',
        implementation: 'Cursor Agent mode for multi-step execution',
        location: 'Agent (Chat) and Cloud Agents',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/agent/hooks',
      },
      {
        provider: 'codex',
        implementation: 'Agentic coding with multi-step execution',
        location: 'Codex CLI',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/codex/cli',
      },
      {
        provider: 'gemini',
        implementation: 'The main agent can delegate matching tasks to specialized subagents exposed as tools.',
        location: 'Gemini CLI session',
        support: 'partial',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/core/subagents.md',
      },
      {
        provider: 'opencode',
        implementation: 'Build is the default coding agent. Set default_agent to choose a different primary agent for sessions without a selection.',
        location: 'default_agent in opencode.json(c)',
        support: 'full',
        sourceUrl: 'https://opencode.ai/docs/agents/',
      },
      {
        provider: 'junie',
        implementation: 'Junie CLI can delegate matching tasks to subagents. To run a custom agent as the main agent for regular prompts, use --agent, which locks the session to Classic mode.',
        location: 'Junie CLI --agent <name>',
        support: 'partial',
        sourceUrl: 'https://www.jetbrains.com/help/junie/junie-cli-subagents.html',
      },
      {
        provider: 'antigravity',
        implementation: 'Antigravity CLI execution modes control how the agent edits files and runs commands. Plan mode analyzes the codebase and outlines a plan before edits.',
        location: 'agentMode in ~/.gemini/antigravity-cli/settings.json; /config or --mode',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/agent-settings',
      },
    ],
    category: 'delegation',
  },
  {
    id: 'skills',
    name: 'Skills / Workflows',
    description: 'Reusable multi-step procedures for common tasks.',
    whatItIs: 'A packaged procedure the agent can follow ("triage incident", "fix failing CI", "refactor module safely"). Encodes best practices into repeatable workflows.',
    useWhen: [
      'You want reliability and repeatability across runs',
      'The work has a known process with good best practices',
      'You want to encode expert knowledge',
    ],
    prevents: 'Ad-hoc flailing and missed steps in complex tasks',
    combineWith: ['Agent Mode', 'Tools'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'Skill modules in skills directory',
        location: '.github/skills/<name>/SKILL.md (also .claude/skills, .agents/skills; personal: ~/.copilot/skills, ~/.agents/skills)',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/concepts/agents/about-agent-skills',
      },
      {
        provider: 'claude',
        implementation: 'Skill modules in .claude directory',
        location: '.claude/skills/<name>/SKILL.md (also ~/.claude/skills/<name>/SKILL.md for personal skills)',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/skills',
      },
      {
        provider: 'cursor',
        implementation: 'Skill modules as portable, reusable packages',
        location: '.cursor/skills/<name>/SKILL.md (also discovers .agents/skills, .claude/skills, .codex/skills, and their ~/ personal equivalents)',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/skills',
      },
      {
        provider: 'codex',
        implementation: 'Skill modules following agentskills.io specification',
        location: '.agents/skills/<name>/SKILL.md (repo scope, up to repo root); personal: ~/.agents/skills; admin: /etc/codex/skills',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/codex/build-skills',
      },
      {
        provider: 'gemini',
        implementation: 'On-demand Agent Skills. Workspace skills take precedence over user skills, and within either tier the .agents alias wins for matching names.',
        location: '.gemini/skills, .agents/skills; user: ~/.gemini/skills, ~/.agents/skills',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md',
      },
      {
        provider: 'opencode',
        implementation: 'Reusable skills discovered from Markdown. The skill tool loads the body by ID when needed.',
        location: '.opencode/skills/<id>/SKILL.md; user: ~/.config/opencode/skills/<id>/SKILL.md',
        support: 'full',
        sourceUrl: 'https://opencode.ai/docs/skills/',
      },
      {
        provider: 'junie',
        implementation: 'Junie CLI loads relevant skills on demand. You can also invoke an enabled skill with /<skill-name> or reference it with $<skill-name>.',
        location: '.junie/skills/<name>/SKILL.md; user: ~/.junie/skills/<name>/SKILL.md; also .agents/skills/ in trusted projects and ~/.agents/skills/',
        support: 'full',
        sourceUrl: 'https://www.jetbrains.com/help/junie/agent-skills.html',
      },
      {
        provider: 'antigravity',
        implementation: 'Antigravity loads reusable SKILL.md instructions on demand. In the App, skills can also be invoked as /<skill-name>.',
        location: '.agents/skills/<name>/SKILL.md (legacy: .agent/skills/); global: ~/.gemini/config/skills/<name>/SKILL.md (IDE legacy: ~/.gemini/antigravity/skills/)',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/skills',
      },
    ],
    category: 'procedures',
  },
  {
    id: 'tool-integrations',
    name: 'Tool Integrations (MCP)',
    description: 'External tools for retrieving facts and taking actions.',
    whatItIs: 'The AI calling tools to retrieve facts or perform actions (search, DB query, GitHub, CI, observability). Grounds the AI in reality.',
    useWhen: [
      '"Correct" depends on reality outside the model\'s weights',
      'You need actions: create PRs, comment on issues, run tests',
      'You want to query current state (logs, incidents)',
    ],
    prevents: 'Hallucinated facts and stale guidance',
    combineWith: ['Guardrails', 'Verification'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'MCP servers and tool calling',
        location: '.vscode/mcp.json, VS Code settings.json (also Visual Studio, JetBrains IDEs, Xcode, Eclipse)',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/how-tos/provide-context/use-mcp-in-your-ide/extend-copilot-chat-with-mcp',
        scopes: [
          { scope: 'Workspace', location: '.vscode/mcp.json', visibility: 'Team (shared)' },
          { scope: 'User Profile', location: 'VS Code profile settings', visibility: 'You only (profile)' },
          { scope: 'Dev Container', location: 'devcontainer.json customizations.vscode', visibility: 'Container (shared)' },
        ],
      },
      {
        provider: 'claude',
        implementation: 'MCP servers and tool calling',
        location: '.mcp.json or ~/.claude.json',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/mcp',
        scopes: [
          { scope: 'Local (default)', location: '~/.claude.json (per-project path)', visibility: 'You only (1 project)' },
          { scope: 'Project', location: '.mcp.json (project root)', visibility: 'Team (shared)' },
          { scope: 'User', location: '~/.claude.json (global section)', visibility: 'You only (all projects)' },
        ],
      },
      {
        provider: 'cursor',
        implementation: 'MCP servers with stdio, SSE, and Streamable HTTP transports',
        location: '.cursor/mcp.json, ~/.cursor/mcp.json',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/context/mcp',
        scopes: [
          { scope: 'Project', location: '.cursor/mcp.json', visibility: 'Team (shared)' },
          { scope: 'User', location: '~/.cursor/mcp.json', visibility: 'You only (all projects)' },
        ],
      },
      {
        provider: 'codex',
        implementation: 'MCP servers with stdio and Streamable HTTP transports',
        location: '~/.codex/config.toml, .codex/config.toml',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/codex/extend/mcp',
        scopes: [
          { scope: 'Project', location: '.codex/config.toml', visibility: 'Team (shared)' },
          { scope: 'User', location: '~/.codex/config.toml', visibility: 'You only (all projects)' },
        ],
      },
      {
        provider: 'gemini',
        implementation: 'Named mcpServers entries use command for stdio, url for SSE, or httpUrl for Streamable HTTP.',
        location: '.gemini/settings.json, ~/.gemini/settings.json',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/reference/configuration.md',
        scopes: [
          { scope: 'Project', location: '.gemini/settings.json', visibility: 'This project only' },
          { scope: 'User', location: '~/.gemini/settings.json', visibility: 'All sessions for the current user' },
        ],
      },
      {
        provider: 'opencode',
        implementation: 'Named mcp.servers entries configure local stdio or remote Streamable HTTP servers. Remote servers use OAuth by default.',
        location: 'mcp.servers in opencode.json(c)',
        support: 'full',
        sourceUrl: 'https://opencode.ai/docs/mcp-servers/',
        scopes: [
          { scope: 'Project', location: 'opencode.json(c) or .opencode/opencode.json(c)', visibility: 'Project configuration' },
          { scope: 'User', location: '~/.config/opencode/opencode.json(c)', visibility: 'All projects for the current user' },
        ],
      },
      {
        provider: 'junie',
        implementation: 'Junie CLI and the standalone IDE plugin share the mcpServers JSON format. Use command for a local stdio server or url for a remote HTTP(S) server.',
        location: '.junie/mcp/mcp.json; user: ~/.junie/mcp/mcp.json',
        support: 'full',
        sourceUrl: 'https://www.jetbrains.com/help/junie/junie-cli-mcp-configuration.html',
        scopes: [
          { scope: 'Project', location: '.junie/mcp/mcp.json', visibility: 'This project (shareable with the team)' },
          { scope: 'User', location: '~/.junie/mcp/mcp.json', visibility: 'You only (all projects)' },
        ],
      },
      {
        provider: 'antigravity',
        implementation: 'Named mcpServers entries use command for local stdio or serverUrl (also url) for remote Streamable HTTP.',
        location: '.agents/mcp_config.json; global: ~/.gemini/config/mcp_config.json',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/mcp',
        scopes: [
          { scope: 'Workspace', location: '.agents/mcp_config.json', visibility: 'This workspace only' },
          { scope: 'Global', location: '~/.gemini/config/mcp_config.json', visibility: 'All projects for the current user' },
        ],
      },
    ],
    category: 'tools-context',
  },
  // === CUSTOMIZATION: Here's how to shape it ===
  {
    id: 'persistent-instructions',
    name: 'Persistent Instructions',
    description: 'A durable set of norms that define "good" for your project.',
    whatItIs: 'A durable set of norms: tone, coding standards, constraints, safety rules, and "definition of done." These form the behavioral contract that governs all AI interactions. A common usage pattern is a root AGENTS.md plus nested AGENTS.md files where local constraints differ.',
    useWhen: [
      'You want consistent behavior across many tasks',
      'You want the AI to honor repo conventions without re-learning',
      'You need a "definition of done" for your project',
    ],
    prevents: 'Stylistic drift and rework from inconsistent outputs',
    combineWith: ['Prompt Templates', 'Scope-Specific Instructions'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'AGENTS.md or repository instructions file',
        location: 'AGENTS.md or .github/copilot-instructions.md',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions',
      },
      {
        provider: 'claude',
        implementation: 'Project memory file with @imports',
        location: './CLAUDE.md, ./.claude/CLAUDE.md',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/memory',
      },
      {
        provider: 'cursor',
        implementation: 'Project instructions file',
        location: 'AGENTS.md',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/context/rules',
      },
      {
        provider: 'codex',
        implementation: 'Project AGENTS.md file with hierarchical loading',
        location: 'AGENTS.md, AGENTS.override.md',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/codex/agent-configuration/agents-md',
      },
      {
        provider: 'gemini',
        implementation: 'GEMINI.md is the default context file. Add AGENTS.md to context.fileName to read shared instructions.',
        location: 'GEMINI.md; context.fileName in .gemini/settings.json',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md',
      },
      {
        provider: 'opencode',
        implementation: 'AGENTS.md supplies persistent project guidance. Configured instruction files load after discovered AGENTS.md files.',
        location: 'AGENTS.md; instructions in opencode.json(c)',
        support: 'full',
        sourceUrl: 'https://opencode.ai/docs/instructions/',
      },
      {
        provider: 'junie',
        implementation: 'Junie CLI checks .junie/AGENTS.md first, then root AGENTS.md together with .junie/playbook.md and .junie/rules/*.md if present, then the legacy guidelines locations.',
        location: '.junie/AGENTS.md or root AGENTS.md (legacy: .junie/guidelines.md or .junie/guidelines/)',
        support: 'full',
        sourceUrl: 'https://www.jetbrains.com/help/junie/guidelines-and-memory.html',
      },
      {
        provider: 'antigravity',
        implementation: 'Antigravity loads plain Markdown instructions without frontmatter from the workspace and its parents up to the repository root. Discovered rules are cumulative.',
        location: 'AGENTS.md or GEMINI.md, directly in those directories or under their .agents/',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/rules',
      },
    ],
    category: 'instructions',
  },
  {
    id: 'global-instructions',
    name: 'User Scope Instructions',
    description: 'User-level preferences that apply across all projects.',
    whatItIs: 'Personal preferences and standards that follow you across all projects. Defines your individual coding style, preferred patterns, and global behaviors.',
    useWhen: [
      'You want consistent personal preferences across projects',
      'You have coding standards you always follow',
      'You want global slash commands or agents available everywhere',
    ],
    prevents: 'Repeating the same preferences in every project',
    combineWith: ['Persistent Instructions', 'Custom Agents'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'User-level Copilot CLI instruction files',
        location: '$HOME/.copilot/copilot-instructions.md, $HOME/.copilot/instructions/**/*.instructions.md',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-custom-instructions',
      },
      {
        provider: 'claude',
        implementation: 'User-level memory and config',
        location: '~/.claude/CLAUDE.md',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/memory',
      },
      {
        provider: 'cursor',
        implementation: 'User-level settings and preferences',
        location: 'User Rules (global to your Cursor environment; not stored on the file system)',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/skills',
      },
      {
        provider: 'codex',
        implementation: 'User-level AGENTS.md with override precedence',
        location: '~/.codex/AGENTS.md, ~/.codex/AGENTS.override.md',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/codex/agent-configuration/agents-md',
      },
      {
        provider: 'gemini',
        implementation: 'User context supplies default instructions across projects and is loaded before workspace context.',
        location: '~/.gemini/GEMINI.md',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md',
      },
      {
        provider: 'opencode',
        implementation: 'Global AGENTS.md supplies guidance across projects and loads before project AGENTS.md files.',
        location: '~/.config/opencode/AGENTS.md',
        support: 'full',
        sourceUrl: 'https://opencode.ai/docs/instructions/',
      },
      {
        provider: 'junie',
        implementation: 'Junie CLI applies global guidelines across projects. Project guidelines take precedence on conflicts, and identical global and project content is used only once.',
        location: '~/.junie/AGENTS.md',
        support: 'full',
        sourceUrl: 'https://www.jetbrains.com/help/junie/guidelines-and-memory.html',
      },
      {
        provider: 'antigravity',
        implementation: 'Standalone global rule files are always active across projects. Modular global rules require YAML frontmatter.',
        location: 'AGENTS.md or GEMINI.md in ~/.gemini/ or ~/.gemini/config/; modular rules: ~/.gemini/config/rules/*.md',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/rules',
      },
    ],
    category: 'instructions',
  },
  {
    id: 'scope-specific-instructions',
    name: 'Directory / Path Scope Instructions',
    description: 'Instructions that apply only to specific file paths.',
    whatItIs: 'Instructions that apply only within a scope boundary defined by glob patterns. Enables "policy close to the code" where different parts of a system can have different conventions.',
    useWhen: [
      'Different parts of a system have different conventions',
      'Frontend and backend need different rules',
      'You want policy close to the code it governs',
    ],
    prevents: 'Accidental cross-domain assumptions (backend rules applied to frontend)',
    combineWith: ['Persistent Instructions', 'Custom Agents'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'Nested AGENTS.md or applyTo instruction files',
        location: 'subdir/AGENTS.md, .github/instructions/**/*.instructions.md',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions',
      },
      {
        provider: 'claude',
        implementation: 'Rule files with globs frontmatter',
        location: '.claude/rules/*.md',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/memory',
      },
      {
        provider: 'cursor',
        implementation: 'Rules with path patterns',
        location: '.cursor/rules/*.mdc',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/context/rules',
      },
      {
        provider: 'codex',
        implementation: 'Nested AGENTS.md files with hierarchical merge',
        location: 'subdir/AGENTS.md, subdir/AGENTS.override.md',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/codex/agent-configuration/agents-md',
      },
      {
        provider: 'gemini',
        implementation: 'When a tool accesses a file or directory, the CLI scans its directory and ancestors up to a trusted root for context files.',
        location: 'subdir/GEMINI.md',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md',
      },
      {
        provider: 'opencode',
        implementation: 'Reading a file or listing a directory below the workspace discovers nested AGENTS.md files between that target and the workspace.',
        location: 'subdir/AGENTS.md',
        support: 'full',
        sourceUrl: 'https://opencode.ai/docs/instructions/',
      },
      {
        provider: 'junie',
        implementation: 'No dedicated directory- or path-scoped instructions are documented. Junie CLI combines .junie/rules/*.md with root AGENTS.md as project guidance, not as rules matched to individual paths.',
        location: 'No documented path-scoped location',
        support: 'diy',
        sourceUrl: 'https://www.jetbrains.com/help/junie/guidelines-and-memory.html',
      },
      {
        provider: 'antigravity',
        implementation: 'Use trigger: glob and a globs list in rule frontmatter for file-pattern activation. Editing files below the workspace does not discover rules from those subfolders.',
        location: '.agents/rules/*.md (legacy: .agent/rules/*.md)',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/rules',
      },
    ],
    category: 'instructions',
  },
  {
    id: 'prompt-templates',
    name: 'Slash Commands',
    description: 'Repeatable prompts invoked via / commands.',
    whatItIs: 'Reusable prompts for recurring tasks like "write tests", "summarize this ADR", or "generate migration plan". Invoked via slash commands for quick access.',
    useWhen: [
      'You notice yourself rewriting the same prompt',
      'A team wants consistent inputs/outputs',
      'You have a repeatable task pattern',
    ],
    prevents: 'Prompt drift and inconsistent outputs across team members',
    combineWith: ['Persistent Instructions', 'Skills'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'Prompt files are in public preview and available only in VS Code, Visual Studio, and JetBrains IDEs. In VS Code, invoke them with / in Copilot Chat.',
        location: '.github/prompts/*.prompt.md',
        support: 'partial',
        sourceUrl: 'https://docs.github.com/en/copilot/tutorials/customization-library/prompt-files/your-first-prompt-file',
      },
      {
        provider: 'claude',
        implementation: 'Custom commands have been merged into skills and are invoked with /skill-name (the skill folder name becomes the command). Existing .claude/commands/ files keep working.',
        location: '.claude/skills/<name>/SKILL.md (legacy: .claude/commands/*.md)',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/skills',
      },
      {
        provider: 'cursor',
        implementation: 'Slash commands are skills with disable-model-invocation: true. The built-in /migrate-to-skills skill converts existing user-level and workspace-level slash commands into skills, preserving explicit invocation.',
        location: '.cursor/skills/<name>/SKILL.md',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/skills',
      },
      {
        provider: 'codex',
        implementation: 'Write reusable procedures as Agent Skills in .agents/skills/<name>/SKILL.md (or ~/.agents/skills for personal skills) and invoke them with $<name>, or let Codex pick them up from the skill description. For quick reuse, the TUI can also save up to ten prompts or slash commands under tui.presets.<digit>.input in ~/.codex/config.toml, which you can view with /presets.',
        location: '.agents/skills/<name>/SKILL.md (invoke with $<name>); tui.presets in ~/.codex/config.toml',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/codex/skills',
      },
      {
        provider: 'gemini',
        implementation: 'TOML custom commands save reusable prompts. Project commands override user commands with the same name.',
        location: '.gemini/commands/*.toml, ~/.gemini/commands/*.toml',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/custom-commands.md',
      },
      {
        provider: 'opencode',
        implementation: 'Markdown prompt templates become reusable slash commands. Commands can also be defined in JSON or JSONC.',
        location: '.opencode/commands/<name>.md, ~/.config/opencode/commands/<name>.md; commands in opencode.json(c)',
        support: 'full',
        sourceUrl: 'https://opencode.ai/docs/commands/',
      },
      {
        provider: 'junie',
        implementation: 'Markdown prompt files define reusable Junie CLI slash commands with optional YAML frontmatter and named arguments.',
        location: '.junie/commands/<name>.md; user: ~/.junie/commands/<name>.md',
        support: 'full',
        sourceUrl: 'https://www.jetbrains.com/help/junie/custom-slash-commands.html',
      },
      {
        provider: 'antigravity',
        implementation: 'Reusable skills can be invoked as /<skill-name> in the App. The interactive CLI automatically turns defined skills into slash commands.',
        location: '.agents/skills/<name>/SKILL.md (legacy: .agent/skills/); global: ~/.gemini/config/skills/<name>/SKILL.md',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/skills',
      },
    ],
    category: 'procedures',
  },
  // === CONTROL: Here's how to control it ===
  {
    id: 'custom-agents',
    name: 'Custom Agents',
    description: 'Specialized agent personas with specific roles and permissions.',
    whatItIs: 'Defines specialized agent personas with specific roles, behaviors, and tool permissions. Allows switching between different "modes" of AI assistance.',
    useWhen: [
      'You need different AI behaviors for different tasks',
      'You want to restrict tools for certain workflows',
      'You want role-specific expertise (reviewer, planner, etc.)',
    ],
    prevents: 'One-size-fits-all behavior that misses context',
    combineWith: ['Skills', 'Guardrails'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'Agent definition files',
        location: '.github/agents/*.agent.md',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/create-custom-agents-in-your-ide',
      },
      {
        provider: 'claude',
        implementation: 'Custom subagents with roles and tool permissions',
        location: '.claude/agents/*.md, ~/.claude/agents/*.md',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/sub-agents',
      },
      {
        provider: 'cursor',
        implementation: 'Subagents with model selection and context isolation',
        location: '.cursor/agents/*.md',
        support: 'full',
      },
      {
        provider: 'codex',
        implementation: 'Subagent definitions with model selection and delegation',
        location: '.codex/agents/*.toml, ~/.codex/agents/*.toml',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/codex/agent-configuration/subagents',
      },
      {
        provider: 'gemini',
        implementation: 'Custom subagents use Markdown with YAML frontmatter to set their role, model, and tool access.',
        location: '.gemini/agents/*.md, ~/.gemini/agents/*.md',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/core/subagents.md',
      },
      {
        provider: 'opencode',
        implementation: 'Markdown agents define a system prompt in the body and can set a mode, model, and permissions in frontmatter.',
        location: '.opencode/agents/<name>.md, ~/.config/opencode/agents/<name>.md; agents in opencode.json(c)',
        support: 'full',
        sourceUrl: 'https://opencode.ai/docs/agents/',
      },
      {
        provider: 'junie',
        implementation: 'Junie CLI delegates matching tasks to Markdown subagents. The body defines the prompt, and optional YAML frontmatter can configure model and tool access.',
        location: '.junie/agents/*.md or .agents/*.md; user: ~/.junie/agents/*.md or ~/.agents/*.md',
        support: 'full',
        sourceUrl: 'https://www.jetbrains.com/help/junie/junie-cli-subagents.html',
      },
      {
        provider: 'antigravity',
        implementation: 'Define custom agents with specialized system instructions and tool permissions. Use /agents in the CLI to select an agent or monitor background subagents.',
        location: '.agents/agents/<name>/agent.md; global: ~/.gemini/config/agents/<name>/agent.md',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/cli-commands-agents',
      },
    ],
    category: 'delegation',
  },
  {
    id: 'guardrails',
    name: 'Permissions & Guardrails',
    description: 'Explicit constraints on what the AI can do.',
    whatItIs: 'Explicit constraints on what the AI is allowed to do (no prod writes, require approvals, redact secrets). Essential for safe tool use.',
    useWhen: [
      'Tools can make changes or access sensitive systems',
      'You\'re scaling usage to a team',
      'You need audit trails and approvals',
    ],
    prevents: 'Accidental harmful actions and unauthorized access',
    combineWith: ['Agent Mode', 'Tool Integrations'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'Before each tool runs, a preToolUse hook in .github/hooks/*.json (or ~/.copilot/hooks/*.json by default in Copilot CLI on macOS and Linux) can return a permissionDecision of "allow", "deny", or "ask", with permissionDecisionReason required for "deny" and "ask" treated as "deny" in cloud agent. Command preToolUse hooks fail closed on errors and fail open on timeouts, falling back to the normal permission flow. In Copilot CLI, permissionRequest can allow or deny before that flow runs, and organization settings still control cloud agent internet access.',
        location: '.github/hooks/*.json (preToolUse, permissionRequest); Settings > Copilot > Internet access for cloud agent',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/reference/hooks-reference',
      },
      {
        provider: 'claude',
        implementation: 'Allow/deny lists with pattern matching and sandbox',
        location: '.claude/settings.json, .claude/settings.local.json, ~/.claude/settings.json',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/settings',
      },
      {
        provider: 'cursor',
        implementation: 'Approvals, .cursorignore, LLM safety controls, and security hooks',
        location: 'Settings > Agents > Approvals & Execution, .cursorignore, permissions.json, sandbox.json',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/agent/security/run-modes',
      },
      {
        provider: 'codex',
        implementation: 'Sandbox modes, approval policies, and admin-enforced requirements',
        location: '~/.codex/config.toml, .codex/config.toml, requirements.toml',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/codex/config-file/config-reference',
      },
      {
        provider: 'gemini',
        implementation: 'general.defaultApprovalMode sets the tool approval mode (default, auto_edit, or plan). From there, tools.core restricts built-in tools to an allowlist, tools.allowed lets named tools skip confirmation, tools.confirmationRequired always asks before running named tools, and tools.exclude hides named tools from discovery. Use policyPaths to load policy files, and a BeforeTool command hook can still deny a tool call with a reason.',
        location: 'general.defaultApprovalMode and tools.* in .gemini/settings.json; policyPaths; hooks',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/reference/configuration.md',
      },
      {
        provider: 'opencode',
        implementation: 'Ordered rules allow, deny, or ask for approval based on the action and resource. The last matching rule wins.',
        location: 'permissions in opencode.json(c)',
        support: 'full',
        sourceUrl: 'https://opencode.ai/docs/permissions/',
      },
      {
        provider: 'junie',
        implementation: 'Use a root .aiignore file to restrict access to files and folders. The IDE plugin Action Allowlist lets you exempt sensitive actions from approval, though its MCP rule applies to all MCP tools rather than individual ones.',
        location: '.aiignore; IDE plugin Action Allowlist',
        support: 'full',
        sourceUrl: 'https://www.jetbrains.com/help/junie/action-allowlist.html',
      },
      {
        provider: 'antigravity',
        implementation: 'In the App, allow, deny, and ask rules take precedence over the permission preset. In the CLI, toolPermission configures the baseline tool approval policy outside auto mode and supports strict and always-proceed overrides.',
        location: 'App Permission Preset; toolPermission in ~/.gemini/antigravity-cli/settings.json',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/agent-settings',
      },
    ],
    category: 'control-approval',
  },
  {
    id: 'hooks',
    name: 'Lifecycle Hooks',
    description: 'Code that runs before/after AI tool execution.',
    whatItIs: 'Custom scripts or commands that run at specific points in the AI workflow: before tool use, after tool use, or when the agent stops. Enables validation, logging, and custom behaviors.',
    useWhen: [
      'You need to validate or transform tool inputs/outputs',
      'You want custom logging or audit trails',
      'You need to enforce policies programmatically',
    ],
    prevents: 'Unvalidated tool execution and missed policy enforcement',
    combineWith: ['Guardrails', 'Verification'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'Lifecycle hooks for Copilot CLI and cloud agent',
        location: '.github/hooks/*.json, ~/.copilot/hooks/*.json',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/reference/hooks-reference',
      },
      {
        provider: 'claude',
        implementation: 'Lifecycle hooks configured in shared project settings',
        location: '.claude/settings.json, ~/.claude/settings.json, .claude/settings.local.json',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/hooks',
      },
      {
        provider: 'cursor',
        implementation: 'Session, execution, and file operation hooks',
        location: '.cursor/hooks.json',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/agent/hooks',
      },
      {
        provider: 'codex',
        implementation: 'Lifecycle hooks (session, subagent, prompt, tool, compaction events) via hooks.json or config.toml',
        location: '~/.codex/hooks.json, .codex/hooks.json, ~/.codex/config.toml, .codex/config.toml',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/codex/hooks',
      },
      {
        provider: 'gemini',
        implementation: 'Command hooks run on events such as SessionStart, BeforeTool, and AfterAgent.',
        location: 'hooks in .gemini/settings.json',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/hooks/writing-hooks.md',
      },
      {
        provider: 'opencode',
        implementation: 'OpenCode plugins can provide lifecycle hooks.',
        location: '.opencode/plugins/, ~/.config/opencode/plugins/; plugins in opencode.json(c)',
        support: 'full',
        sourceUrl: 'https://opencode.ai/docs/plugins/',
      },
      {
        provider: 'junie',
        implementation: 'Early Access CLI hooks can run commands at lifecycle events. Project-local hooks are ignored by default, so you have to pass the file explicitly to enable them.',
        location: 'hooks in ~/.junie/config.json or a file passed with --config-location; installed extension: hooks/hooks.json',
        support: 'full',
        sourceUrl: 'https://www.jetbrains.com/help/junie/junie-cli-hooks.html',
      },
      {
        provider: 'antigravity',
        implementation: 'Configure shell commands for lifecycle events such as PreToolUse, PostToolUse, and Stop. Commands receive event context as JSON on stdin.',
        location: '.agents/hooks.json; global: ~/.gemini/config/hooks.json; plugin: hooks.json at the plugin root',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/hooks',
      },
    ],
    category: 'control-approval',
  },
  {
    id: 'runtime-sandbox',
    name: 'Runtime Sandbox',
    description: 'Execution boundaries that constrain what agent actions can do.',
    whatItIs: 'Sandbox and approval policies that restrict filesystem, network, and command capabilities at runtime. This is execution environment context, not just prompt wording.',
    useWhen: [
      'Agent runs can touch sensitive code or systems',
      'You need explicit constraints on network, shell, or write access',
      'You want deterministic approval boundaries before side effects',
    ],
    prevents: 'Accidental high-blast-radius execution',
    combineWith: ['Permissions & Guardrails', 'Lifecycle Hooks'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'Copilot CLI provides a local session sandbox managed with /sandbox. You can grant extra paths in ~/.copilot/settings.json under sandbox.userPolicy.filesystem.readonlyPaths or sandbox.userPolicy.filesystem.readwritePaths, and when the sandbox is enabled, command hooks follow the same sandbox policy rules as agent shell commands. Copilot in the cloud can run in a cloud sandbox, a GitHub Actions runner, or a remote custom environment, with the cloud agent firewall controlling internet access.',
        location: 'Copilot CLI /sandbox; sandbox.userPolicy in ~/.copilot/settings.json; cloud sandbox or Actions environment for cloud sessions',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/about-cloud-and-local-sandboxes',
      },
      {
        provider: 'claude',
        implementation: 'Sandboxing and command allow/deny controls',
        location: '.claude/settings.json, .claude/settings.local.json, ~/.claude/settings.json',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/settings',
      },
      {
        provider: 'cursor',
        implementation: 'Run modes with sandboxing, plus allow/deny permissions',
        location: 'Settings > Agents > Approvals & Execution, permissions.json, sandbox.json',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/agent/security/run-modes',
      },
      {
        provider: 'codex',
        implementation: 'Sandbox modes plus approval policies',
        location: '~/.codex/config.toml, .codex/config.toml, requirements.toml',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/codex/config-file/config-reference',
      },
      {
        provider: 'gemini',
        implementation: 'The tools.sandbox setting is evaluated before .env files are loaded.',
        location: 'tools.sandbox in settings.json',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/reference/configuration.md',
      },
      {
        provider: 'opencode',
        implementation: "Rules can restrict shell commands and access to external directories, but shell commands run with the host user's filesystem, process, and network authority.",
        location: 'shell and external_directory rules in permissions in opencode.json(c)',
        support: 'partial',
        sourceUrl: 'https://opencode.ai/docs/permissions/',
      },
      {
        provider: 'junie',
        implementation: 'In untrusted projects, Junie CLI starts user-scope local MCP servers from an isolated directory or Junie Home outside the project. This documents a working-directory boundary, not a general filesystem or network sandbox.',
        location: 'User-scope local servers in ~/.junie/mcp/mcp.json',
        support: 'partial',
        sourceUrl: 'https://www.jetbrains.com/help/junie/junie-cli-mcp-configuration.html',
      },
      {
        provider: 'antigravity',
        implementation: 'The CLI terminal sandbox isolates agent shell commands at the OS level. Where available, it is enabled automatically in auto mode and off by default in other modes.',
        location: 'enableTerminalSandbox in ~/.gemini/antigravity-cli/settings.json or --sandbox',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/agent-settings',
      },
    ],
    category: 'control-approval',
  },
  {
    id: 'distribution',
    name: 'Configuration Distribution',
    description: 'How shared agent configuration is packaged, installed, and governed.',
    whatItIs: 'The packaging and dependency lifecycle around agent configuration: discovery, installation, versioning, provenance, policy, updates, audit, removal, and rollback. Portable standards define components and packages; provider marketplaces and package managers place them into the runtime-specific locations each agent understands.',
    useWhen: [
      'A skill and its MCP tools should travel as one reviewed package',
      'A team needs reproducible agent setup across repositories or harnesses',
      'You need version pins, policy, audit, updates, or safe removal',
    ],
    prevents: 'Configuration drift and unreviewed supply-chain changes caused by copying or installing agent assets ad hoc',
    combineWith: ['Skills / Workflows', 'Tool Integrations (MCP)', 'Lifecycle Hooks', 'Verification / Evals'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'Plugins and marketplaces with Agent Plugins support',
        location: 'copilot plugin ..., /plugin',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing',
      },
      {
        provider: 'claude',
        implementation: 'Plugins and marketplaces with user, project, and local installation scopes',
        location: '/plugin, enabledPlugins in Claude settings',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/discover-plugins',
      },
      {
        provider: 'cursor',
        implementation: 'Agent Plugins and Cursor Plugins installed from marketplaces',
        location: 'Customize -> Plugins',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/plugins',
      },
      {
        provider: 'codex',
        implementation: 'Plugins and repo or personal marketplace sources shared with ChatGPT',
        location: 'codex plugin marketplace ..., .agents/plugins/marketplace.json',
        support: 'full',
        sourceUrl: 'https://developers.openai.com/plugins/build/plugins',
      },
      {
        provider: 'gemini',
        implementation: 'Installable extensions bundle prompts, MCP servers, custom commands, themes, hooks, subagents, and skills.',
        location: 'gemini extensions install (GitHub repository or local path)',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/extensions/index.md',
      },
      {
        provider: 'opencode',
        implementation: 'Configure npm or Git packages and local plugin directories. Exact package versions and full Git commit hashes pin a revision.',
        location: 'plugins in opencode.json(c)',
        support: 'full',
        sourceUrl: 'https://opencode.ai/docs/plugins/',
      },
      {
        provider: 'junie',
        implementation: 'Junie CLI extensions bundle skills, MCP servers, subagents, slash commands, guidelines, and hooks. Install them from marketplaces at project or user scope.',
        location: '/extensions; .junie/extensions.json or ~/.junie/extensions/extensions.json',
        support: 'full',
        sourceUrl: 'https://www.jetbrains.com/help/junie/junie-cli-extensions.html',
      },
      {
        provider: 'antigravity',
        implementation: 'Versioned plugins can bundle skills, MCP servers, agents, rules, and hooks. Validate locally with agy plugin validate and distribute through a GitHub repository or the Antigravity Marketplace.',
        location: 'plugin.json or .antigravity-plugin/plugin.json in the plugin directory',
        support: 'full',
        sourceUrl: 'https://antigravity.google/docs/build-plugins',
      },
    ],
    category: 'distribution',
  },
  {
    id: 'verification',
    name: 'Verification / Evals',
    description: 'Checks that validate AI outputs before shipping.',
    whatItIs: 'Checks that validate outputs: tests, lint, typecheck, static analysis, golden answers, human review. Reduces "confidence debt."',
    useWhen: [
      'The cost of being wrong is high',
      'You\'re generating code or operational advice',
      'You want to catch errors before they ship',
    ],
    prevents: 'Plausible-but-wrong output shipping to production',
    combineWith: ['Agent Mode', 'Tool Integrations'],
    implementations: [
      {
        provider: 'copilot',
        implementation: 'An agentStop command hook can return decision: "block" when the main agent finishes a turn to force another turn.',
        location: '.github/hooks/*.json (personal CLI default on macOS and Linux: ~/.copilot/hooks/*.json)',
        support: 'full',
        sourceUrl: 'https://docs.github.com/en/copilot/reference/hooks-reference',
      },
      {
        provider: 'claude',
        implementation: 'Run tests/lint via Bash tool with hooks',
        location: 'Bash tool + hooks',
        support: 'full',
        sourceUrl: 'https://code.claude.com/docs/en/hooks',
      },
      {
        provider: 'cursor',
        implementation: 'A stop hook can return followup_message when the agent finishes to send it another message and keep it working.',
        location: '.cursor/hooks.json',
        support: 'full',
        sourceUrl: 'https://cursor.com/docs/hooks',
      },
      {
        provider: 'codex',
        implementation: 'A Stop hook can tell Codex to continue the turn.',
        location: '.codex/hooks.json (trusted project); user default on macOS and Linux: ~/.codex/hooks.json; or inline under [hooks] in config.toml',
        support: 'full',
        sourceUrl: 'https://learn.chatgpt.com/docs/hooks',
      },
      {
        provider: 'gemini',
        implementation: 'An AfterAgent command hook can check the final response and trigger a retry if required content is missing.',
        location: 'hooks.AfterAgent in .gemini/settings.json',
        support: 'full',
        sourceUrl: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/hooks/writing-hooks.md',
      },
      {
        provider: 'opencode',
        implementation: 'A server plugin can inspect tool results and failures with an execute.after tool hook and prompt the session again with ctx.session.prompt. No dedicated end-of-turn hook is documented.',
        location: 'Server plugin: ctx.tool.hook("execute.after") and ctx.session.prompt',
        support: 'partial',
        sourceUrl: 'https://opencode.ai/docs/build/plugins/server',
      },
      {
        provider: 'junie',
        implementation: 'An Early Access Stop hook can run checks and block submission. It does not run for chat-type tasks, and the hooks guide does not describe a dedicated eval runner.',
        location: 'hooks.Stop in ~/.junie/config.json or a file passed with --config-location',
        support: 'partial',
        sourceUrl: 'https://www.jetbrains.com/help/junie/junie-cli-hooks.html',
      },
      {
        provider: 'antigravity',
        implementation: 'PostToolUse command hooks can run linters and capture diagnostics. The hooks guide does not document a dedicated eval runner.',
        location: 'PostToolUse in .agents/hooks.json or ~/.gemini/config/hooks.json',
        support: 'partial',
        sourceUrl: 'https://antigravity.google/docs/hooks',
      },
    ],
    category: 'verification-observability',
  },
]

export const categories = [
  { id: 'all', name: 'All Primitives' },
  { id: 'instructions', name: 'Instructions' },
  { id: 'procedures', name: 'Procedures' },
  { id: 'tools-context', name: 'Tools & Context' },
  { id: 'delegation', name: 'Delegation' },
  { id: 'control-approval', name: 'Control & Approval' },
  { id: 'memory-state', name: 'Memory & State' },
  { id: 'distribution', name: 'Distribution' },
  { id: 'verification-observability', name: 'Verification & Observability' },
] as const

export type CategoryId = (typeof categories)[number]['id']

export interface ScopeModelEntry {
  id: string
  name: string
  tier: 'defaults' | 'project' | 'runtime'
  audience: string
  example: string
  location?: string
}

export const scopeModel: ScopeModelEntry[] = [
  { id: 'managed', name: 'Managed / organization', tier: 'defaults', audience: 'Everyone in an organization', example: 'Set centrally governed policy and shared defaults.', location: 'Organization policy or managed CLAUDE.md' },
  { id: 'user', name: 'User', tier: 'defaults', audience: 'You, across projects', example: 'Keep personal preferences out of shared repositories.', location: '~/.claude/CLAUDE.md' },
  { id: 'repository', name: 'Repository', tier: 'project', audience: 'Everyone in one repository', example: 'Share build commands, conventions, and safety boundaries.', location: 'AGENTS.md' },
  { id: 'local-repository', name: 'Local repository', tier: 'project', audience: 'You, in one checkout', example: 'Add workstation-specific settings without committing them.', location: 'CLAUDE.local.md' },
  { id: 'directory', name: 'Directory / path', tier: 'project', audience: 'Work under one path', example: 'Narrow instructions where languages, owners, or risks differ.', location: '.claude/rules/*.md' },
  { id: 'agent', name: 'Agent', tier: 'project', audience: 'One specialized agent', example: 'Give a delegated role its own tools and operating rules.', location: '.github/agents/*.agent.md' },
  { id: 'session', name: 'Session', tier: 'runtime', audience: 'One conversation', example: 'Choose a temporary mode or preserve live context.' },
  { id: 'turn', name: 'Turn', tier: 'runtime', audience: 'One request', example: 'State a constraint that only applies to the current prompt.' },
  { id: 'tool-invocation', name: 'Tool invocation', tier: 'runtime', audience: 'One action', example: 'Apply a hook check or approval gate immediately before execution.' },
]
