export const getAverage = (array) =>
  array.reduce((acc, movie) => acc + movie / array.length, 0);
