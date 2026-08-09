export const challenge = {
  totalDays: 60
};

export const today = {
  title: "Build your first student portfolio section",
  subtitle: "Turn one idea into a small, shippable piece of work.",
  time: "45–60 min",
  difficulty: "Beginner",
  objective:
    "Create a responsive About / Skills section for your portfolio and publish it online.",
  build: [
    {
      title: "Create a clear About / Skills section.",
      type: "about",
      instruction: "Write a short About section and list at least three skills. The app will unlock this step only after meaningful content is entered.",
      placeholder: "Write at least 80 characters about yourself, your interests and skills...",
      minLength: 80
    },
    {
      title: "Make it responsive for mobile and desktop.",
      type: "responsive",
      instruction: "Test your portfolio at both desktop and mobile widths, then provide the URL you tested. The URL must be valid before this step can be completed.",
      placeholder: "https://your-portfolio.example",
      minLength: 10
    },
    {
      title: "Add one small interaction or micro-animation.",
      type: "interaction",
      instruction: "Describe the interaction you added and where it appears. For example: a card hover effect, button animation, or scroll reveal.",
      placeholder: "Example: Added a hover animation to each skill card...",
      minLength: 30
    },
    {
      title: "Push your work to GitHub.",
      type: "github",
      instruction: "Paste the public GitHub repository URL containing this day's work.",
      placeholder: "https://github.com/username/project",
      minLength: 20
    },
    {
      title: "Deploy it and submit the live URL.",
      type: "deploy",
      instruction: "Publish the project and provide the live deployment URL.",
      placeholder: "https://your-project.netlify.app",
      minLength: 10
    },
    {
      title: "Share a short LinkedIn post.",
      type: "linkedin",
      instruction: "Share what you built and paste the LinkedIn post URL here.",
      placeholder: "https://www.linkedin.com/posts/username_...",
      minLength: 20
    }
  ]
};

export const achievements = [
  { icon: "🔥", title: "First 4-day streak", text: "Complete four challenge days on four consecutive calendar days." },
  { icon: "🚀", title: "First deploy", text: "Complete the deployment step of a challenge day." },
  { icon: "🏁", title: "10 days done", text: "Complete ten challenge days." }
];

export const standing = { rank: 27, percentile: 82 };
