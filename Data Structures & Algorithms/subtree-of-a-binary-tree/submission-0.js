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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        //We have to check DFS
        //step 1. get to that subRoot

        if(
            root.left === subRoot &&
            root.left === subRoot.left && (!subRoot.left.left) &&
            root.right === subRoot.right && (!subRoot.right.right)
        ){
            return true
        }else{
            return false
        }

        
    }
}
