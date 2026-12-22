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
        if(!subRoot){
            return true
        }
        if(!root){
            return false
        }

        //this is how you run it

        if(this.sameTree(root,subRoot)){
            return true
        }

        return (
            this.search(root.left, subRoot.left) ||
            this.search(root.right, subRoot.right)
        )
    }

    search(root, subRoot){
        if(!root && !subRoot){
            return true
        }


        if(root && subRoot && (root.val === subRoot.val)){
        
            return (
                this.search(root.left, subRoot.left) &&
                this.search(root.right, subRoot.right)
                    )
        }

    }
}
