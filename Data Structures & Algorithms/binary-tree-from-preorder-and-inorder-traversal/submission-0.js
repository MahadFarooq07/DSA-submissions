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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
        /* The key-unlocks that lead to solving:
            1) Pre-order traversal will always start with the root node
            2) In-Order: All left-elements from the root positions (from the array) represent the left subtree
                -> All right [l,l,l,Root,r,r,r] elements represent the right sub tree
                -> Lets call this root/parent node M (for mid)        
         */
    buildTree(preorder, inorder) {
        //Base case for recursion
        if(!preorder || !inorder){
            return null
        }
        //Step 1
        root = TreeNode(preorder[0])

        mid = inorder.indexOf(preorder[0])
        root.left = this.buildTree()



    }
}
