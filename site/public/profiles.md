# Provider Profiles

Per-provider view of every primitive tracked on agentconfig.org: support level, implementation,
file location, and a citation to the provider's own documentation where one exists. Generated
directly from the same typed model that powers the homepage comparison table, so the two views
can never drift apart.

## GitHub Copilot

Coverage: 13 primitives tracked — 12 full, 1 partial, 0 DIY/manual. 13 of 13 cited to provider documentation.

### Instructions

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Persistent Instructions | full | AGENTS.md or repository instructions file | `AGENTS.md or .github/copilot-instructions.md` | [Provider documentation](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) |
| User Scope Instructions | full | User-level Copilot CLI instruction files | `$HOME/.copilot/copilot-instructions.md, $HOME/.copilot/instructions/**/*.instructions.md` | [Provider documentation](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-custom-instructions) |
| Directory / Path Scope Instructions | full | Nested AGENTS.md or applyTo instruction files | `subdir/AGENTS.md, .github/instructions/**/*.instructions.md` | [Provider documentation](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) |

### Procedures

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Skills / Workflows | full | Skill modules in skills directory | `.github/skills/<name>/SKILL.md (also .claude/skills, .agents/skills; personal: ~/.copilot/skills, ~/.agents/skills)` | [Provider documentation](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills) |
| Slash Commands | partial | Prompt files are in public preview and available only in VS Code, Visual Studio, and JetBrains IDEs. In VS Code, invoke them with / in Copilot Chat. | `.github/prompts/*.prompt.md` | [Provider documentation](https://docs.github.com/en/copilot/tutorials/customization-library/prompt-files/your-first-prompt-file) |

### Tools & Context

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Tool Integrations (MCP) | full | MCP servers and tool calling | `.vscode/mcp.json, VS Code settings.json (also Visual Studio, JetBrains IDEs, Xcode, Eclipse)` | [Provider documentation](https://docs.github.com/en/copilot/how-tos/provide-context/use-mcp-in-your-ide/extend-copilot-chat-with-mcp) |

### Delegation

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Agent Mode | full | Agent mode in Copilot Chat | `agent mode in your IDE` | [Provider documentation](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent) |
| Custom Agents | full | Agent definition files | `.github/agents/*.agent.md` | [Provider documentation](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/create-custom-agents-in-your-ide) |

### Control & Approval

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Permissions & Guardrails | full | Before each tool runs, a preToolUse hook in .github/hooks/*.json (or ~/.copilot/hooks/*.json by default in Copilot CLI on macOS and Linux) can return a permissionDecision of "allow", "deny", or "ask", with permissionDecisionReason required for "deny" and "ask" treated as "deny" in cloud agent. Command preToolUse hooks fail closed on errors and fail open on timeouts, falling back to the normal permission flow. In Copilot CLI, permissionRequest can allow or deny before that flow runs, and organization settings still control cloud agent internet access. | `.github/hooks/*.json (preToolUse, permissionRequest); Settings > Copilot > Internet access for cloud agent` | [Provider documentation](https://docs.github.com/en/copilot/reference/hooks-reference) |
| Lifecycle Hooks | full | Lifecycle hooks for Copilot CLI and cloud agent | `.github/hooks/*.json, ~/.copilot/hooks/*.json` | [Provider documentation](https://docs.github.com/en/copilot/reference/hooks-reference) |
| Runtime Sandbox | full | Copilot CLI provides a local session sandbox managed with /sandbox. You can grant extra paths in ~/.copilot/settings.json under sandbox.userPolicy.filesystem.readonlyPaths or sandbox.userPolicy.filesystem.readwritePaths, and when the sandbox is enabled, command hooks follow the same sandbox policy rules as agent shell commands. Copilot in the cloud can run in a cloud sandbox, a GitHub Actions runner, or a remote custom environment, with the cloud agent firewall controlling internet access. | `Copilot CLI /sandbox; sandbox.userPolicy in ~/.copilot/settings.json; cloud sandbox or Actions environment for cloud sessions` | [Provider documentation](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/about-cloud-and-local-sandboxes) |

### Distribution

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Configuration Distribution | full | Plugins and marketplaces with Agent Plugins support | `copilot plugin ..., /plugin` | [Provider documentation](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing) |

### Verification & Observability

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Verification / Evals | full | An agentStop command hook can return decision: "block" when the main agent finishes a turn to force another turn. | `.github/hooks/*.json (personal CLI default on macOS and Linux: ~/.copilot/hooks/*.json)` | [Provider documentation](https://docs.github.com/en/copilot/reference/hooks-reference) |

## Claude Code

Coverage: 13 primitives tracked — 13 full, 0 partial, 0 DIY/manual. 13 of 13 cited to provider documentation.

### Instructions

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Persistent Instructions | full | Project memory file with @imports | `./CLAUDE.md, ./.claude/CLAUDE.md` | [Provider documentation](https://code.claude.com/docs/en/memory) |
| User Scope Instructions | full | User-level memory and config | `~/.claude/CLAUDE.md` | [Provider documentation](https://code.claude.com/docs/en/memory) |
| Directory / Path Scope Instructions | full | Rule files with globs frontmatter | `.claude/rules/*.md` | [Provider documentation](https://code.claude.com/docs/en/memory) |

### Procedures

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Skills / Workflows | full | Skill modules in .claude directory | `.claude/skills/<name>/SKILL.md (also ~/.claude/skills/<name>/SKILL.md for personal skills)` | [Provider documentation](https://code.claude.com/docs/en/skills) |
| Slash Commands | full | Custom commands have been merged into skills and are invoked with /skill-name (the skill folder name becomes the command). Existing .claude/commands/ files keep working. | `.claude/skills/<name>/SKILL.md (legacy: .claude/commands/*.md)` | [Provider documentation](https://code.claude.com/docs/en/skills) |

### Tools & Context

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Tool Integrations (MCP) | full | MCP servers and tool calling | `.mcp.json or ~/.claude.json` | [Provider documentation](https://code.claude.com/docs/en/mcp) |

### Delegation

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Agent Mode | full | Agentic workflows in Claude Code | `Claude Code` | [Provider documentation](https://code.claude.com/docs/en/sub-agents) |
| Custom Agents | full | Custom subagents with roles and tool permissions | `.claude/agents/*.md, ~/.claude/agents/*.md` | [Provider documentation](https://code.claude.com/docs/en/sub-agents) |

### Control & Approval

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Permissions & Guardrails | full | Allow/deny lists with pattern matching and sandbox | `.claude/settings.json, .claude/settings.local.json, ~/.claude/settings.json` | [Provider documentation](https://code.claude.com/docs/en/settings) |
| Lifecycle Hooks | full | Lifecycle hooks configured in shared project settings | `.claude/settings.json, ~/.claude/settings.json, .claude/settings.local.json` | [Provider documentation](https://code.claude.com/docs/en/hooks) |
| Runtime Sandbox | full | Sandboxing and command allow/deny controls | `.claude/settings.json, .claude/settings.local.json, ~/.claude/settings.json` | [Provider documentation](https://code.claude.com/docs/en/settings) |

### Distribution

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Configuration Distribution | full | Plugins and marketplaces with user, project, and local installation scopes | `/plugin, enabledPlugins in Claude settings` | [Provider documentation](https://code.claude.com/docs/en/discover-plugins) |

### Verification & Observability

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Verification / Evals | full | Run tests/lint via Bash tool with hooks | `Bash tool + hooks` | [Provider documentation](https://code.claude.com/docs/en/hooks) |

## Cursor

Coverage: 13 primitives tracked — 13 full, 0 partial, 0 DIY/manual. 12 of 13 cited to provider documentation.

### Instructions

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Persistent Instructions | full | Project instructions file | `AGENTS.md` | [Provider documentation](https://cursor.com/docs/context/rules) |
| User Scope Instructions | full | User-level settings and preferences | `User Rules (global to your Cursor environment; not stored on the file system)` | [Provider documentation](https://cursor.com/docs/skills) |
| Directory / Path Scope Instructions | full | Rules with path patterns | `.cursor/rules/*.mdc` | [Provider documentation](https://cursor.com/docs/context/rules) |

### Procedures

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Skills / Workflows | full | Skill modules as portable, reusable packages | `.cursor/skills/<name>/SKILL.md (also discovers .agents/skills, .claude/skills, .codex/skills, and their ~/ personal equivalents)` | [Provider documentation](https://cursor.com/docs/skills) |
| Slash Commands | full | Slash commands are skills with disable-model-invocation: true. The built-in /migrate-to-skills skill converts existing user-level and workspace-level slash commands into skills, preserving explicit invocation. | `.cursor/skills/<name>/SKILL.md` | [Provider documentation](https://cursor.com/docs/skills) |

### Tools & Context

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Tool Integrations (MCP) | full | MCP servers with stdio, SSE, and Streamable HTTP transports | `.cursor/mcp.json, ~/.cursor/mcp.json` | [Provider documentation](https://cursor.com/docs/context/mcp) |

### Delegation

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Agent Mode | full | Cursor Agent mode for multi-step execution | `Agent (Chat) and Cloud Agents` | [Provider documentation](https://cursor.com/docs/agent/hooks) |
| Custom Agents | full | Subagents with model selection and context isolation | `.cursor/agents/*.md` | — |

### Control & Approval

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Permissions & Guardrails | full | Approvals, .cursorignore, LLM safety controls, and security hooks | `Settings > Agents > Approvals & Execution, .cursorignore, permissions.json, sandbox.json` | [Provider documentation](https://cursor.com/docs/agent/security/run-modes) |
| Lifecycle Hooks | full | Session, execution, and file operation hooks | `.cursor/hooks.json` | [Provider documentation](https://cursor.com/docs/agent/hooks) |
| Runtime Sandbox | full | Run modes with sandboxing, plus allow/deny permissions | `Settings > Agents > Approvals & Execution, permissions.json, sandbox.json` | [Provider documentation](https://cursor.com/docs/agent/security/run-modes) |

### Distribution

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Configuration Distribution | full | Agent Plugins and Cursor Plugins installed from marketplaces | `Customize -> Plugins` | [Provider documentation](https://cursor.com/docs/plugins) |

### Verification & Observability

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Verification / Evals | full | A stop hook can return followup_message when the agent finishes to send it another message and keep it working. | `.cursor/hooks.json` | [Provider documentation](https://cursor.com/docs/hooks) |

## OpenAI Codex

Coverage: 13 primitives tracked — 13 full, 0 partial, 0 DIY/manual. 13 of 13 cited to provider documentation.

### Instructions

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Persistent Instructions | full | Project AGENTS.md file with hierarchical loading | `AGENTS.md, AGENTS.override.md` | [Provider documentation](https://developers.openai.com/codex/agent-configuration/agents-md) |
| User Scope Instructions | full | User-level AGENTS.md with override precedence | `~/.codex/AGENTS.md, ~/.codex/AGENTS.override.md` | [Provider documentation](https://developers.openai.com/codex/agent-configuration/agents-md) |
| Directory / Path Scope Instructions | full | Nested AGENTS.md files with hierarchical merge | `subdir/AGENTS.md, subdir/AGENTS.override.md` | [Provider documentation](https://developers.openai.com/codex/agent-configuration/agents-md) |

### Procedures

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Skills / Workflows | full | Skill modules following agentskills.io specification | `.agents/skills/<name>/SKILL.md (repo scope, up to repo root); personal: ~/.agents/skills; admin: /etc/codex/skills` | [Provider documentation](https://developers.openai.com/codex/build-skills) |
| Slash Commands | full | Write reusable procedures as Agent Skills in .agents/skills/<name>/SKILL.md (or ~/.agents/skills for personal skills) and invoke them with $<name>, or let Codex pick them up from the skill description. For quick reuse, the TUI can also save up to ten prompts or slash commands under tui.presets.<digit>.input in ~/.codex/config.toml, which you can view with /presets. | `.agents/skills/<name>/SKILL.md (invoke with $<name>); tui.presets in ~/.codex/config.toml` | [Provider documentation](https://developers.openai.com/codex/skills) |

### Tools & Context

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Tool Integrations (MCP) | full | MCP servers with stdio and Streamable HTTP transports | `~/.codex/config.toml, .codex/config.toml` | [Provider documentation](https://developers.openai.com/codex/extend/mcp) |

### Delegation

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Agent Mode | full | Agentic coding with multi-step execution | `Codex CLI` | [Provider documentation](https://developers.openai.com/codex/cli) |
| Custom Agents | full | Subagent definitions with model selection and delegation | `.codex/agents/*.toml, ~/.codex/agents/*.toml` | [Provider documentation](https://developers.openai.com/codex/agent-configuration/subagents) |

### Control & Approval

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Permissions & Guardrails | full | Sandbox modes, approval policies, and admin-enforced requirements | `~/.codex/config.toml, .codex/config.toml, requirements.toml` | [Provider documentation](https://developers.openai.com/codex/config-file/config-reference) |
| Lifecycle Hooks | full | Lifecycle hooks (session, subagent, prompt, tool, compaction events) via hooks.json or config.toml | `~/.codex/hooks.json, .codex/hooks.json, ~/.codex/config.toml, .codex/config.toml` | [Provider documentation](https://developers.openai.com/codex/hooks) |
| Runtime Sandbox | full | Sandbox modes plus approval policies | `~/.codex/config.toml, .codex/config.toml, requirements.toml` | [Provider documentation](https://developers.openai.com/codex/config-file/config-reference) |

### Distribution

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Configuration Distribution | full | Plugins and repo or personal marketplace sources shared with ChatGPT | `codex plugin marketplace ..., .agents/plugins/marketplace.json` | [Provider documentation](https://developers.openai.com/plugins/build/plugins) |

### Verification & Observability

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Verification / Evals | full | A Stop hook can tell Codex to continue the turn. | `.codex/hooks.json (trusted project); user default on macOS and Linux: ~/.codex/hooks.json; or inline under [hooks] in config.toml` | [Provider documentation](https://learn.chatgpt.com/docs/hooks) |

## Gemini CLI

Coverage: 13 primitives tracked — 12 full, 1 partial, 0 DIY/manual. 13 of 13 cited to provider documentation.

### Instructions

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Persistent Instructions | full | GEMINI.md is the default context file. Add AGENTS.md to context.fileName to read shared instructions. | `GEMINI.md; context.fileName in .gemini/settings.json` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md) |
| User Scope Instructions | full | User context supplies default instructions across projects and is loaded before workspace context. | `~/.gemini/GEMINI.md` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md) |
| Directory / Path Scope Instructions | full | When a tool accesses a file or directory, the CLI scans its directory and ancestors up to a trusted root for context files. | `subdir/GEMINI.md` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md) |

### Procedures

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Skills / Workflows | full | On-demand Agent Skills. Workspace skills take precedence over user skills, and within either tier the .agents alias wins for matching names. | `.gemini/skills, .agents/skills; user: ~/.gemini/skills, ~/.agents/skills` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md) |
| Slash Commands | full | TOML custom commands save reusable prompts. Project commands override user commands with the same name. | `.gemini/commands/*.toml, ~/.gemini/commands/*.toml` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/custom-commands.md) |

### Tools & Context

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Tool Integrations (MCP) | full | Named mcpServers entries use command for stdio, url for SSE, or httpUrl for Streamable HTTP. | `.gemini/settings.json, ~/.gemini/settings.json` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/reference/configuration.md) |

### Delegation

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Agent Mode | partial | The main agent can delegate matching tasks to specialized subagents exposed as tools. | `Gemini CLI session` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/core/subagents.md) |
| Custom Agents | full | Custom subagents use Markdown with YAML frontmatter to set their role, model, and tool access. | `.gemini/agents/*.md, ~/.gemini/agents/*.md` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/core/subagents.md) |

### Control & Approval

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Permissions & Guardrails | full | general.defaultApprovalMode sets the tool approval mode (default, auto_edit, or plan). From there, tools.core restricts built-in tools to an allowlist, tools.allowed lets named tools skip confirmation, tools.confirmationRequired always asks before running named tools, and tools.exclude hides named tools from discovery. Use policyPaths to load policy files, and a BeforeTool command hook can still deny a tool call with a reason. | `general.defaultApprovalMode and tools.* in .gemini/settings.json; policyPaths; hooks` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/reference/configuration.md) |
| Lifecycle Hooks | full | Command hooks run on events such as SessionStart, BeforeTool, and AfterAgent. | `hooks in .gemini/settings.json` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/hooks/writing-hooks.md) |
| Runtime Sandbox | full | The tools.sandbox setting is evaluated before .env files are loaded. | `tools.sandbox in settings.json` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/reference/configuration.md) |

### Distribution

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Configuration Distribution | full | Installable extensions bundle prompts, MCP servers, custom commands, themes, hooks, subagents, and skills. | `gemini extensions install (GitHub repository or local path)` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/extensions/index.md) |

### Verification & Observability

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Verification / Evals | full | An AfterAgent command hook can check the final response and trigger a retry if required content is missing. | `hooks.AfterAgent in .gemini/settings.json` | [Provider documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/hooks/writing-hooks.md) |

## OpenCode

Coverage: 13 primitives tracked — 11 full, 2 partial, 0 DIY/manual. 13 of 13 cited to provider documentation.

### Instructions

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Persistent Instructions | full | AGENTS.md supplies persistent project guidance. Configured instruction files load after discovered AGENTS.md files. | `AGENTS.md; instructions in opencode.json(c)` | [Provider documentation](https://opencode.ai/docs/instructions/) |
| User Scope Instructions | full | Global AGENTS.md supplies guidance across projects and loads before project AGENTS.md files. | `~/.config/opencode/AGENTS.md` | [Provider documentation](https://opencode.ai/docs/instructions/) |
| Directory / Path Scope Instructions | full | Reading a file or listing a directory below the workspace discovers nested AGENTS.md files between that target and the workspace. | `subdir/AGENTS.md` | [Provider documentation](https://opencode.ai/docs/instructions/) |

### Procedures

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Skills / Workflows | full | Reusable skills discovered from Markdown. The skill tool loads the body by ID when needed. | `.opencode/skills/<id>/SKILL.md; user: ~/.config/opencode/skills/<id>/SKILL.md` | [Provider documentation](https://opencode.ai/docs/skills/) |
| Slash Commands | full | Markdown prompt templates become reusable slash commands. Commands can also be defined in JSON or JSONC. | `.opencode/commands/<name>.md, ~/.config/opencode/commands/<name>.md; commands in opencode.json(c)` | [Provider documentation](https://opencode.ai/docs/commands/) |

### Tools & Context

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Tool Integrations (MCP) | full | Named mcp.servers entries configure local stdio or remote Streamable HTTP servers. Remote servers use OAuth by default. | `mcp.servers in opencode.json(c)` | [Provider documentation](https://opencode.ai/docs/mcp-servers/) |

### Delegation

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Agent Mode | full | Build is the default coding agent. Set default_agent to choose a different primary agent for sessions without a selection. | `default_agent in opencode.json(c)` | [Provider documentation](https://opencode.ai/docs/agents/) |
| Custom Agents | full | Markdown agents define a system prompt in the body and can set a mode, model, and permissions in frontmatter. | `.opencode/agents/<name>.md, ~/.config/opencode/agents/<name>.md; agents in opencode.json(c)` | [Provider documentation](https://opencode.ai/docs/agents/) |

### Control & Approval

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Permissions & Guardrails | full | Ordered rules allow, deny, or ask for approval based on the action and resource. The last matching rule wins. | `permissions in opencode.json(c)` | [Provider documentation](https://opencode.ai/docs/permissions/) |
| Lifecycle Hooks | full | OpenCode plugins can provide lifecycle hooks. | `.opencode/plugins/, ~/.config/opencode/plugins/; plugins in opencode.json(c)` | [Provider documentation](https://opencode.ai/docs/plugins/) |
| Runtime Sandbox | partial | Rules can restrict shell commands and access to external directories, but shell commands run with the host user's filesystem, process, and network authority. | `shell and external_directory rules in permissions in opencode.json(c)` | [Provider documentation](https://opencode.ai/docs/permissions/) |

### Distribution

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Configuration Distribution | full | Configure npm or Git packages and local plugin directories. Exact package versions and full Git commit hashes pin a revision. | `plugins in opencode.json(c)` | [Provider documentation](https://opencode.ai/docs/plugins/) |

### Verification & Observability

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Verification / Evals | partial | A server plugin can inspect tool results and failures with an execute.after tool hook and prompt the session again with ctx.session.prompt. No dedicated end-of-turn hook is documented. | `Server plugin: ctx.tool.hook("execute.after") and ctx.session.prompt` | [Provider documentation](https://opencode.ai/docs/build/plugins/server) |

## JetBrains Junie

Coverage: 13 primitives tracked — 9 full, 3 partial, 1 DIY/manual. 13 of 13 cited to provider documentation.

### Instructions

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Persistent Instructions | full | Junie CLI checks .junie/AGENTS.md first, then root AGENTS.md together with .junie/playbook.md and .junie/rules/*.md if present, then the legacy guidelines locations. | `.junie/AGENTS.md or root AGENTS.md (legacy: .junie/guidelines.md or .junie/guidelines/)` | [Provider documentation](https://www.jetbrains.com/help/junie/guidelines-and-memory.html) |
| User Scope Instructions | full | Junie CLI applies global guidelines across projects. Project guidelines take precedence on conflicts, and identical global and project content is used only once. | `~/.junie/AGENTS.md` | [Provider documentation](https://www.jetbrains.com/help/junie/guidelines-and-memory.html) |
| Directory / Path Scope Instructions | diy | No dedicated directory- or path-scoped instructions are documented. Junie CLI combines .junie/rules/*.md with root AGENTS.md as project guidance, not as rules matched to individual paths. | `No documented path-scoped location` | [Provider documentation](https://www.jetbrains.com/help/junie/guidelines-and-memory.html) |

### Procedures

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Skills / Workflows | full | Junie CLI loads relevant skills on demand. You can also invoke an enabled skill with /<skill-name> or reference it with $<skill-name>. | `.junie/skills/<name>/SKILL.md; user: ~/.junie/skills/<name>/SKILL.md; also .agents/skills/ in trusted projects and ~/.agents/skills/` | [Provider documentation](https://www.jetbrains.com/help/junie/agent-skills.html) |
| Slash Commands | full | Markdown prompt files define reusable Junie CLI slash commands with optional YAML frontmatter and named arguments. | `.junie/commands/<name>.md; user: ~/.junie/commands/<name>.md` | [Provider documentation](https://www.jetbrains.com/help/junie/custom-slash-commands.html) |

### Tools & Context

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Tool Integrations (MCP) | full | Junie CLI and the standalone IDE plugin share the mcpServers JSON format. Use command for a local stdio server or url for a remote HTTP(S) server. | `.junie/mcp/mcp.json; user: ~/.junie/mcp/mcp.json` | [Provider documentation](https://www.jetbrains.com/help/junie/junie-cli-mcp-configuration.html) |

### Delegation

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Agent Mode | partial | Junie CLI can delegate matching tasks to subagents. To run a custom agent as the main agent for regular prompts, use --agent, which locks the session to Classic mode. | `Junie CLI --agent <name>` | [Provider documentation](https://www.jetbrains.com/help/junie/junie-cli-subagents.html) |
| Custom Agents | full | Junie CLI delegates matching tasks to Markdown subagents. The body defines the prompt, and optional YAML frontmatter can configure model and tool access. | `.junie/agents/*.md or .agents/*.md; user: ~/.junie/agents/*.md or ~/.agents/*.md` | [Provider documentation](https://www.jetbrains.com/help/junie/junie-cli-subagents.html) |

### Control & Approval

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Permissions & Guardrails | full | Use a root .aiignore file to restrict access to files and folders. The IDE plugin Action Allowlist lets you exempt sensitive actions from approval, though its MCP rule applies to all MCP tools rather than individual ones. | `.aiignore; IDE plugin Action Allowlist` | [Provider documentation](https://www.jetbrains.com/help/junie/action-allowlist.html) |
| Lifecycle Hooks | full | Early Access CLI hooks can run commands at lifecycle events. Project-local hooks are ignored by default, so you have to pass the file explicitly to enable them. | `hooks in ~/.junie/config.json or a file passed with --config-location; installed extension: hooks/hooks.json` | [Provider documentation](https://www.jetbrains.com/help/junie/junie-cli-hooks.html) |
| Runtime Sandbox | partial | In untrusted projects, Junie CLI starts user-scope local MCP servers from an isolated directory or Junie Home outside the project. This documents a working-directory boundary, not a general filesystem or network sandbox. | `User-scope local servers in ~/.junie/mcp/mcp.json` | [Provider documentation](https://www.jetbrains.com/help/junie/junie-cli-mcp-configuration.html) |

### Distribution

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Configuration Distribution | full | Junie CLI extensions bundle skills, MCP servers, subagents, slash commands, guidelines, and hooks. Install them from marketplaces at project or user scope. | `/extensions; .junie/extensions.json or ~/.junie/extensions/extensions.json` | [Provider documentation](https://www.jetbrains.com/help/junie/junie-cli-extensions.html) |

### Verification & Observability

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Verification / Evals | partial | An Early Access Stop hook can run checks and block submission. It does not run for chat-type tasks, and the hooks guide does not describe a dedicated eval runner. | `hooks.Stop in ~/.junie/config.json or a file passed with --config-location` | [Provider documentation](https://www.jetbrains.com/help/junie/junie-cli-hooks.html) |

## Google Antigravity

Coverage: 13 primitives tracked — 12 full, 1 partial, 0 DIY/manual. 13 of 13 cited to provider documentation.

### Instructions

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Persistent Instructions | full | Antigravity loads plain Markdown instructions without frontmatter from the workspace and its parents up to the repository root. Discovered rules are cumulative. | `AGENTS.md or GEMINI.md, directly in those directories or under their .agents/` | [Provider documentation](https://antigravity.google/docs/rules) |
| User Scope Instructions | full | Standalone global rule files are always active across projects. Modular global rules require YAML frontmatter. | `AGENTS.md or GEMINI.md in ~/.gemini/ or ~/.gemini/config/; modular rules: ~/.gemini/config/rules/*.md` | [Provider documentation](https://antigravity.google/docs/rules) |
| Directory / Path Scope Instructions | full | Use trigger: glob and a globs list in rule frontmatter for file-pattern activation. Editing files below the workspace does not discover rules from those subfolders. | `.agents/rules/*.md (legacy: .agent/rules/*.md)` | [Provider documentation](https://antigravity.google/docs/rules) |

### Procedures

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Skills / Workflows | full | Antigravity loads reusable SKILL.md instructions on demand. In the App, skills can also be invoked as /<skill-name>. | `.agents/skills/<name>/SKILL.md (legacy: .agent/skills/); global: ~/.gemini/config/skills/<name>/SKILL.md (IDE legacy: ~/.gemini/antigravity/skills/)` | [Provider documentation](https://antigravity.google/docs/skills) |
| Slash Commands | full | Reusable skills can be invoked as /<skill-name> in the App. The interactive CLI automatically turns defined skills into slash commands. | `.agents/skills/<name>/SKILL.md (legacy: .agent/skills/); global: ~/.gemini/config/skills/<name>/SKILL.md` | [Provider documentation](https://antigravity.google/docs/skills) |

### Tools & Context

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Tool Integrations (MCP) | full | Named mcpServers entries use command for local stdio or serverUrl (also url) for remote Streamable HTTP. | `.agents/mcp_config.json; global: ~/.gemini/config/mcp_config.json` | [Provider documentation](https://antigravity.google/docs/mcp) |

### Delegation

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Agent Mode | full | Antigravity CLI execution modes control how the agent edits files and runs commands. Plan mode analyzes the codebase and outlines a plan before edits. | `agentMode in ~/.gemini/antigravity-cli/settings.json; /config or --mode` | [Provider documentation](https://antigravity.google/docs/agent-settings) |
| Custom Agents | full | Define custom agents with specialized system instructions and tool permissions. Use /agents in the CLI to select an agent or monitor background subagents. | `.agents/agents/<name>/agent.md; global: ~/.gemini/config/agents/<name>/agent.md` | [Provider documentation](https://antigravity.google/docs/cli-commands-agents) |

### Control & Approval

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Permissions & Guardrails | full | In the App, allow, deny, and ask rules take precedence over the permission preset. In the CLI, toolPermission configures the baseline tool approval policy outside auto mode and supports strict and always-proceed overrides. | `App Permission Preset; toolPermission in ~/.gemini/antigravity-cli/settings.json` | [Provider documentation](https://antigravity.google/docs/agent-settings) |
| Lifecycle Hooks | full | Configure shell commands for lifecycle events such as PreToolUse, PostToolUse, and Stop. Commands receive event context as JSON on stdin. | `.agents/hooks.json; global: ~/.gemini/config/hooks.json; plugin: hooks.json at the plugin root` | [Provider documentation](https://antigravity.google/docs/hooks) |
| Runtime Sandbox | full | The CLI terminal sandbox isolates agent shell commands at the OS level. Where available, it is enabled automatically in auto mode and off by default in other modes. | `enableTerminalSandbox in ~/.gemini/antigravity-cli/settings.json or --sandbox` | [Provider documentation](https://antigravity.google/docs/agent-settings) |

### Distribution

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Configuration Distribution | full | Versioned plugins can bundle skills, MCP servers, agents, rules, and hooks. Validate locally with agy plugin validate and distribute through a GitHub repository or the Antigravity Marketplace. | `plugin.json or .antigravity-plugin/plugin.json in the plugin directory` | [Provider documentation](https://antigravity.google/docs/build-plugins) |

### Verification & Observability

| Primitive | Support | Implementation | Location | Source |
|-----------|---------|-----------------|----------|--------|
| Verification / Evals | partial | PostToolUse command hooks can run linters and capture diagnostics. The hooks guide does not document a dedicated eval runner. | `PostToolUse in .agents/hooks.json or ~/.gemini/config/hooks.json` | [Provider documentation](https://antigravity.google/docs/hooks) |

