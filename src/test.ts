// 同步函数：直接返回结果
function add(a: number, b: number): number {
    return a + b;
}
add(1, 2).then(x => console.log(x));