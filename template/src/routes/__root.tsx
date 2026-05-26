import { createRootRoute, Outlet } from '@tanstack/react-router'
import {MantineProvider, createTheme, AppShell} from '@mantine/core'
import { QueryClientProvider } from '@tanstack/react-query'
import { useColorScheme } from '@mantine/hooks'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { getQueryClient } from '@/lib/query-client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

import '@/styles.css'
import '@mantine/core/styles.css'

const theme = createTheme({
  fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  primaryColor: 'blue',
})

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  const colorScheme = useColorScheme()
  const queryClient = getQueryClient()

  return (
    <MantineProvider theme={theme} defaultColorScheme={colorScheme}>
      <QueryClientProvider client={queryClient}>
        <AppShell header={{ height: 60 }}>
          <AppShell.Header>
            <Header />
          </AppShell.Header>

          <AppShell.Main>
            <Outlet />
            <TanStackDevtools
              config={{ position: 'bottom-left' }}
              plugins={[
                {
                  name: 'TanStack Router',
                  render: <TanStackRouterDevtoolsPanel />,
                },
              ]}
            />
          </AppShell.Main>

          <AppShell.Footer>
            <Footer />
          </AppShell.Footer>
        </AppShell>
      </QueryClientProvider>
    </MantineProvider>
  )
}
