/**
 * A round frame seen at an angle, so its side shows on the left. The front circle is at
 * `depth / 2`, and the back one at `-depth / 2`.
 */
export function getFramePaths(r: number, depth: number) {
  const x = depth / 2;
  const y = Math.sqrt(r * r - x * x);
  return {
    outside: `M${-x} ${-r}H${x}A${r} ${r} 0 0 1 ${x} ${r}H${-x}A${r} ${r} 0 0 1 ${-x} ${-r}Z`,
    /** What can be seen through an open frame. */
    opening: `M0 ${-y}A${r} ${r} 0 0 1 0 ${y}A${r} ${r} 0 0 1 0 ${-y}Z`,
  };
}
