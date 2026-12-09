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
  const [H, W] = lines[0].split(' ').map(Number);
  const [y, x] = lines[1].split(' ').map(Number);
  
  // 1. 座標を作成
  const grid = [];
  for (let i = 0; i < H; i++) {
    const row = [];
    for (let j = 0; j < W; j++) {
      row.push('.');
    }
    grid.push(row);
  }
  grid[y][x] = "*";

  // 2. 次のターンで行ける座標を集めたリストを作成。
  const stock = [[y, x, 0]];

  // 3. 探索する座標(4方向)を指定するリスト。
  const dir = [[1, 0], [-1, 0], [0, 1], [0, -1]]

  // 4. 行った場所を登録するリスト
  const vi = [];
  for (let vi_i = 0; vi_i < H; vi_i++){
    const row = [];
    for (let vi_j = 0; vi_j < W; vi_j++) {
      row.push(false);
    }
    vi.push(row);
  }
  vi[y][x] = true;
  
  // 5. リストがなくなるまでループ。
  while (stock.length > 0) {
    // 5.1 まずは、stockの先頭から座標を取り出す。
    const [ny, nx, turn] = stock.shift();

    // 5.2 4ターン目の奴は除外する。
    if (turn >= 3){continue;}
    
    // 5.3 探索する座標(4方向)を1つずつ確認していく。
    for (const [dy, dx] of dir) {
      const nextY = ny + dy;
      const nextX = nx + dx;
      const nextTurn = turn + 1;

      // 5.3.1 座標内でかつ、訪れたことのある座標以外を対象とする。
      if (0 <= nextY && nextY < H && 0 <= nextX && nextX < W && !vi[nextY][nextX]){
        grid[nextY][nextX] = '*';   // 足跡'*'を座標に着ける。
        stock.push([nextY, nextX, nextTurn]); // 次のターンで訪れる座標とターンを保存する。
        vi[nextY][nextX] = true;     // 訪れた座標を登録する。
      }
    }
  }

  // 6.座標を出力 
  grid.forEach(row => {
    console.log(row.join(''));
  })

});