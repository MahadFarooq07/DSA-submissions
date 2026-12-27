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
     * @return {number[]}
     */
    rightSideView(root) {
        if(!root){
            return []
        }
        let output = []

        let que = [root]


        while(que.length > 0){
            let curr = []
            let level = que.length

            for(let i = 0; i<level;i++){
                const node = que.shift()
                if(node!==null){
                    curr.push(node.val)
                }
                if(node.left){
                    que.push(node.left)
                }
                
                if(node.right){
                    que.push(node.right)
                }
            }
            output.push(curr.at(-1))
        }
    return output
    }

}
