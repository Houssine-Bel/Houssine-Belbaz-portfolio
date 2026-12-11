// Real project captures. Application screenshots use demonstration data.
export type ProjectImage = { src: string; width: number; height: number; demo?: boolean };
export const projectMedia: Record<string, ProjectImage[]> = {
  "madarstop": [
    {
      "src": "/images/work/madarstop-home.webp",
      "width": 1897,
      "height": 907
    },
    {
      "src": "/images/work/madarstop-story.webp",
      "width": 1897,
      "height": 904
    }
  ],
  "think-os": [
    {
      "src": "/images/work/think-tasks-demo.webp",
      "width": 1820,
      "height": 864,
      "demo": true
    },
    {
      "src": "/images/work/think-crm-demo.webp",
      "width": 1820,
      "height": 864,
      "demo": true
    }
  ],
  "eso": [
    {
      "src": "/images/work/eso-home.webp",
      "width": 1639,
      "height": 904
    }
  ],
  "arz": [
    {
      "src": "/images/work/arz-demo.webp",
      "width": 1820,
      "height": 864,
      "demo": true
    }
  ],
  "safuhar": [
    {
      "src": "/images/work/safuhar-home.webp",
      "width": 1897,
      "height": 907
    }
  ],
  "ai-content-agent": [
    {
      "src": "/images/projects/ai-content-agent-flow.svg",
      "width": 1600,
      "height": 700
    },
    {
      "src": "/images/projects/ai-content-agent-workflows.webp",
      "width": 1278,
      "height": 490
    }
  ]
};
