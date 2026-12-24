/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        let stack = []
        let count = 0
        let curr = root

        while(curr || stack.length > 0){
            while(curr){
                stack.push(curr)
                curr = curr.left
            }
            //If no left curr exists pop the stack and go to find the righ
            curr = stack.pop()
            count +=1

            if(count==k){
                return curr.val
            }
            curr = curr.right
        }
        
    }
}
