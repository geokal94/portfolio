import { Stack } from '@chakra-ui/react'
import MonoCard from '../mono-card'
import TimelineEntry from '../timeline-entry'

const Experience = () => (
  <MonoCard label="experience" id="experience">
    <Stack spacing={0}>
      <TimelineEntry
        years="2026 → now"
        role="Software Engineer"
        company="Wayflyer"
        sub="Aug 2026 – Present · Athens · Remote"
      />
      <TimelineEntry
        years="2020 – 26"
        role="Full Stack Engineer"
        company="Pitcher AG"
        sub="Athens · Remote · Frontend (Oct 2020 – May 2022) → Backend (May 2022 – Oct 2024) → Full Stack (Oct 2024 – Jul 2026)"
      />
      <TimelineEntry
        years="2020"
        role="Software Engineer"
        company="7Layers"
        sub="Athens"
      />
      <TimelineEntry
        years="2019 – 20"
        role="Full Stack Engineer"
        company="iNTERAD"
        sub="Athens, Greece"
      />
      <TimelineEntry
        last
        years="2018 – 19"
        role="Software Engineer (intern)"
        company="Travelsoft"
        sub="Athens, Greece"
      />
    </Stack>
  </MonoCard>
)

export default Experience
