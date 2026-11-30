export type Provider = 'copilot' | 'claude' | 'cursor' | 'codex'

export interface FileNode {
  /** Unique identifier for the node */
  id: string
  /** Display name */
  name: string
  /** Type of node */
  type: 'file' | 'folder'
  /** Child nodes (for folders) */
  children?: FileNode[]
  /** File details (for files with explanations) */
  details?: FileDetails
}

export interface FileDetails {
  /** Short label for the file type */
  label: string
  /** One-sentence description */
  description: string
  /** What content goes in this file */
  whatGoesHere: string[]
  /** When is it loaded/used */
  whenLoaded: string
  /** Position in load order */
  loadOrder: number
  /** Example content */
  example: string
}

import { copilotGlobalTree, copilotTree } from './fileTrees/copilot'
import { claudeGlobalTree, claudeTree } from './fileTrees/claude'
import { cursorGlobalTree, cursorTree } from './fileTrees/cursor'
import { codexGlobalTree, codexTree } from './fileTrees/codex'

export { copilotGlobalTree, copilotTree, claudeTree, claudeGlobalTree, cursorTree, cursorGlobalTree, codexTree, codexGlobalTree }

export const trees: Record<Provider, FileNode> = {
  copilot: copilotTree,
  claude: claudeTree,
  cursor: cursorTree,
  codex: codexTree,
}

export const globalTrees: Record<Provider, FileNode> = {
  copilot: copilotGlobalTree,
  claude: claudeGlobalTree,
  cursor: cursorGlobalTree,
  codex: codexGlobalTree,
}
