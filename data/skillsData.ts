interface SkillGroup {
  label: string
  items: string[]
}

const skillsData: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'C', 'C++', 'Java', 'OCaml', 'MATLAB', 'SQL', 'Bash', 'LaTeX'],
  },
  {
    label: 'Machine learning',
    items: [
      'PyTorch',
      'JAX',
      'TensorFlow',
      'Hugging Face',
      'scikit-learn',
      'NumPy',
      'Matplotlib',
      'OpenCV',
      'Hydra',
    ],
  },
  { label: 'Reinforcement learning', items: ['Gymnasium', 'Stable-Baselines3'] },
  { label: 'Robotics', items: ['ROS/ROS2', 'MuJoCo', 'Gazebo'] },
  { label: 'Infrastructure', items: ['Linux', 'Docker', 'AWS', 'HPC', 'Slurm', 'Git'] },
  { label: 'Mathematics', items: ['SageMath'] },
]

export default skillsData
