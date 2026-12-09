// Bundled JavaScript action (built from src/main.js with @vercel/ncc)
import { appendFileSync } from 'node:fs';

async function getJoke() {
  const res = await fetch('https://icanhazdadjoke.com/', {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'User-Agent': 'Getting a joke in a GitHub Action'
    }
  });
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  const data = await res.json();
  return data.joke;
}

function setOutput(name, value) {
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, `${name}<<EOF\n${value}\nEOF\n`);
  }
}

async function run() {
  try {
    const joke = await getJoke();
    console.log(joke);
    setOutput('joke', joke);
    setOutput('joke-output', joke);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

run();
