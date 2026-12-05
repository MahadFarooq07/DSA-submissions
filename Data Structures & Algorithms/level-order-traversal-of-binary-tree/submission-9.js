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
     * @return {number[][]}
     */
    levelOrder(root) {
            if(!root){
            return false
        }
        let que = [root]
        let output = []

        while(que.length > 0){
            let level  = que.length
            const node = que.shift()
            let curr = []

            for(let i = 0; i<level;i++){
                curr.push(node.val)
                if(node.left){
                    que.push(node.left)
                }
            
                if(node.right){
                    que.push(node.right)
                }
            }
            output.push(curr)
        }

        return output
    }
}
