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
        //What makes a tree unbalanced: If it's BF is 1>|X|
        /*
        We use a array, because each recursive call shares the same array.
        If it was just:
        let res = 0

        It wouldn't hold through, from the calls
         */
        let res = [0]
        this.dfs(root, res)
        return res[0]<=1
    }

    dfs(node, res){
        if(node===null){
            return 0
        }

        const left = this.dfs(node.left, res)
        const right = this.dfs(node.right, res)
        res[0] = (Math.max(res[0], Math.abs(left - right)))
        return Math.max(left, right) + 1
    }

}
