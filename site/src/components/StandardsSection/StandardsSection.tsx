import type { VNode } from 'preact'
import { providers } from '@/data/providers'
import { standards, type StandardSupport } from '@/data/standards'

const supportLabels: Readonly<Record<StandardSupport, string>> = {
  native: 'Native',
  'via-setting': 'Via setting',
  'not-documented': 'Not documented',
}

export function StandardsSection(): VNode {
  return (
    <div
      role="region"
      aria-label="Standards support by provider"
      tabIndex={0}
      className="overflow-x-auto rounded-lg border border-border focus-visible:outline-2 focus-visible:outline-ring"
    >
      <table className="w-full min-w-[58rem] table-fixed text-left text-sm">
        <caption className="sr-only">Shared standards and provider support</caption>
        <thead className="bg-muted/40">
          <tr>
            <th scope="col" className="w-48 px-3 py-2">Standard</th>
            {providers.map(({ id, name }) => (
              <th key={id} scope="col" className="px-3 py-2">{name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {standards.map(({ name, url, description, implementations }) => (
            <tr key={name} className="border-t border-border align-top">
              <th scope="row" className="px-3 py-2 font-normal">
                <a href={url} className="font-semibold underline underline-offset-2">{name}</a>
                <p className="mt-1 text-xs text-muted-foreground">{description}</p>
              </th>
              {providers.map(({ id }) => {
                const { support, location } = implementations[id]

                return (
                  <td key={id} className="px-3 py-2">
                    {support === 'not-documented' ? (
                      <>
                        <span aria-hidden="true">&mdash;</span>
                        <span className="sr-only">{location || supportLabels[support]}</span>
                      </>
                    ) : (
                      <span className="font-medium">{supportLabels[support]}</span>
                    )}
                    {support !== 'not-documented' && location && (
                      <p className="mt-1 text-xs text-muted-foreground [overflow-wrap:anywhere]">{location}</p>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
