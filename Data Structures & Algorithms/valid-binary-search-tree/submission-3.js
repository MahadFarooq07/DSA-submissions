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
    isValidBST(root) {
    if (!root) return true;

    // Store [node, min, max] in the queue
    let que = [[root, -Infinity, Infinity]];

    while (que.length > 0) {
        const [node, min, max] = que.shift();

        // Check if current node violates its valid range
        if (node.val <= min || node.val >= max) {
            return false;
        }

        // Left child must stay strictly between (min, node.val)
        if (node.left) {
            que.push([node.left, min, node.val]);
        }

        // Right child must stay strictly between (node.val, max)
        if (node.right) {
            que.push([node.right, node.val, max]);
        }
    }

    return true;
}}
