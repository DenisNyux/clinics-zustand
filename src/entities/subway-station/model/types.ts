export type SubwayLine = {
  color: string;
  name: string;
};

export type SubwayStation = {
  id: number;
  name: string;
  slug: string;
  act: boolean;
  distance: number;
  minutes: number;
  priority: number;
  subway_lines: SubwayLine[];
};
