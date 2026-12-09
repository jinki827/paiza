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

class Deque {
  constructor() {
    this.data = {};
    this.head = 0;
    this.tail = 0;
  }

  push(x) {
    this.data[this.tail++] = x;
  }

  pop() {
    if (this.length === 0) return undefined;
    const val = this.data[--this.tail];
    delete this.data[this.tail];
    return val;
  }

  unshift(x) {
    this.data[--this.head] = x;
  }

  shift() {
    if (this.length === 0) return undefined;
    const val = this.data[this.head];
    delete this.data[this.head++];
    return val;
  }

  front() {
    return this.data[this.head];
  }

  back() {
    return this.data[this.tail - 1];
  }

  at(i) {
    return this.data[this.head + i];
  }

  get length() {
    return this.tail - this.head;
  }
}

reader.on('close', () => {
  const [N, X] = lines[0].split(' ').map(Number);
  const numbers = lines[1].split(' ').map(Number);
  const que = new Deque();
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