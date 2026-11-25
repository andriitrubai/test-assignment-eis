const possiblePhases = ["development", "production"] as const;
export type Phase = (typeof possiblePhases)[number];

const getPhase = () => {
  const envPhase = process.env.PHASE?.toLowerCase();
  const phase = envPhase && possiblePhases.includes(envPhase as Phase) ? (envPhase as Phase) : "development";

  return phase;
};

export default getPhase;
