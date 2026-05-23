/**
 * Builds the greeting message from user input.
 * @param {string} name
 * @returns {string}
 */
export function buildGreeting(name) {
  const trimmed = name.trim();
  if (!trimmed) {
    return 'Hello, friend!';
  }
  return `Hello, ${trimmed}!`;
}
