const ports = [6007, 6008, 6009, 6010, 6011];
const timeoutMs = 180_000;
const startedAt = Date.now();

const isUp = async (port: number): Promise<boolean> => {
  try {
    const response = await fetch(`http://localhost:${port}/index.json`);
    return response.ok;
  } catch {
    return false;
  }
};

while (true) {
  const states = await Promise.all(ports.map(isUp));

  if (states.every(Boolean)) {
    break;
  }

  if (Date.now() - startedAt > timeoutMs) {
    const down = ports.filter((_, index) => !states[index]);
    throw new Error(`Composed Storybooks not reachable on ports ${down.join(", ")}`);
  }

  await new Promise((resolve) => setTimeout(resolve, 1_000));
}
