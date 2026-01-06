import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/_appshell/directory/_header/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_appshell/directory/_header/"!</div>
}
