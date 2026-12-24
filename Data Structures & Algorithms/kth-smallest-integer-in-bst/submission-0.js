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
        let n = 0
        let stack = []
        //pop is for a stack pop.(last element in a array), que is .shift(1st element)
        let curr = root

        while(curr || stack.length > 0){
            while(curr){
                stack.push(curr)
                curr = curr.left
            }
            curr = stack.pop()
            //now we can update n since we are processing it
            n= n+ 1

            if(n==k){
                return curr.val
            }

            //now we can check its right tree

            curr = curr.right
        }
    }
}
