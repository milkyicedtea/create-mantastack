import { createFileRoute } from '@tanstack/react-router'
import {ActionIcon, Badge, Card, Code, Container, CopyButton, Grid, Tabs, Text, Title, Tooltip} from '@mantine/core'
import {useState} from "react";
import {IconCheck, IconCopy} from "@tabler/icons-react";

export const Route = createFileRoute('/')({ component: HomePage })

const features = [
  { title: 'Type-safe routing', desc: 'File-based routing with TanStack Router. Every link is checked at build time.' },
  { title: 'Mantine + Tailwind', desc: 'Component library and utility CSS working together. The best of both worlds.' },
  { title: 'Vite + TypeScript', desc: 'Fast HMR, strict types, path aliases. The DX you expect from day one.' },
  { title: 'Query & Forms ready', desc: 'TanStack Query and TanStack Form already wired up and ready to use.' },
]

const packageManagers = {
  bun: "bun create mantastack@latest",
  npm: "npm create mantastack@latest",
  pnpm: "pnpm create mantastack@latest",
  yarn: "yarn create mantastack@latest",
}

function HomePage() {
  const [manager, setManager] = useState<keyof typeof packageManagers>("bun")

  const command = packageManagers[manager]

  return (
    <Container size="lg" py="md">
      <div className="flex flex-col pb-4 pt-2 gap-4 items-center">
        <Badge color="blue" variant="light" size="lg">
          Mantastack
        </Badge>
        <Title
          order={1}
          className="mb-3 text-center text-[clamp(2.5rem,6vw,4rem)] font-extrabold leading-[1.1] tracking-tight"
        >
          Ship React apps
          <br />
          <span className="bg-linear-to-br from-blue-600 to-blue-400 bg-clip-text text-transparent">
            without the setup.
          </span>
        </Title>
        <Text c="dimmed" size="lg" className="mb-10 max-w-xl">
          Mantine, Tailwind, TanStack Router, Query, Form — scaffolded and
          wired together in one command. Start building features, not config.
        </Text>

        <Card
          p="0"
          withBorder
          radius="lg"
          shadow="md"
          className="max-w-md w-full border-translate"
        >
          <div className="bg-[#1a1b1e]">
            <div className="flex items-center gap-1.5 px-3.5 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />

              <span
                className="flex-1 text-center text-[0.7rem] text-[#868e96]"
                style={{ marginRight: 42 }}
              >
                terminal
              </span>
            </div>

            <Tabs
              value={manager}
              onChange={function (value): void {
                if (value) {
                  setManager(value as keyof typeof packageManagers);
                }
              }}
              variant="outline"
            >
              <Tabs.List>
                <Tabs.Tab value="bun">bun</Tabs.Tab>
                <Tabs.Tab value="npm">npm</Tabs.Tab>
                <Tabs.Tab value="pnpm">pnpm</Tabs.Tab>
                <Tabs.Tab value="yarn">yarn</Tabs.Tab>
              </Tabs.List>
            </Tabs>
          </div>

          <div className="flex items-center justify-between bg-[#1a1b1e] px-4 py-3.5 font-mono text-[0.85rem] text-[#c1c2c5]">
            <div>
              <span className="mr-2 text-blue-400">$</span>
              {command}
            </div>

            <CopyButton value={command} timeout={2000}>
              {({ copied, copy }) => {
                return (
                  <Tooltip
                    label={copied ? "Copied" : "Copy"}
                    withArrow
                    position="right"
                  >
                    <ActionIcon
                      size="sm"
                      variant="subtle"
                      color={copied ? "teal" : "gray"}
                      onClick={copy}
                    >
                      {copied ? (
                        <IconCheck size={14} />
                      ) : (
                        <IconCopy size={14} />
                      )}
                    </ActionIcon>
                  </Tooltip>
                )
              }}
            </CopyButton>
          </div>
        </Card>


        <Grid mt="lg" className="max-w-3xl">
          {features.map((f) => (
            <Grid.Col key={f.title} span={{ base: 12, sm: 6 }}>
              <Card shadow="sm" padding="lg" radius="md" withBorder className="border-translate">
                <Text fw={600} size="sm" mb={4}>{f.title}</Text>
                <Text c="dimmed" size="xs" className="leading-relaxed">{f.desc}</Text>
              </Card>
            </Grid.Col>
          ))}
        </Grid>


        <Text size="sm" pt="xl" c="dimmed">
          Start by editing <Code>src/routes/index.tsx</Code> — everything else is already wired up.
        </Text>
      </div>
    </Container>
  )
}
