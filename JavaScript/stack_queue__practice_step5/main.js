process.stdin.resume();
process.stdin.setEncoding('utf8');
// 自分の得意な言語で
// Let's チャレンジ！！
var lines = [];
var reader = require('readline').createInterface({
  input: process.stdin,
  // output: process.stdout
});
reader.on('line', (line) => {
  lines.push(line);
});
reader.on('close', () => {
  const [N, K] = lines[0].split(' ').map(Number);
  const employee = lines[1].split(' ').map(Number);
  const es = [];

  employee.forEach(t => {
    // エレベーターから降りる人を整理。
    // 乗ってきた人の時間より、降りる時間小さい人を下ろしていく。
    while(es.length >0 && es[0] <= t){
      es.shift();
    }

    // エレベーターに乗ってきた人を追加する。
    // 降りる時間で追加する。K秒後に降りる。
    es.push(t + K);

    // 現在乗っている人の数を出力
    console.log(es.length);
  });
  
});