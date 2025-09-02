import { Facts } from "../data/Facts";
// This code below is like a helper, it will help generate random facts from the facts.js file
export const getRandomFact = () => {
    const index = Math.floor(Math.random() * Facts.length)
    return Facts[index]
}

export const getRandomIndex = () => {
  const rand_index = Math.floor(Math.random() * Facts.length)
  return rand_index
}
