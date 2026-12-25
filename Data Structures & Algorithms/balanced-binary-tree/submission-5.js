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
     * @return {boolean}
     */
    isBalanced(root) {
        //do dfs if a branch has a subbranch length longer than 1 than just return false
        let res = [0]
        this.dfs(root, res)
        return res[0]<=1

    }

    dfs(node, res){
        if(node===null){
            return 0
        }
        // You can make this more "optimal" by exiting early when un-allowed height is reached
        const left = this.dfs(node.left, res)
        const right = this.dfs(node.right, res)
        res[0] = Math.max(res[0], Math.abs(left - right))
    
        return Math.max(left, right) + 1
    }
}
