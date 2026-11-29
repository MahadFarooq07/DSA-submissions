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
        let que = [root]
        let output = []

        while(que.length > 0){
            const node = que.shift()
            const curr = []
            let k = que.length
            for(let i = 0; i<k;i++){
                curr.push(node)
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
