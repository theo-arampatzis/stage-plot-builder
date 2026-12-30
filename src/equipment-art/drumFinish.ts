/** Colours of a gradient, from left to right. */
export type Stops = [offset: number, color: string][];

export type DrumFinish = {
  shell: Stops;
  hoop: Stops;
  /** The hoops of the bass drum, which are often made of wood. */
  kickHoop: Stops;
  stand: { edge: string; shine: string };
  cymbal: [light: string, middle: string, dark: string];
  kickSkin: [light: string, dark: string];
};

export const chrome: Stops = [[0, "#6d7785"], [0.18, "#f8fafc"], [0.36, "#8b95a3"], [0.55, "#f1f4f7"], [0.75, "#7b8593"], [1, "#4f5864"]];
