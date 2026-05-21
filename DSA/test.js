class Node{
    constructor(val){
        this.val=val;
        this.next=null;
    }
}
let head=null
let tail=null
for(let i=0;i<10;i++){
    let newNode=new Node(i+1);
    if(head==null){
        head=newNode;
        tail=newNode;
    }
    else{
        tail.next=newNode;
        tail=newNode;
    }
}
let temp=head;
let count=0
while(temp!=null){
    console.log(temp.val+' ')
    temp=temp.next
    count++;
}
console.log('the length of the linked list is',count)
let val1=0;
let val2=1;
let a={val1,val2}
console.log(a);
console.log(a.val1);
console.log(a.val2);