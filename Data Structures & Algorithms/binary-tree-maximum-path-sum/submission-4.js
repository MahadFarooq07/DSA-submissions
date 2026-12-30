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
    maxPathSum(root) {
        let res = [root.val]
        this.dfs(root, res)
        return res[0]
    }

    dfs(node, res){
        if(node === null){
            return 0
        }

        const left = Math.max(this.dfs(node.left, res), 0)
        const right = Math.max(this.dfs(node.right, res), 0)
        //Left and right are alr just integers
        res[0] = Math.max(res, left + right + node.val) //if we were to split at this node.
    
        return Math.max(left, right) + node.val
    }
}
