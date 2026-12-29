class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        //Backtracking think of a desciion tree

        let output = []
        nums.sort((a,b)=> a-b)

        const dfs = (i, curr, total)=>{
            if(total === target){
                output.push([...curr])
            }
            
            for(let k = i; k<nums.length;k++ ){
                if(total + nums[k] > target){
                    return
                }
                curr.push(nums[k])
                dfs(k, curr, total + nums[k])
                curr.pop()
            }
        }

        dfs(0,[],0)
        return output
    }
}
