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
        return this.valid(root, -Infinity, Infinity)
    }
    
    //For edges / paremters:
    //check conditions like this, if its left than it has to be Neg Infin< node1.left < parent.left
    // As you go down it goes negtinfi < newnode.left < node1.left

    /*
    If there are subtrees/braches you have to chance the comparsin to 
    
    For Left: 
    Baby Node < Parent < Head Node
    For Right:
    Head < babynode < Parent Node 
    */
    
    
    valid(node, min, max){
        if(!node){
            return true
        }

        if(!(node.val>min && node.val < max)){
            return false
        }

        return (
            this.valid(node.left, min, node.val) &&
            this.valid(node.right, node.val, max)
            )
    }
}
