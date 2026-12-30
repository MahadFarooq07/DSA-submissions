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
        this.dfs(root, res)
        return res[0]
    }

    dfs(node, res){
        if(node===null){
            return 0
        }

        const left = this.dfs(node.left, res)
        const right = this.dfs(node.right, res)
        //It does the operation of turning res into a number by itself. res[0] works too

        //Wouldn't work if there were multiple elements in that array though
        res[0] = Math.max(res[0], left + right)
        return Math.max(left, right) + 1

    }
}
