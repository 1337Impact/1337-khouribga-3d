// How many characters there are in people/. The server picks one of them for every visitor, and each has its own colour on the map. Red is you.
export const LOOKS=20;
export const colour=look=>`hsl(${30+Math.round(look*111)%300} 72% 46%)`;
