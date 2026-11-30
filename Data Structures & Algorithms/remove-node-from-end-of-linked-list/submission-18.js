/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        const dummy = new ListNode(0, head);
        let left = dummy;
        let right = head;

        while (n> 0 && right!=null) {
            right = right.next;
            n--;
        }
        //Make left go all the way up to that point of the right before the switch
         while(right){
            right = right.next
            left = left.next
        }
        //Make the sitch over the left
        left.next = left.next.next
        
        return dummy.next

    }
}