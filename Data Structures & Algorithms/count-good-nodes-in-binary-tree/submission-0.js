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
        return this.dfs(root, root.val);
    }

    /**
     * @param {TreeNode} node
     * @param {number} maxVal
     * @return {number}
     */
    dfs(node, maxVal) {
        if (!node) {
            return 0;
        }
        // Now that we found a non-empty node we can set res to either 1 or 0 (starting a good chain or not)
        let res = (node.val >= maxVal) ? 1 : 0;

        //Making this the maxVal we have seen (initially starts from root.val)
        maxVal = Math.max(maxVal, node.val);

        //These 2 functions are counting the number of good nodes
        res += this.dfs(node.left, maxVal);
        res += this.dfs(node.right, maxVal);
        return res;
    }
}