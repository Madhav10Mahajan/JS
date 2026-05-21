class Queue {
  constructor() {
    this.queue = [];
    this.size = 0;
  }

  push(data) {
    this.queue.push(data);
    this.size++;
  }
  pop() {
    if (this.size == 0) {
      return;
    }
    this.queue.shift();
    this.size--;
  }
  front() {
    if (this.size == 0) {
      return -1;
    }
    return this.queue[0];
  }
  getSize() {
    return this.size;
  }
  isEmpty() {
    return this.size == 0;
  }
}
let q=new Queue();
q.push(1);
q.push(2);
q.push(3);
q.push(4);
q.push(5);
console.log(q.getSize());
q.pop();
console.log(q.front());
console.log(q.getSize());
console.log(q.isEmpty());
q.pop();
q.pop();
q.pop();
q.pop();
console.log(q.getSize());
console.log(q.isEmpty());


