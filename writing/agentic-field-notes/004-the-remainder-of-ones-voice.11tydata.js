'use strict';

// Keep the drawing repeatable, with the same seed as the two readings.
function draw() {
  let seed = 163;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }

  const stars = Array.from({ length: 260 }, () => ({
    x: (random() * 480).toFixed(1),
    y: (random() * 365).toFixed(1),
    radius: (0.25 + random() ** 4 * 1.1).toFixed(2),
    opacity: (0.16 + 0.76 * random()).toFixed(2),
  }));

  const reflection = Array.from({ length: 164 }, () => {
    const depth = random() * random();
    const center = 240 + (random() - 0.5) * (15 + 132 * depth);
    const width = 1 + random() * 18;
    return {
      opacity: ((0.3 + random() * 0.64) * (1 - depth)).toFixed(2),
      x: (center - width / 2).toFixed(1),
      y: (201 + depth * 134).toFixed(1),
      width: width.toFixed(1),
    };
  });

  return { stars, reflection };
}

module.exports = { drawing: draw() };
