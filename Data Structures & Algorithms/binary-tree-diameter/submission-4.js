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
    diameterOfBinaryTree(root) {
        
        if (!root){
            return 0
        }
        
        let leftHeight = this.dfs(root.left); // always taking the left path every option
        let rightHeight = this.dfs(root.right); //always taking the right path every option
        let diameter = leftHeight + rightHeight;
        let sub = Math.max(
            this.diameterOfBinaryTree(root.left),
            this.diameterOfBinaryTree(root.right),
        );
        return Math.max(diameter, sub);
        
    }
        dfs(curr){
            if(!curr){
                return 0
            }

            return(
                1 + Math.max(
                    this.dfs(curr.left),
                    this.dfs(curr.right) 
                )
            )
        }
}
