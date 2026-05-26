import { Container, Group, Text } from '@mantine/core'
import {Link} from "@tanstack/react-router";

export default function Footer() {
  return (
    <Container size="lg" py="md">
      <Group justify="space-between">
        <div></div>
        <Text component={Link} to="https://github.com/milkyicedtea/mantastack" size="xs" c="dimmed">Open source &middot; MIT License</Text>
      </Group>
    </Container>
  )
}
