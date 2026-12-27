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
    goodNodes(root) {
        return this.dfs(root, root.val)
    }

    dfs(node, maxVal){
        //If no node than that means there are no good nodes
        if(!node){
            return 0
        }

        //If a non-empty node is found check if it can start a chain of good nodes

        let res = (node.val >=maxVal) ? 1 : 0

        //This is updating the largest value we have seen so far
        maxVal = Math.max(maxVal, node.val)

        //This is checking the chain of good nodes (Adding either the 1 or zero from above)
        res += this.dfs(node.left, maxVal)
        res += this.dfs(node.right, maxVal)
        return res

    }
}
