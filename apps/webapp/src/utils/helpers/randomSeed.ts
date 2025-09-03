//Random Seed Generator Function
export const generateRandomSeed = () => Math.floor(Math.random() * Date.now()) % 100000
