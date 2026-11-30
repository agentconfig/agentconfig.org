import { primitives, type Provider, type ProviderImplementation } from './primitives'

export type StandardSupport = 'native' | 'via-setting' | 'not-documented'

interface StandardImplementation {
  readonly support: StandardSupport
  readonly location: string
}

interface Standard {
  readonly name: string
  readonly url: string
  readonly description: string
  readonly implementations: Readonly<Record<Provider, StandardImplementation>>
}

const notDocumented: StandardImplementation = {
  support: 'not-documented',
  location: 'No documented location',
}

function native(location: string): StandardImplementation {
  return { support: 'native', location }
}

function instructionsSupport({ implementation, location }: ProviderImplementation): StandardImplementation {
  const files = location.match(/(?:root |(?:[\w.-]+\/)*)\bAGENTS\.md(?=$|[\s,;)])/g)
  if (files) {
    const directory = location.match(/\bunder their ([\w./-]+\/)/)?.[1]
    if (directory) files.push(`${directory}AGENTS.md`)
    return native(files.join(' or '))
  }

  if (implementation.includes('@imports')) {
    const file = location.match(/^(?:\.\/)?([^\s,;]+\.md)(?=$|[\s,;])/)?.[1]
    if (file) return { support: 'via-setting', location: `@AGENTS.md in ${file}` }
  }

  if (implementation.includes('AGENTS.md')) {
    const setting = location.match(/(?:^|;\s*)([\w.]+ in [^\s,;]+)/)?.[1]
    if (setting) return { support: 'via-setting', location: setting }
  }

  return notDocumented
}

function skillsSupport({ location }: ProviderImplementation): StandardImplementation {
  if (/(?:^|[\s,;(])\.agents\/skills(?=$|[\s,;)/])/.test(location)) return native('.agents/skills/')

  const path = location.match(/^[^\s,;]+\/(?:skills\/?|SKILL\.md)(?=$|[\s,;])/)?.[0]
  return path ? native(path) : notDocumented
}

function mcpSupport({ location }: ProviderImplementation): StandardImplementation {
  const files = location.match(/(?:~\/)?[\w./-]+\.(?:json(?:\(c\))?|toml)(?=$|[\s,;)])/g)
  const file = files?.find((path) => !path.startsWith('~/')) ?? files?.[0]
  return file ? native(file) : notDocumented
}

function implementationsFor(
  primitiveId: string,
  summarize: (entry: ProviderImplementation) => StandardImplementation,
): Standard['implementations'] {
  const primitive = primitives.find(({ id }) => id === primitiveId)
  if (!primitive) throw new Error(`Missing primitive for Shared Standards: ${primitiveId}`)

  function forProvider(provider: Provider): StandardImplementation {
    const entry = primitive?.implementations.find((item) => item.provider === provider)
    return entry ? summarize(entry) : notDocumented
  }

  return {
    copilot: forProvider('copilot'),
    claude: forProvider('claude'),
    cursor: forProvider('cursor'),
    codex: forProvider('codex'),
    gemini: forProvider('gemini'),
    opencode: forProvider('opencode'),
    junie: forProvider('junie'),
    antigravity: forProvider('antigravity'),
  }
}

export const standards: readonly Standard[] = [
  {
    name: 'AGENTS.md',
    url: 'https://agents.md/',
    description: 'A Markdown file for sharing project context and instructions with coding agents.',
    implementations: implementationsFor('persistent-instructions', instructionsSupport),
  },
  {
    name: 'Agent Skills',
    url: 'https://agentskills.io/specification',
    description: 'A format for packaging reusable instructions and optional resources around a SKILL.md file.',
    implementations: implementationsFor('skills', skillsSupport),
  },
  {
    name: 'Model Context Protocol',
    url: 'https://modelcontextprotocol.io/',
    description: 'A protocol for connecting AI applications to external tools and data.',
    implementations: implementationsFor('tool-integrations', mcpSupport),
  },
]
