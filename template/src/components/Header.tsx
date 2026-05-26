import { Link } from '@tanstack/react-router'
import {ActionIcon, Group, Text, useMantineColorScheme} from '@mantine/core'
import {IconMoon, IconSun} from "@tabler/icons-react";

export default function Header() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme()
  const dark = colorScheme === 'dark'

  return (
    <>
      <div className="w-full h-full px-8 grid grid-cols-[1fr_1fr] items-center">
        <Group justify="flex-start">
          <Link to="/" className="flex items-center gap-2 no-underline">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-blue-400 text-[0.8rem] font-extrabold text-white">
              M
            </span>
            <Text fw={700} size="sm" style={{ letterSpacing: '-0.02em' }}>
              Mantastack
            </Text>
          </Link>
        </Group>

        <Group justify="flex-end">
          <ActionIcon
            variant="default"
            size="lg"
            onClick={toggleColorScheme}
            aria-label="Toggle theme"
          >
            {dark ? <IconSun size={16}/> : <IconMoon size={16}/>}
          </ActionIcon>
        </Group>
      </div>
    </>
  )
}
