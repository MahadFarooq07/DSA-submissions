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
     * @return {ListNode}
     */
    reverseList(head) {
        /*
        O(n) constant space
        O(n) constant space
        */

        let next
        let curr = head
        let prev = null
        while(curr!=null){
            next = curr.next
            curr.next = prev
            prev = curr
            curr = next
        }

        return prev

    }
}
