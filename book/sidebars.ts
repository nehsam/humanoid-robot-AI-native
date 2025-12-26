import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro', // intro.md at root

    {
      type: 'category',
      label: 'Module 1: ROS 2',
      items: [
        'module-1-ros2/chapter-1-intro-to-physical-ai',
        'module-1-ros2/chapter-2-ros2-fundamentals',
        'module-1-ros2/chapter-3-communication-patterns',
        'module-1-ros2/chapter-4-building-packages',
        'module-1-ros2/chapter-5-urdf',
        'module-1-ros2/chapter-template',
      ],
    },
    {
      type: 'category',
      label: 'Module 2: Digital Twin & Simulation',
      items: [
        'module-2-digital-twin/chapter-6-simulation-intro',
        'module-2-digital-twin/chapter-7-gazebo-environment',
        'module-2-digital-twin/chapter-8-sensor-simulation',
        'module-2-digital-twin/chapter-9-advanced-gazebo',
        'module-2-digital-twin/chapter-10-unity-visualization',
      ],
    },
    {
      type: 'category',
      label: 'Module 3: NVIDIA Isaac',
      items: [
        'module-3-isaac/chapter-11-isaac-platform-intro',
        'module-3-isaac/chapter-12-isaac-sim',
        'module-3-isaac/chapter-13-synthetic-data',
        'module-3-isaac/chapter-14-isaac-ros',
        'module-3-isaac/chapter-15-nav2',
      ],
    },
    {
      type: 'category',
      label: 'Module 4: VLA & Capstone',
      items: [
        'module-4-vla/chapter-16-llms-and-robotics',
        'module-4-vla/chapter-17-voice-to-action',
        'module-4-vla/chapter-18-cognitive-planning',
        'module-4-vla/chapter-19-multi-modal-interaction',
        'module-4-vla/chapter-20-capstone-project',
      ],
    },
    // Aise hi baki modules add kar sakte ho
  ],
};

export default sidebars;
