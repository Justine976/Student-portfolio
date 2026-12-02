/* Portfolio content: Justine's animation classwork and studies. */
const profile = {
  displayName: "Justine",
  promptBy: "Justine Odi",
  course: "BS Computer Science / 3 & B",
  subject: "CS Elective 2: Graphics and Visual Computing 2 (Computer Animation)",
  introduction: "I'm a beginner designer and animator learning through practice, small experiments, and class projects.",
  interests: ["Traditional drawing", "2D animation", "Character design", "Visual storytelling"],
  tools: ["Pencil", "Sketchbook"],
  goals: "Build design skills and understand animation principles."
};

const entries = [
  {
    id: "my-first-bouncing-ball",
    title: "My First Animation: Bouncing Ball",
    type: "animation",
    category: "2D Animation",
    date: "2026-12-02",
    description: "A first animation exercise focused on a bouncing ball.",
    technique: "Timing and motion",
    featured: true,
    media: [{
      type: "video",
      src: "assets/media/bouncing-ball-my-first-animation.mp4",
      alt: "A short bouncing ball animation",
      caption: "My first animation: bouncing ball"
    }]
  },
  {
    id: "golf-five-frames",
    title: "Self-Check 3: Man Playing Golf (5 Frames)",
    type: "activity",
    category: "Animation Exercise",
    date: "2026-12-02",
    description: "A five-frame pencil sequence of a golfer preparing, swinging, and sending the ball toward the hole.",
    technique: "Key poses and sequence planning",
    tools: ["Pencil", "Sketchbook"],
    featured: false,
    media: [{
      type: "image",
      src: "assets/media/self-check-3-golf-five-frames.jpg",
      alt: "Pencil storyboard showing five poses of a golfer swinging toward a hole",
      caption: "Self-Check 3: Man Playing Golf — 5 frames"
    }]
  },
  {
    id: "activity-1-2-appeal-exaggeration",
    title: "Activity 1-2: Appeal and Exaggeration",
    type: "activity",
    category: "Animation Exercise",
    date: "2026-12-02",
    description: "A sketchbook study of expressive drawn faces, exploring appeal and exaggeration.",
    technique: "Appeal and exaggeration",
    tools: ["Pencil", "Sketchbook"],
    featured: false,
    media: [{
      type: "image",
      src: "assets/media/activity-1-2.jpg",
      alt: "Pencil studies of expressive round characters, including smiling and distressed faces",
      caption: "Activity 1-2: Appeal and exaggeration"
    }]
  },
  {
    id: "activity-1-1-animation-principles",
    title: "Activity 1-1: Animation Principles",
    type: "activity",
    category: "Animation Exercise",
    date: "2026-12-02",
    description: "Class notes and drawings covering squash and stretch, timing and motion, appeal, staging, and follow-through and overlapping action.",
    technique: "Staging, follow-through, and overlapping action",
    tools: ["Pencil", "Sketchbook"],
    featured: false,
    media: [{
      type: "image",
      src: "assets/media/activity-1-1.jpg",
      alt: "Handwritten animation principles with pencil drawings of a character and a sequence",
      caption: "Activity 1-1: Animation principles"
    }]
  },
  {
    id: "pre-assessment-character-model-sheet",
    title: "Pre-Assessment: Character Model Sheet",
    type: "work",
    category: "Character Design",
    date: "2026-12-02",
    description: "A pencil character sheet with front, profile, and three-quarter views, drawn for a pre-assessment.",
    technique: "Character model sheet",
    tools: ["Pencil", "Sketchbook"],
    featured: false,
    media: [{
      type: "image",
      src: "assets/media/pre-assessment-model-sheet.jpg",
      alt: "Pencil character model sheet showing a young character from front, profile, and three-quarter views",
      caption: "Pre-Assessment: Character model sheet"
    }]
  }
];
