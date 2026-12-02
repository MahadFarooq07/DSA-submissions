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
     * @return {number}
     */
    maxDepth(root) {
        if(root===null){
            return 0
        }
        //once it hits the base case the number is 0, than it adds 1 because it returns the 0, and than + 1
        const left = this.maxDepth(root.left);
        const right = this.maxDepth(root.right);

        return Math.max(left, right) + 1;
    }
}
