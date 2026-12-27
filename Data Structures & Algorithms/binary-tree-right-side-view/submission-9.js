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
        let output = []
        let q = new Queue()

        q.push(root)

        while(!q.isEmpty()){
            let level = q.size()
            let rightSide = null

            for(let i = 0; i<level;i++){
                /*
                In a array .pop() takes from the last-element (like a stack - LIFO)
                In this actual Queue DS it takes from the 1st-element (FIFO)
                */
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
