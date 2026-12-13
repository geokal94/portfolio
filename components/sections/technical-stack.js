import { Box, Stack, Wrap, WrapItem } from '@chakra-ui/react'
import MonoCard from '../mono-card'

const GROUPS = [
  { label: 'backend', tech: ['Python', 'Django', 'DRF', 'FastAPI'] },
  { label: 'data', tech: ['PostgreSQL', 'Redis'] },
  { label: 'infrastructure', tech: ['AWS', 'Docker', 'Terraform'] },
  { label: 'frontend', tech: ['TypeScript', 'React.js', 'Vue.js'] }
]

const TechnicalStack = () => (
  <MonoCard label="stack" id="stack" scrollMarginTop="80px">
    <Stack spacing={4}>
      {GROUPS.map(({ label, tech }) => (
        <Box
          key={label}
          display="grid"
          gridTemplateColumns={{ base: 'minmax(0, 1fr)', md: '140px minmax(0, 1fr)' }}
          alignItems="baseline"
          gap={{ base: 1, md: 3 }}
        >
          <Box color="muted" fontSize="xs">{label}</Box>
          <Wrap spacing={2} minW={0}>
            {tech.map(name => (
              <WrapItem key={name}>
                <Box
                  px={2}
                  py={0.5}
                  borderRadius="sm"
                  borderWidth="1px"
                  borderColor="border"
                  fontSize="xs"
                  color="muted"
                >
                  {name}
                </Box>
              </WrapItem>
            ))}
          </Wrap>
        </Box>
      ))}
    </Stack>
  </MonoCard>
)

export default TechnicalStack
