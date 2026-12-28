class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        let output = []

        nums = nums.sort((a,b)=> a-b)

        const dfs = (i, curr, total) =>{
            if(target === total){
                output.push([...curr])
            }

            for(let k = i;k<nums.length;k++){
                if(nums[k] + total > target){
                    return
                }

                curr.push(nums[k]) // Every other element of array (building second layer)
                dfs(k,curr,total + nums[k])//Building rest of the layers
                curr.pop()
            }

        }

        dfs(0,[],0)
        return output
    }


}
