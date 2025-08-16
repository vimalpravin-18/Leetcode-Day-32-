var rotateRight = function(head, k) {
    if (!head || !head.next || k === 0) return head;

    // 1. Find length
    let length = 1;
    let tail = head;
    while (tail.next) {
        tail = tail.next;
        length++;
    }

    // 2. Make it circular
    tail.next = head;

    // 3. Find new head
    k = k % length;
    let stepsToNewHead = length - k;
    let newTail = head;
    for (let i = 0; i < stepsToNewHead - 1; i++) {
        newTail = newTail.next;
    }

    let newHead = newTail.next;
    newTail.next = null;

    return newHead;
};
