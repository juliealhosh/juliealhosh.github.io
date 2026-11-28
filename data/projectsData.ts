interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
  type?: 'paper' | 'project'
  venue?: string
}

const projectsData: Project[] = [
  {
    title: 'Tractable Representations for Convergent Approximation of Distributional HJB Equations',
    description: `Continuous-time distributional reinforcement learning: representations of return distributions that make approximating distributional HJB equations tractable and convergent.`,
    imgSrc: '/static/images/projects/rldm.png',
    href: 'https://arxiv.org/abs/2503.05563',
    type: 'paper',
    venue: 'RLDM 2025',
  },
  {
    title: 'Topological mapping for traversability-aware long-range navigation in off-road terrain',
    description: `Topological maps for long-range, mapless robot navigation in off-road terrain that take traversability into account.`,
    imgSrc:
      '/static/images/projects/Topological_mapping_for_traversability-aware_long-range_navigation_in_off-road_terrain.png',
    href: 'https://arxiv.org/abs/2410.01925',
    type: 'paper',
    venue: 'ICRA 2025',
  },
  {
    title: 'MSc Thesis: Learning-based active sampling and modeling of aquatic environments',
    description: `Using reinforcement learning to choose where a robot samples in aquatic environments, so that data collection is more efficient and the resulting models more accurate.`,
    imgSrc: '/static/images/projects/boat.jpeg',
    href: 'https://escholarship.mcgill.ca/concern/theses/bc386r42m?locale=en',
    type: 'paper',
    venue: 'MSc Thesis, McGill University',
  },
  {
    title: 'This website',
    description: `The source code for this site, built with Next.js and Tailwind CSS.`,
    imgSrc: '/static/images/projects/personal_website.png',
    href: 'https://github.com/juliealhosh/juliealhosh.github.io',
    type: 'project',
  },
  {
    title: "Bird's Eye View (BEV)",
    description: `A computer vision project that builds a bird's eye view of a scene from an image sequence: detect vanishing points, compute a homography for each image, then stitch the results into a single overhead view.`,
    imgSrc: '/static/images/projects/BEV.png',
    href: '/static/BEV.pdf',
    type: 'project',
  },
  {
    title: 'Reproducing the Paper: Making Deep Q-learning Methods Robust to Time Discretization',
    description: `A reproduction of "Making Deep Q-learning Methods Robust to Time Discretization": implementations of Deep Advantage Updating (DAU) and DQN, compared across different time discretizations.`,
    imgSrc:
      '/static/images/projects/Reproducing_Making_Deep_Q-learning_Methods_Robust_to_Time_Discretization.png',
    href: '/static/Reproducing_Making_Deep_Q-learning_Methods_Robust_to_Time_Discretization.pdf',
    type: 'project',
  },
  {
    title: 'Reproducing the Paper: Robust Adversarial Reinforcement Learning (RARL)',
    description: `A reproduction of "Robust Adversarial Reinforcement Learning", testing the adversarial training approach with TD3 and PPO on three Gym environments.`,
    imgSrc: '/static/images/projects/RARL.png',
    href: '/static/RARL.pdf',
    type: 'project',
  },
  {
    title: "The Triviality of Kontsevich's Flow on Quasi-Homogeneous Poisson Structures",
    description:
      "A proof that Kontsevich's flows on two-dimensional quasi-homogeneous Poisson structures are trivial.",
    imgSrc:
      "/static/images/projects/The_Triviality_of_Kontsevich's_Flow_on_Quasi-Homogeneous_Poisson_Structures.png",
    href: "/static/The_Triviality_of_Kontsevich's_Flow_on_Quasi-Homogeneous_Poisson_Structures.pdf",
    type: 'project',
  },
  {
    title: 'Flows on the Space of Poisson Structures',
    description:
      'Background on Kontsevich\'s flows on Poisson structures, plus an extension of the "starproduct" SageMath package that implements the action of GRT on Poisson structures, with worked examples in two dimensions.',
    imgSrc: '/static/images/projects/Flows_on_the_Space_of_Poisson_Structures.png',
    href: '/static/Flows_on_the_Space_of_Poisson_Structures.pdf',
    type: 'project',
  },
]

export default projectsData
