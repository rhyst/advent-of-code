type Waypoint = "r" | "o" | "y" | "g" | "b" | "v";

const programString =
  "ogovovbbvooobbvorgogbgvrovgogvgvrgvggvrgvbrbvvgroooooooovvgrvgvggoboobgggobrvgooogggoogobbvogggobvovoggvgogvrogrogobbboggvogooggogobogvggbvgovoobgvggoooobrrrorovggoorgogggooovooogvbvgrgrgrobovrgvggbbborgvgbvogovvogvvvvogvvrorbgvbvvgbrvrgobvbvvoogvbvvvvrovrggvbvobgovgogovovbbggrrggvvvggggggovgbrgoogbrrgoooorvgvgbgorrogobbobrgvbogovgogrgvgovrovogvovgoorobrovbbgoggvvgorvoorogggooogovrbroogobrovvgggrobrvvoogrvgoogvgoggoobogovvggvvbogbgboooogrogoovogrovgoggogvbovogvooobvggggrobgovrgggovogogggobggbovrobrgovobggvgrvovobgvvbgvrvbvoovogvogobvgrgovogvooggbovobvggvorrgvrgovogrvbgogvvbbrbovrrovgvgbovggrbgrgborgbvovoobovgboogroogrvrgobogrbvoovggoogvoovvovgbovgogobgvvvrbgbgrvgoooovorvvbbrrroobogogvbvgbvooggrgvvggvrvrorbvgvooggrbbrogbovvbgoggovvgobobrbvgvoboggbgogovgoobvvgooooobovoobvgrbgroggorovvgoggogvororvggbrrbbvrvorogoorvrgorbrvrgrgboovvoroorrvrrgogooogvvgbvgogorrggbgogobgboooogrvovbvoooggvvrgobroogovvrgoggvrgoooogroovogrbvgoobggggobgvgovgvovbvgorgobgvrggbgboggooorvvoobobvggbgogorbvvrvovgggrg";

const colourMap: Record<Waypoint, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const getDistance = (input: Waypoint[]) => {
  //             r  o  y  g  b  v
  const rDist = [6, 1, 2, 3, 4, 5];
  const oDist = [5, 6, 1, 2, 3, 4];
  const yDist = [4, 5, 6, 1, 2, 3];
  const gDist = [3, 4, 5, 6, 1, 2];
  const bDist = [2, 3, 4, 5, 6, 1];
  const vDist = [1, 2, 3, 4, 5, 6];
  const distMap = [rDist, oDist, yDist, gDist, bDist, vDist];
  let totalDistance = 0;
  let currentWaypont: Waypoint = "r";
  for (const nextWaypoint of input) {
    const currentIndex = colourMap[currentWaypont];
    const waypointIndex = colourMap[nextWaypoint];
    const toNextWaypoint = distMap[currentIndex]?.[waypointIndex] || 0;
    totalDistance = totalDistance + toNextWaypoint;
    currentWaypont = nextWaypoint;
  }
  return totalDistance;
};

const program = programString.split("") as Waypoint[];
console.log("Original distance: ", getDistance(program));

// In order
const sortedProgram = program.toSorted((a, b) => colourMap[a] - colourMap[b]);
console.log(getDistance(sortedProgram));

// Reversed
const sortedProgram2 = program.toSorted((a, b) => colourMap[b] - colourMap[a]);
console.log(getDistance(sortedProgram2));

// Reversed with r's moved to front
const firstRIndex = sortedProgram2.findIndex((i) => i === "r");
const sortedProgram3 = [
  ...sortedProgram2.slice(firstRIndex),
  ...sortedProgram2.slice(0, firstRIndex),
];
console.log(getDistance(sortedProgram3));
