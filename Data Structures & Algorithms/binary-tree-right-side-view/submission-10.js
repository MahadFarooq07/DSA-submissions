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
        //We want to see the right

        let q = new Queue()
        q.push(root)
        let output = []

        while(!q.isEmpty()){
            let level = q.size()
            let rightSide = null

            for(let i = 0; i<level;i++){
                const node = q.pop()
                if(node){
                    rightSide = node
                    q.push(node.left)
                    q.push(node.right)
                }
            }

            if(rightSide){
                output.push(rightSide.val)
            }
        }
        return output
    }
}
