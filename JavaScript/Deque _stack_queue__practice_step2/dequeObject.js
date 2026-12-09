process.stdin.resume();
process.stdin.setEncoding('utf8');
// 自分の得意な言語で
// Let's チャレンジ！！
var lines = [];
var reader = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});
reader.on('line', (line) => {
  lines.push(line);
});

reader.on('close', () => {
  const [N, X] = lines[0].split(' ').map(Number);
  const numbers = lines[1].split(' ').map(Number);
  const que = {
    data: [],
    head: 0,
    push(x){ this.data.push(x); },
    shift(){ return this.data[this.head++]; },
    front(){ return this.data[this.head];},
    get length() { return this.date.length - this.head; },
  };
  let num_sum = 0;
  let left_num = -1;
  let max_sum = 0;
  
  numbers.forEach(num => {
    num_sum += num;
    que.push(num);
    
    if (que.length > X){
      num_sum -= que.shift();
    }
    
    if (max_sum < num_sum) {
      max_sum = num_sum;
      left_num = que.front();
    }

  });
  console.log(max_sum, left_num);
});