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
        let que = [root]
        
        while(que.length > 0){
            let node = que.shift()
            
            if(node.left && (node.val > node.left.val)){
                que.push(node.left)
            }else{
                return false
            }

        if(node.right && (node.val < node.right.val)){
                que.push(node.right)
            }else{
                return false
            }

        }

        return true
    }
}
