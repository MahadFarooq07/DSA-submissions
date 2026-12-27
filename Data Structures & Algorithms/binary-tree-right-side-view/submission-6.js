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
        const res = [];
        const q = new Queue();

        q.push(root);

        while (!q.isEmpty()) {
            //Keep a rightside variable, set it for null for now
            let rightSide = null;
            //Now how many time to itterate trhought the loop
            const qLen = q.size();

            for (let i = 0; i < qLen; i++) {
                const node = q.pop();
                //If node exists in that "level" 
                if (node) {
                    //First make the node we are at equal to the right side
                    rightSide = node;

                    //Push its children
                    q.push(node.left);
                    q.push(node.right);
                }
            }


            /*
            Level done (loop is finished leaving us at the right-most node)
            Now we are sitting at the right-most node and push the val from it
            
            Key-unlock: This if statements sits outside of the for-lopp
            */
            if (rightSide) {
                res.push(rightSide.val);
            }
        }
        return res;
    }
}