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
        if(!preorder.length || !inorder.length){
            return null
        }
        //Step 1
        let root = new TreeNode(preorder[0])

        let mid = inorder.indexOf(preorder[0])
        root.left = this.buildTree(
            preorder.slice(1, mid + 1), // This is the partition we create of the preorder (Left side of the elements)
            inorder.slice(mid + 1),
        )
        root.right = this.buildTree(
            preorder.slice(mid + 1),
            inorder.slice(mid + 1),
        );
        
        return root;



    }
}
