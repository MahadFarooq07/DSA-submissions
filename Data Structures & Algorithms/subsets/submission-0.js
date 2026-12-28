class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {

        //Subset ther are 2^nums.length available
        let output = []
        let subset = []
        this.dfs(nums, 0, subset, output)
        return output
    }

    dfs(nums, i, subset, output){

        if(i>= nums.length){
            // I know this is the end child case
            output.push([...subset])
            return
        }
        subset.push(nums[i])
        this.dfs(nums, i + 1, subset, output)
        subset.pop()
        this.dfs(nums, i + 1, subset, output)
    }


}
