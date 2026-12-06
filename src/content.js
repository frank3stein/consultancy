export const profile = {
  name: "Emil Martinov",
  practice: "Consultancy",
  email: "martinov.emil@gmail.com",
  links: [
    { label: "Email", href: "mailto:martinov.emil@gmail.com" },
    { label: "GitHub", href: "https://github.com/frank3stein/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/emilmartinov" },
    { label: "X", href: "https://www.twitter.com/emilmartinov" }
  ]
};

export const tracks = [
  {
    id: "frontend",
    kicker: "Frontend",
    title: "Interfaces people can finish",
    summary:
      "HTML, CSS, JavaScript, and React, taught until the UI is accessible, testable, and ready to grow.",
    points: [
      "Semantic HTML, layout with flex and grid, and keyboard-accessible interaction",
      "JavaScript the framework sits on: modules, async work, and the DOM",
      "React components, hooks, state, and composition patterns",
      "Next.js and TypeScript when the app needs routing, data, and a real build",
      "Tests with Jest and React Testing Library, including the cases that usually get skipped"
    ]
  },
  {
    id: "cloud",
    kicker: "Cloud",
    title: "Systems you can deploy on purpose",
    summary:
      "AWS first, Azure when the brief needs it. The lesson is how a feature gets from a laptop to a running service.",
    points: [
      "Serverless on AWS: Lambda, API Gateway, DynamoDB, and S3 uploads with presigned URLs",
      "Auth, request validation, and small permissions so a function only does its job",
      "Delivery with CloudFormation, CircleCI, and a pipeline that promotes tested builds",
      "Containers and Kubernetes when a monolith needs to split",
      "Azure with Bicep for App Service and scale sets, and Bedrock when the product needs an agent"
    ]
  }
];

export const workshops = [
  {
    number: "01",
    track: "Frontend",
    title: "JavaScript and the interface",
    length: "Foundations",
    text: "Layout, accessible markup, and the JavaScript you need before a framework helps. We build a small interface and read every choice out loud: what it does, how it is built, and why."
  },
  {
    number: "02",
    track: "Frontend",
    title: "React, then the patterns",
    length: "Components",
    text: "Components, hooks, and state, then the patterns that keep a larger UI flexible. Includes how to test the behavior a user actually hits, not only the happy path."
  },
  {
    number: "03",
    track: "Cloud",
    title: "Serverless on AWS",
    length: "Build and ship",
    text: "A React client in front of Lambda, API Gateway, DynamoDB, and S3. Auth, validation, and cost show up as design decisions, not as a glossary at the end."
  },
  {
    number: "04",
    track: "Cloud",
    title: "Delivery, and a second cloud",
    length: "Operate",
    text: "CI/CD, CloudFormation, containers, and Kubernetes. Then the same questions on Azure with Bicep, and a Bedrock agent when retrieval, tools, and memory are part of the product."
  }
];

export const projects = [
  {
    track: "Cloud",
    title: "Serverless todo",
    href: "https://github.com/frank3stein/serverless",
    stack: "React, Lambda, DynamoDB, S3",
    text: "A React app whose API is Lambda. Todos live in DynamoDB, images upload through a presigned S3 URL, and API Gateway rejects invalid requests before they cost a function invocation."
  },
  {
    track: "Cloud",
    title: "CI/CD pipeline",
    href: "https://github.com/frank3stein/cicd-pipeline",
    stack: "CircleCI, CloudFormation, Ansible",
    text: "Frontend and backend are tested before infrastructure is built. AWS is configured with Ansible, errors are watched with Prometheus, and a good build replaces the old stack."
  },
  {
    track: "Cloud",
    title: "HAWA",
    href: "https://github.com/frank3stein/hawa",
    stack: "AWS CloudFormation",
    text: "A high-availability web app described in CloudFormation, so the environment can be read and rebuilt instead of clicked together in the console."
  },
  {
    track: "Cloud",
    title: "Scaling web app on Azure",
    href: "https://github.com/frank3stein/azure-scalingwebapp",
    stack: "Bicep, App Service, VMSS",
    text: "Virtual machines, a scale set, App Service, and Key Vault written in Bicep. The exercise is choosing how a web app should scale, then making that choice deployable."
  },
  {
    track: "Cloud",
    title: "Support agent on Bedrock",
    href: "https://github.com/frank3stein/aws-aisupportagent",
    stack: "Bedrock, Lambda, CloudWatch",
    text: "A customer-support agent with retrieval, Lambda tools, session memory, and CloudWatch. Useful when a cloud course needs to include an agent without skipping the infrastructure."
  },
  {
    track: "Frontend",
    title: "UIGen",
    href: "https://github.com/frank3stein/uigen",
    stack: "Next.js, React, TypeScript",
    text: "A Next.js app that generates React components and previews them live. The interesting part for teaching is the editor, the preview, and how generated code stays editable."
  },
  {
    track: "Frontend",
    title: "Microfrontends",
    href: "https://github.com/frank3stein/microfrontends",
    stack: "JavaScript, independent deploys",
    text: "A frontend split so pieces can ship on their own. We use it to talk about boundaries, shared contracts, and what should stay one app."
  },
  {
    track: "Cloud",
    title: "Monolith to microservices",
    href: "https://github.com/frank3stein/microservices-walkthrough",
    stack: "Docker, Kubernetes",
    text: "A monolith broken into services behind a reverse proxy. Each service can scale on its own through replica sets. The walkthrough is the lesson."
  }
];

export const steps = [
  {
    title: "Bring code, or a blank brief",
    text: "A pull request, a stuck lab, or a product you want to build. One-to-one, or a small group working on the same skill."
  },
  {
    title: "Review it the way a mentor should",
    text: "What the code does, how it is put together, and why that choice was made. The same review habit as thousands of Udacity projects: name the gap, then the next change."
  },
  {
    title: "Leave with one smaller problem",
    text: "Not a pile of notes. A next edit you can finish, and the reason it is the right edit."
  }
];
