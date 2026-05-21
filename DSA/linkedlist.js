class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}
class linkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  print() {
    let temp = this.head;
    let s = "";
    if(this.head==null){
        return s;
    }
    while (temp.next != null) {
      s = s + temp.data.toString()+'->';
      temp = temp.next;
    }
    s=s+temp.data.toString();
    return s;
  }
  getSize() {
    return this.size;
  }
  insertAtHead(value) {
    this.size++;
    let newnode = new Node(value);
    if (this.head == null) {
      this.head = newnode;
      this.tail = newnode;
      return;
    }
    newnode.next = this.head;
    this.head = newnode;
    return;
  }
  insertAtIndex(value, index) {
    if (index < 0 || index > this.size) {
      return;
    }
    if (index == 0) {
      this.insertAtHead(value);
      return;
    } else if (index == this.size) {
      let newnode = new Node(value);
      this.tail.next = newnode;
      this.tail = newnode;
      this.size++;
      return;
    }
    let newnode = new Node(value);
    let temp = this.head;
    let num = index - 1;
    while (temp != null && num != 0) {
      temp = temp.next;
      num--;
    }
    let a = temp.next;
    temp.next = newnode;
    newnode.next = a;
    this.size++;
  }
  deleteAtHead() {
    if (this.head == null || this.size==0) {
      return;
    }
    let temp = this.head.next;
    delete this.head;
    this.head = temp;
    this.size--;
    return;
  }
  deleteAtIndex(index) {
    if (index < 0 || index >= this.size) {
      return;
    }
    if (index == 0) {
      this.deleteAtHead();
      return;
    } else if (index == this.size - 1) {
      let temp = this.head;
      while (temp.next != this.tail) {
        temp = temp.next;
      }
      temp.next = null;
      this.tail = temp;
      this.size--;
      return;
    }
    let num = index - 1;
    let temp = this.head;
    while (temp != null && num != 0) {
      temp = temp.next;
      num--;
    }
    let a = temp.next;
    let b = a.next;
    temp.next = b;
    this.size--;
    return;
  }
  searchNode(value) {
    let temp = this.head;
    while (temp != null) {
      if (temp.data == value) {
        return true;
      }
      temp = temp.next;
    }
    return false;
  }
  isEmpty(){
    return this.size==0;
  }
}

let node=new linkedList();
node.insertAtHead(1);
node.insertAtHead(2);
node.insertAtHead(3);
node.insertAtHead(4);
node.insertAtHead(5);
console.log(node.print());
console.log(node.getSize());
console.log(node.searchNode(7));
console.log(node.searchNode(4));
node.deleteAtHead();
console.log(node.print());
node.deleteAtIndex(2);
console.log(node.print());
node.deleteAtIndex(0);
node.deleteAtIndex(1);
console.log(node.print());
node.insertAtIndex(9,1);
node.insertAtIndex(10,2);
node.insertAtIndex(11,3);
console.log(node.print());
node.deleteAtHead();
console.log(node.print());
console.log(node.isEmpty());
node.deleteAtHead();
node.deleteAtHead();
node.deleteAtHead();
console.log(node.print());
console.log(node.isEmpty());







