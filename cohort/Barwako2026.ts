
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Barwako Aden Abdi",
  location: "Nairobi, Kenya",
  goals: [
    "Become a professional full-stack software engineer",
    "Develop practical web applications",
    "Improve my programming and problem-solving skills",
    "Collaborate with other developers",
    "Build solutions that solve real-world problems"
  ],
  githubUrl: "https://github.com/Barwako2026"
};

function introduce(member: CohortMember): string {
  return `Hello! My name is ${member.name}, I am from ${member.location}. My goals are to ${member.goals.join(", ")}. You can connect with me on GitHub: ${member.githubUrl}`;
}

console.log(introduce(member));
