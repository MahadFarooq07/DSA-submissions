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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(root, p, q) {
        //Travese until we land on nodes p and q
        // Compare p and q, for the smallest value from Math.min(p,q,parent)

        let curr = root

        while(curr){
            //If both p&q are bigger than parent you have to move right
            if(p.val >curr.val && q.val >curr.val){
                curr = curr.right
            } else if(p.val < curr.val && q.val <curr.val){
                curr = curr.left
            } else{
                //once you reach here p and q either splits into opposite subtree's
                // Or curr is equal to one of them
                return curr
            }
        }

    }

}
