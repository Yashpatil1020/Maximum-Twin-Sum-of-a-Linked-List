var pairSum = function(head) {
    let fast=head, slow=head;
    while(fast !==null && fast.next !== null){
        slow=slow.next;
        fast=fast.next.next;
    }
    let prev=null;
    while(slow !== null){
        let next=slow.next;
        slow.next=prev;
        prev=slow;
        slow=next;
    }
    let ans=0;
    while(prev !== null){
        ans= Math.max(ans, head.val+ prev.val);
        head=head.next;
        prev=prev.next;
    }
    return ans;
};