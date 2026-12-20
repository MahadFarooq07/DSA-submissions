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
     * @return {TreeNode}
     */
    invertTree(root) {
        if(root===null){
            return root
        }
        [root.right, root.left] = [root.left, root.right]
        this.invertTree(root.right) // right becomes the left so thats why we are doing right. 
        this.invertTree(root.left)
        return root
    }
}
