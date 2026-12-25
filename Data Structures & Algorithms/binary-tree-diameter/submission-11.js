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
        let res=[0]
        return this.dfs(root, res)
    }

    dfs(node, res){
        if(node===0){
            return 0
        }

        const left = this.dfs(node.left, res)
        const right = this.dfs(node.right, res)
        res[0] = Math.max(res, left + right)
        return Math.max(left, right) + 1

    }
}
