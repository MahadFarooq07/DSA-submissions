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
            //we only push to output when i at the bottom of the tree: height of tree = nums.length (length of arr)
            output.push([...subset])
            return
        }
        //Until Then create the decision tree and fill with these "subsets"
        subset.push(nums[i])
        this.dfs(nums, i + 1, subset, output)
        subset.pop()
        this.dfs(nums, i + 1, subset, output)
    }


}
