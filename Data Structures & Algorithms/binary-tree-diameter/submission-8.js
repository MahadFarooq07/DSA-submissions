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
        
        return this.dfsleft(root) + this.dfsright(root)
    }

    //diameter is left + right (can think of like maybe primeter)
    // can think of most depth left, and most depth right
    /**
     * @param {TreeNode} root
     * @param {number[]} res
     * @return {number}
     */
    dfsleft(root) {
        
        //This is the "base case of the recurssion": this is how it knows its at the end
        if (root === null) {
            return 0;
        }
        //This is the recursive call, keeps calling next on node and moves down the tree
        const left = this.dfsleft(root.left);
        
        return 1 + left;
    }
    dfsright(root) {
        
        //This is the "base case of the recurssion": this is how it knows its at the end
        if (root === null) {
            return 0;
        }
        //This is the recursive call, keeps calling next on node and moves down the tree
        const right = this.dfsright(root.right);
        return  right;
    }
}