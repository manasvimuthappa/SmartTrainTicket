import { stations, sectionFares } from "../data/stations";

export function calculateFare(source, destination) {
  if (
    source < 0 ||
    destination >= stations.length ||
    source >= destination
  ) {
    return 0;
  }

  let fare = 0;

  for (let i = source; i < destination; i++) {
    fare += sectionFares[i];
  }

  return fare;
}

export function getRoute(source, destination) {
  return stations.slice(source, destination + 1);
}
