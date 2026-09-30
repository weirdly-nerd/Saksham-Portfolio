export interface ProcessStep {
  number: string;
  title: string;
  shortDesc: string;
  details: string;
  iconName: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    shortDesc: 'Understand the idea, footage and objective.',
    details: 'We review raw clips, your idea, target viewer, and what the video needs to make them feel.',
    iconName: 'Compass'
  },
  {
    number: '02',
    title: 'PLAN',
    shortDesc: 'Develop the editing direction, pacing and visual style.',
    details: 'Selecting audio tracks, defining the hook within the first two seconds, setting the rhythm curve, and mapping out the structural timeline.',
    iconName: 'Film'
  },
  {
    number: '03',
    title: 'EDIT',
    shortDesc: 'Build the story through cuts, transitions, sound and visuals.',
    details: 'Cutting the story arc, locking micro-cuts, placing speed ramps, keeping motion continuous.',
    iconName: 'Scissors'
  },
  {
    number: '04',
    title: 'REFINE',
    shortDesc: 'Color grade, sound design and polish.',
    details: 'Applying rich golden-hour cinematic grades, dialing in ambient soundscapes, layering tactile sound effects, and balancing audio frequencies.',
    iconName: 'Sliders'
  },
  {
    number: '05',
    title: 'DELIVER',
    shortDesc: 'Final export optimized for the required platform.',
    details: 'Color-calibrated export tailored for Instagram compression, 4K master archives, and quick final revisions to ensure total satisfaction.',
    iconName: 'Send'
  }
];
