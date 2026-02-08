function calculateArea(width: number, height?: number): number {
  if (!height) {
    return width**2;
  }
  return width*height;
}

console.log("练习1：calculateArea(5) =", calculateArea(5));
console.log("期望结果：25");
console.log("练习1：calculateArea(4, 6) =", calculateArea(4, 6));
console.log("期望结果：24\n");