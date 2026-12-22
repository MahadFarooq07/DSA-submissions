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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        if (!subRoot) {
            return true;
        }
        if (!root) {
            return false;
        }
        //if we start at this node are w already at the right node
        if (this.sametree(root, subRoot)) {
            return true;
        }
        

        return (
            // you dont want subroot to move, because you are looking for the left/right node that matches that
            this.isSubtree(root.left, subRoot) ||
            //And because you are looking for anywhere with this subroot
            this.isSubtree(root.right, subRoot)
        );
    }
    sametree(root, subRoot){
        if(!root && !subRoot){
            return true
        }

        if(root && subRoot && (root.val === subRoot.val)){
            return(
                this.sametree(root.left, subRoot.left) &&
                this.sametree(root.right, subRoot.right)
            )
        }
        return false
    }
}
