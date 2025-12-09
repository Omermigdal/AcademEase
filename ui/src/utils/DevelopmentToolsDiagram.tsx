import React from 'react';
import { SiPython, SiFastapi, SiPoetry, SiMongodb, SiAmazonaws, SiVite, SiReact, SiTypescript, SiFigma, SiGithub, SiPostman, SiJira, SiDocker, SiAmazonaws } from 'react-icons/si';

const iconMap = {
  Python: <SiPython />,
  FastAPI: <SiFastapi />,
  Poetry: <SiPoetry />,
  "MongoDB Atlas": <SiMongodb />,
  AWS: <SiAmazonaws />,
  Vite: <SiVite />,
  React: <SiReact />,
  TypeScript: <SiTypescript />,
  Figma: <SiFigma />,
  "AWS Amplify": <SiAmazonaws />,
  GitHub: <SiGithub />,
  Postman: <SiPostman />,
  Jira: <SiJira />,
  Docker: <SiDocker />,
  S3: <SiAmazonaws />,
  "Elastic Beanstalk": <SiAmazonaws />,
  Cognito: <SiAmazonaws />,
};

const ToolItem = ({ name }) => (
  <div className="bg-blue-100 rounded-lg p-2 m-2 text-center flex flex-col items-center">
    <div className="text-2xl mb-1">{iconMap[name]}</div>
    <span className="font-semibold">{name}</span>
  </div>
);

export default ToolItem;